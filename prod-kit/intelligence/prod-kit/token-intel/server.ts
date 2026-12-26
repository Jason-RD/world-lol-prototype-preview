import { createServer } from 'node:http';
import type { IncomingMessage } from 'node:http';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { chains, validAddress } from './model.ts';
import type { Catalog, Coin, Intel, Wallet } from './model.ts';
import {
  profile,
  tokenView,
  leaderboard,
  offer,
  dryQuote,
  homeEligible,
  resolve,
} from './profiler.ts';
import type { Policy, Quoter } from './profiler.ts';
import { Indexer, fetchMap } from './indexer.ts';
import { fetchVoices } from './voices.ts';
const root = new URL('../../', import.meta.url);
const read = (s: string) => JSON.parse(readFileSync(new URL(s, root), 'utf8'));
export function catalog(): Catalog {
  const { wallets }: { wallets: Wallet[] } = read('data/token-intel-top50.json');
  const tokens: Intel[] = [...read('data/fallback-433.json'), ...read('data/additional.json')];
  const coins: Coin[] = read('inputs/store.json').coins;
  return { tokens, wallets, coins };
}
export type Host = {
  policy: Policy;
  quote: Quoter;
  quickUsd: number;
  coins: Coin[];
  portfolio?: (chain: string, address: string) => Promise<Wallet | undefined>;
};
export type Settings = {
  data: Catalog;
  indexer?: Indexer;
  host?: (req: IncomingMessage) => Promise<Host>;
  trafficToken?: string;
};
const fileTypes: Record<string, string> = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  css: 'text/css',
  webp: 'image/webp',
  woff2: 'font/woff2',
  svg: 'image/svg+xml',
};
export function service({ data, indexer, host, trafficToken }: Settings) {
  const preview: Host = {
    coins: data.coins,
    policy: { allows: (c) => !c.why },
    quote: dryQuote(data.coins, read('inputs/network.json')),
    quickUsd: 25,
  };
  return createServer(async (req, res) => {
    const send = (body: Buffer, type: string, status = 200) => {
      const compress =
        body.length > 1500 &&
        /\bgzip\b/.test(req.headers['accept-encoding'] || '') &&
        /json|text/.test(type);
      res.writeHead(status, {
        'Content-Type': type,
        'Cache-Control': type.startsWith('image') ? 'public,max-age=3600' : 'private,no-store',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer',
        'Content-Security-Policy':
          "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'self'; base-uri 'none'; object-src 'none'",
        Vary: 'Accept-Encoding',
        ...(compress ? { 'Content-Encoding': 'gzip' } : {}),
      });
      res.end(compress ? gzipSync(body) : body);
    };
    const json = (v: unknown, status = 200) =>
      send(Buffer.from(JSON.stringify(v)), 'application/json', status);
    const missing = () => json({ error: 'No matching record' }, 404);
    try {
      const u = new URL(req.url || '/', 'http://local'),
        path = u.pathname,
        q = u.searchParams;
      const [, , area, id, a] = path.split('/');
      if (req.method === 'POST' && path.startsWith('/api/event/')) {
        if (!indexer || !trafficToken || req.headers.authorization !== 'Bearer ' + trafficToken)
          return json({}, 403);
        if (!['breaking', 'view', 'add', 'swap'].includes(a) || !indexer.scheduler.states.has(id))
          return missing();
        indexer.scheduler.signal(id, a as 'view' | 'add' | 'swap' | 'breaking');
        return json({ accepted: true }, 202);
      }
      if (req.method !== 'GET') return json({}, 405);
      if (!path.startsWith('/api/')) {
        const file = path === '/' ? 'web/index.html' : path.slice(1);
        if (
          !/^(web\/(index\.html|[a-z-]+\.(?:js|css))|assets\/[a-zA-Z0-9_.-]+\.(?:webp|svg|woff2))$/.test(
            file,
          )
        )
          return missing();
        try {
          return send(
            readFileSync(new URL(file, import.meta.url)),
            fileTypes[file.split('.').at(-1)!],
          );
        } catch {
          return missing();
        }
      }
      if (area === 'catalog')
        return json({
          mode: host ? 'host' : 'preview',
          chains,
          tokens: data.tokens.map((t, i) => ({
            id: t.id,
            symbol: t.symbol,
            name: t.name,
            chain: t.chain,
            address: t.address,
            top: i < 50,
            map: t.holders.topHolders.length > 0,
            holders: t.holders.count,
            share: t.holders.top10SharePct,
            approx: t.holders.approx,
          })),
          addresses: data.tokens.flatMap((t) =>
            t.holders.topHolders.map((r) => [r.address, t.chain, t.id]),
          ),
        });
      if (area === 'whales') {
        const filter = q.get('chain') || undefined;
        if (filter && !chains.some((k) => k === filter)) return missing();
        return json(leaderboard(data, filter));
      }
      if (area === 'token') {
        const t = data.tokens.find((t) => t.id === id);
        if (!t) return missing();
        indexer?.scheduler.signal(id, 'view');
        return json(tokenView(data, t, q.get('days') === '30' ? 30 : 7));
      }
      if (
        area === 'wallet' &&
        [...chains, 'arbitrum', 'polygon'].some((k) => k === id) &&
        validAddress(id, a)
      ) {
        const shopper = host ? await host(req) : preview;
        const { policy, quickUsd, quote, coins } = shopper;
        const current = await shopper.portfolio?.(id, a);
        if (
          current &&
          (!current.asOf ||
            !Number.isFinite(Date.parse(current.asOf)) ||
            current.source === 'demo_simulation')
        )
          return json({ error: 'Profile source required' }, 503);
        const liveData = host ? { ...data, coins, wallets: current ? [current] : [] } : data;
        const w = profile(liveData, id, a, q.get('context') || '');
        if (!w) return missing();
        if (!Number.isSafeInteger(quickUsd) || quickUsd < 5)
          return json({ error: 'Invalid quick amount' }, 400);
        const budget = Number(q.get('budget') || 50),
          single = q.get('only') || undefined;
        const portfolio = w.portfolio.map((p) => {
          const c = resolve(coins, p);
          return {
            ...p,
            canAdd: homeEligible(c, p.chain, policy, quickUsd, false),
            reason: !c
              ? 'Unlisted'
              : (c.limits[p.chain]?.depth ?? 0) < 100000
                ? 'Small pool'
                : c.why
                  ? 'Store restriction'
                  : 'Unavailable',
          };
        });
        let pack;
        try {
          pack = await offer(liveData, w, single ? quickUsd : budget, policy, quote, single);
        } catch {
          if (single) return json({ error: 'The checkout quote expired.' }, 409);
          return json({ ...w, portfolio, quickUsd, quoteUnavailable: true });
        }
        if (single && !pack) return json({ error: 'Refresh this wallet before adding.' }, 409);
        return json({ ...w, portfolio, pack, quickUsd });
      }
      return missing();
    } catch {
      return json({ error: 'Unable to refresh. Try again.' }, 503);
    }
  });
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const data = catalog(),
    env = process.env;
  let indexer: Indexer | undefined;
  if (env.ENABLE_INGEST === '1') {
    const key = env.BUBBLEMAPS_KEY,
      token = env.X_BEARER_TOKEN,
      scale = Number(env.BUBBLE_SHARE_SCALE || 100);
    if ((!key && !token) || (key && scale !== 100))
      throw Error(
        'Configure provider credentials. Bubblemaps requires a percentage multiplier of 100.',
      );
    const voices = env.X_TRUSTED_HANDLES?.split(',')
      .map((s) => s.trim())
      .filter(Boolean) || [
      'TheBlockCo',
      'WuBlockchain',
      'lookonchain',
      'BitcoinMagazine',
      'Ondo',
      'SolanaFloor',
      'solana',
      'ethena',
      'ensembleio',
      'Pumpfun',
      'tokenterminal',
      'dogwifcoin',
    ];
    indexer = new Indexer(data.tokens, {
      dir: env.CACHE_DIR || join(process.cwd(), '.cache'),
      map: key ? (t) => fetchMap(t, key, scale as 1 | 100) : undefined,
      voices: token ? (t) => fetchVoices(t, token, voices) : undefined,
      onError: (id, provider) => console.warn('Refresh failed', id, provider),
    });
    const worker = indexer;
    setInterval(() => void worker.scheduler.tick((id) => worker.refresh(id)), 1000).unref();
  }
  const port = Number(env.PORT || 4173);
  service({ data, indexer, trafficToken: env.TRAFFIC_TOKEN }).listen(
    port,
    env.HOST || '127.0.0.1',
    () => console.log('Lane 3 running on port', port),
  );
}
