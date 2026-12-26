import { mkdirSync, readFileSync, writeFileSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { addrKey, validAddress, isPct, summary, excluded } from './model.ts';
import type { Holder, Intel, Holders, Link } from './model.ts';
import { aggregateLinks, classify } from './adapter.ts';
import { fetchVoices, summarize } from './voices.ts';

export class Scheduler {
  states = new Map<
    string,
    {
      score: number;
      last: number;
      fetched: number;
      breakingUntil: number;
      retry: number;
      errors: number;
      busy: boolean;
      requested: boolean;
    }
  >();
  ids: string[];
  constructor(ids: string[]) {
    this.ids = ids;
    ids.forEach((id, i) =>
      this.states.set(id, {
        score: 0,
        last: 0,
        fetched: -Infinity,
        breakingUntil: 0,
        retry: 0,
        errors: 0,
        busy: false,
        requested: false,
      }),
    );
  }
  weight(id: string, now: number) {
    const s = this.states.get(id)!;
    return s.score * Math.pow(0.5, Math.max(0, now - s.last) / 3600000);
  }
  signal(id: string, kind: 'view' | 'add' | 'swap' | 'breaking', now = Date.now()) {
    const s = this.states.get(id);
    if (!s) return;
    s.score = this.weight(id, now) + { view: 1, add: 4, swap: 10, breaking: 0 }[kind];
    s.last = now;
    if (kind === 'breaking') s.breakingUntil = now + 15 * 60000;
    s.requested = kind !== 'view' || now - s.fetched >= 60000;
  }
  due(now = Date.now()) {
    const order = new Map(this.ids.map((id, i) => [id, i]));
    const sorted = [...this.ids].sort(
      (a, b) => this.weight(b, now) - this.weight(a, now) || order.get(a)! - order.get(b)!,
    );
    return sorted
      .map((id, i) => {
        const s = this.states.get(id)!,
          breaking = s.breakingUntil > now;
        const interval = breaking
          ? 60000
          : order.get(id)! < 50
            ? 300000
            : s.requested
              ? 60000
              : Infinity;
        return { id, interval, at: s.fetched + interval, breaking, s };
      })
      .filter((x) => isFinite(x.interval) && x.at <= now && !x.s.busy && x.s.retry <= now)
      .sort((a, b) => Number(b.breaking) - Number(a.breaking) || a.at - b.at);
  }
  async tick(run: (id: string) => Promise<void>, now = Date.now(), slots = 4) {
    const busy = [...this.states.values()].filter((s) => s.busy).length;
    const jobs = this.due(now).slice(0, Math.max(0, slots - busy));
    return Promise.all(
      jobs.map(async ({ s, id }) => {
        s.busy = true;
        s.requested = false;
        try {
          await run(id);
          s.fetched = now;
          s.errors = 0;
          s.retry = 0;
          return true;
        } catch {
          s.errors++;
          s.requested = true;
          s.retry = now + Math.min(300000, 5000 * 2 ** (s.errors - 1));
          return false;
        } finally {
          s.busy = false;
        }
      }),
    );
  }
}
type ProviderRow = {
  address: string;
  address_details: {
    is_contract: boolean;
    is_cex: boolean;
    is_dex: boolean;
    label?: string;
    is_paid_label?: boolean;
    is_supernode?: boolean;
  };
  holder_data: { amount: number; share: number; rank: number };
};
export type BubbleMap = {
  metadata: { dt_update: string };
  nodes: { top_holders: ProviderRow[] };
  relationships?: {
    from_address: string;
    to_address: string;
    rel_type: string;
    data: { total_transfers: number; token_key?: { chain: string; address: string } };
  }[];
  clusters?: { holders: string[] }[];
};
const chainCode: Record<string, string> = {
  solana: 'solana',
  ethereum: 'eth',
  arbitrum: 'arbitrum',
  polygon: 'polygon',
  base: 'base',
  hyperevm: 'hyperevm',
  robinhood: 'robinhood',
  bnb: 'bsc',
};
export function decodeMap(t: Intel, v: BubbleMap, scale: 1 | 100): Holders {
  const date = v.metadata.dt_update;
  if (
    !Number.isFinite(Date.parse(date)) ||
    Date.parse(date) > Date.now() + 60000 ||
    ![1, 100].includes(scale)
  )
    throw Error('Map date or share scale');
  const seen = new Set<string>(),
    key = (a: string) => addrKey(t.chain, a);
  const rows: Holder[] = [...v.nodes.top_holders]
    .sort((a, b) => a.holder_data.rank - b.holder_data.rank)
    .slice(0, 20)
    .map((r, i) => {
      const d = r.address_details,
        b = r.holder_data,
        a = r.address,
        p = b.share * scale;
      if (
        !validAddress(t.chain, a) ||
        seen.has(key(a)) ||
        i + 1 !== b.rank ||
        !Number.isFinite(b.amount) ||
        b.amount < 0 ||
        !Number.isFinite(b.share) ||
        !isPct(p)
      )
        throw Error('Invalid holder');
      seen.add(key(a));
      const tag = d.is_paid_label ? undefined : d.label || undefined;
      const kind = classify(a, tag, t.address);
      const walletClass =
        d.is_cex || d.is_dex
          ? 'exchange'
          : d.is_contract
            ? 'contract'
            : d.is_supernode
              ? 'entity'
              : kind === 'unclassified' &&
                  d.is_contract === false &&
                  d.is_cex === false &&
                  d.is_dex === false
                ? 'wallet'
                : kind;
      return {
        address: a,
        rank: b.rank,
        sharePctOfSupply: p,
        balanceTokens: b.amount,
        label: tag,
        walletClass,
        isContract: d.is_contract,
        source: 'Bubblemaps',
      };
    });
  const sum = (n: number) =>
    Number(
      rows
        .slice(0, n)
        .reduce((s, r) => s + r.sharePctOfSupply, 0)
        .toFixed(6),
    );
  if (
    !rows.length ||
    sum(20) > 100 ||
    rows.some((r, i) => i && r.sharePctOfSupply > rows[i - 1].sharePctOfSupply)
  )
    throw Error('Invalid supply');
  const exact = new Map(rows.map((h) => [key(h.address), h.address]));
  const links: Link[] = [];
  for (const r of v.relationships || []) {
    if (r.rel_type !== 'GROUPED_TRANSFER' || !r.data) continue;
    const from = exact.get(key(r.from_address)),
      to = exact.get(key(r.to_address));
    if (
      !from ||
      !to ||
      to === from ||
      !Number.isSafeInteger(r.data.total_transfers) ||
      r.data.total_transfers <= 0
    )
      continue;
    links.push({ from, to, count: r.data.total_transfers, kind: 'relationship' });
  }
  const clusters = (v.clusters || [])
    .map((c) =>
      Array.from(new Set(c.holders.map((a) => exact.get(key(a))).filter((s): s is string => !!s))),
    )
    .filter((c) => c.length > 1);
  return {
    state: 'read',
    topHolders: rows,
    source: 'Bubblemaps',
    asOf: date,
    links: aggregateLinks(links),
    clusters,
    top10SharePct: rows.length >= 10 ? sum(10) : undefined,
    top20SharePct: rows.length === 20 ? sum(20) : undefined,
    shareSource: 'Bubblemaps',
    shareAsOf: date,
  };
}
export async function fetchMap(t: Intel, key: string, scale: 1 | 100, request = fetch) {
  const chain = chainCode[t.chain];
  if (!chain || !validAddress(t.chain, t.address)) throw Error('Not a supported token contract');
  const url =
    'https://api.bubblemaps.io/v0/tokens/map/' +
    chain +
    '/' +
    encodeURIComponent(t.address) +
    '?return_nodes=true&return_relationships=true&return_clusters=true';
  const r = await request(url, {
    headers: { 'X-ApiKey': key },
    signal: AbortSignal.timeout(20000),
    redirect: 'error',
  });
  if (!r.ok) throw Error('Map HTTP ' + r.status);
  return decodeMap(t, (await r.json()) as BubbleMap, scale);
}
type Sample = { at: number; balances: Record<string, number> };
export function history(h: Holders, chain: string, samples: Sample[]) {
  const at = Date.parse(h.asOf!),
    day = 86400000;
  if (samples.length && at < samples.at(-1)!.at) throw Error('Out of order map');
  const next = samples.filter((s) => at - s.at <= 31 * day);
  for (const d of [7, 30] as const) {
    const old = next.findLast((s) => s.at <= at - d * day && s.at >= at - d * day - 3600000);
    if (!old) continue;
    for (const r of h.topHolders) {
      const b = old.balances[addrKey(chain, r.address)];
      if (excluded(r) || !Number.isFinite(b)) continue;
      r[d === 7 ? 'flow7d' : 'flow30d'] = {
        coverageComplete: true,
        netTokens: r.balanceTokens - b,
      };
    }
  }
  if (!next.length || at - next.at(-1)!.at >= 1800000)
    next.push({
      at,
      balances: Object.fromEntries(
        h.topHolders.map((r) => [addrKey(chain, r.address), r.balanceTokens]),
      ),
    });
  return next;
}
type Options = {
  dir: string;
  map?: (t: Intel) => Promise<Holders>;
  voices?: (t: Intel) => ReturnType<typeof fetchVoices>;
  onError?: (id: string, provider: string, err: unknown) => void;
};
export class Indexer {
  opts: Options;
  tokens: Intel[];
  scheduler: Scheduler;
  log = new Map<string, Sample[]>();
  constructor(tokens: Intel[], opts: Options) {
    this.tokens = tokens;
    this.opts = opts;
    this.scheduler = new Scheduler(tokens.filter((t) => t.address !== 'native').map((t) => t.id));
    mkdirSync(opts.dir, { recursive: true });
    for (const t of tokens) {
      if (!/^[a-z0-9._-]+$/i.test(t.id)) throw Error('Invalid ID');
      try {
        const cached = JSON.parse(readFileSync(join(opts.dir, t.id + '.json'), 'utf8'));
        if (
          cached.token.id === t.id &&
          t.address === cached.token.address &&
          cached.token.chain === t.chain
        ) {
          if (!cached.token.xNarrativeDraft) delete t.xNarrativeDraft;
          Object.assign(t, cached.token);
          this.log.set(t.id, cached.samples);
        }
      } catch (e) {
        if ((e as NodeJS.ErrnoException).code !== 'ENOENT') opts.onError?.(t.id, 'cache', e);
      }
    }
  }
  async refresh(id: string) {
    const t = this.tokens.find((x) => x.id === id);
    if (!t) throw Error('Missing token');
    const updated = structuredClone(t);
    let samples = this.log.get(id) || [],
      ok = 0;
    const { map, voices, onError, dir } = this.opts;
    if (map && chainCode[t.chain] && validAddress(t.chain, t.address))
      try {
        const h = await map(t);
        if (Date.parse(h.asOf!) < Date.parse(t.holders.asOf || ''))
          throw Error('Older than current');
        samples = history(h, t.chain, samples);
        const { count, countAsOf, countSource, countUrl, approx } = t.holders;
        updated.holders = { count, countAsOf, countSource, countUrl, approx, ...h };
        updated.summary = summary(updated.holders);
        ok++;
      } catch (e) {
        onError?.(id, 'map', e);
      }
    if (voices)
      try {
        const posts = await voices(t);
        updated.xFeed = posts;
        updated.xAsOf = new Date().toISOString();
        updated.xNarrativeDraft = summarize(posts);
        ok++;
      } catch (e) {
        onError?.(id, 'voices', e);
      }
    if (!ok) throw Error('No source refreshed');
    const dest = join(dir, id + '.json');
    writeFileSync(dest + '.tmp', JSON.stringify({ token: updated, samples }), { mode: 0o600 });
    renameSync(dest + '.tmp', dest);
    this.log.set(id, samples);
    const saved = JSON.parse(JSON.stringify(updated));
    if (!saved.xNarrativeDraft) delete t.xNarrativeDraft;
    Object.assign(t, saved);
  }
}
