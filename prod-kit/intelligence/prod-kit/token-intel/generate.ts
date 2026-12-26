import { leaderboard } from './profiler.ts';
import { readFileSync, writeFileSync } from 'node:fs';
import { addrKey, validAddress, chains } from './model.ts';
import type { Coin, Wallet, Intel, Story } from './model.ts';
import { attach, fallback } from './adapter.ts';
import type { Explorer } from './adapter.ts';
import { checked, curate, summarize } from './voices.ts';
const root = new URL('../../', import.meta.url);
const read = (s: string) => readFileSync(new URL('inputs/' + s, root), 'utf8');
const write = (s: string, x: unknown) =>
  writeFileSync(new URL('data/' + s + '.json', root), JSON.stringify(x, null, 2) + '\n');
const store: { coins: Coin[]; asOf: string; rejectedTop10: unknown[] } = JSON.parse(
  read('store.json'),
);
type Raw = Intel & { story: Story & { dramaAndCatalysts: Story['keyDates'] } };
const pack: { sourceCount?: number; tokens: Raw[]; wallets: Wallet[]; builtAtMt: string } =
  JSON.parse(
    process.argv[2] ? readFileSync(process.argv[2], 'utf8') : read('token-intel-pack.json'),
  );
const extras: Record<string, Explorer> = JSON.parse(read('explorer.json'));
const editorial = Object.fromEntries(
  read('stories.txt')
    .trim()
    .split('\n')
    .map((x) => {
      const [id, what, where] = x.split('|');
      return [id, { whatItDoes: checked(what), whereItCameFrom: checked(where) }];
    }),
);
const dates: Record<string, Record<number, string>> = {
  SOL: {
    0: 'A wallet exploit affected Solana users.',
    1: 'FTX filed for bankruptcy. It had been a major backer of Solana.',
    3: 'Lookonchain reported transfers to FalconX and Wintermute.',
    4: 'Solana outlined plans for a network security upgrade.',
  },
  BTC: {
    1: 'Glassnode reported withdrawals from US spot bitcoin funds.',
    2: 'US spot bitcoin funds recorded inflows on Christmas Eve.',
  },
  ENA: {
    0: 'Ethena disputed how Binance valued USDe during a market disruption.',
    1: 'Lookonchain reported ENA purchases by Arthur Hayes.',
    2: 'The vesting schedule lists a team token unlock.',
  },
  ONDO: {
    0: 'Ondo founder Nathan Allman died in May.',
    1: 'The Block reported a Delaware court decision over who could lead the company.',
    2: 'Ondo and Asset Management One agreed to explore putting Japanese funds on public blockchains.',
  },
  WIF: { 1: 'The project warned about imitation tokens using its name.' },
  PUMP: {
    0: 'A US class action challenged the platform over losses on meme coins.',
    1: 'Vesting began for team members and investors.',
    2: 'Arkham reported that PUMP made up most of the platform’s treasury.',
    3: 'SolanaFloor compared buybacks across protocols.',
  },
  iVOL: { 1: 'Ensemble announced Jesse Proudman as an adviser.' },
};
const sourceRefs: Record<string, string> = {
  GEN: 'https://docs.genlayer.com/gen-token',
  HOME: 'https://docs.defi.app/knowledge-base/',
  O: 'https://www.gate.com/announcements/article/100188',
  U: 'https://www.u.tech/resources/',
  TOWNS: 'https://docs.towns.com/introduction',
  SKYAI: 'https://coinmarketcap.com/currencies/skyai/',
};
const wallets = pack.wallets
  .filter((w) => w.source === 'real_onchain')
  .map((w) => {
    const {
      walletId,
      address,
      chain,
      archetype,
      source,
      sourceDetail,
      portfolio,
      recentMoves,
      route,
      hiddenSpamOrDustTokens,
      newPositions7d,
    } = w;
    return {
      walletId,
      address,
      chain,
      archetype,
      source,
      sourceDetail,
      portfolio,
      route,
      hiddenSpamOrDustTokens,
      recentMoves: recentMoves.filter(
        (m) => m.amount >= 1 && portfolio.some((p) => p.token === m.token),
      ),
      newPositions7d: newPositions7d?.map(({ token, isNewPosition }) => ({
        token,
        isNewPosition: isNewPosition === true,
      })),
    };
  });
const known: Record<string, string> = {
  bitcoin: 'BTC',
  solana: 'SOL',
  ethena: 'ENA',
  'ondo-finance': 'ONDO',
  dogwifcoin: 'WIF',
  'pump-fun': 'PUMP',
  'pt-ivol': 'iVOL',
};
const labels = new Map<string, string>();
for (const e of Object.values(extras))
  for (const [, a, , , tag] of e.rows || []) if (tag) labels.set(addrKey(e.chain, a), tag);
for (const t of pack.tokens)
  for (const r of t.holders.topHolders)
    if (r.label) labels.set(addrKey(t.chain, r.address), r.label.split(' (')[0]);
const verified: Record<string, { label: string; url: string }> = JSON.parse(read('labels.json'));
for (const [k, v] of Object.entries(verified)) labels.set(k, v.label);
const generate = (id: string, c?: Coin): Intel => {
  const raw = pack.tokens.find((t) => t.symbol === known[id]),
    ext = extras[id];
  const chain = c?.chain || ext?.chain || raw!.chain,
    address = c?.addresses[chain] || ext?.address || raw?.address || '';
  if (ext && addrKey(ext.chain, ext.address) !== addrKey(chain, address))
    throw Error('Explorer identity ' + id);
  const holders = (c && fallback(c, store.asOf.slice(0, 10), ext)) || {
    state: 'absent',
    topHolders: [],
    links: [],
  };
  const symbol = c?.sym || raw?.symbol || 'HYPE';
  const xFeed = curate(raw?.xFeed || []);
  const story = editorial[id]
    ? {
        ...editorial[id],
        asOf: '2026-12-25',
        keyDates: (raw?.story.dramaAndCatalysts || [])
          .flatMap((e, i) => {
            const text = dates[symbol]?.[i];
            return text && e.source?.startsWith('https://')
              ? [{ date: e.date, source: e.source, text: checked(text) }]
              : [];
          })
          .sort((a, b) => b.date.localeCompare(a.date)),
        reference:
          sourceRefs[symbol] ||
          (c ? 'https://www.coingecko.com/en/coins/' + id : 'https://ensemble.io/'),
      }
    : undefined;
  return attach(
    {
      id,
      symbol,
      name: c?.name || raw?.name || 'Native HYPE',
      chain,
      address,
      wrapped: !!c?.wrapped,
      volumeRank: c?.rank ? Number(c.rank) : undefined,
      price:
        raw?.price ||
        (c
          ? {
              usd: c.px,
              change24hPct: c.d1,
              marketCapUsd: c.mcap,
              source: 'Store',
              asOfUtc: store.asOf,
            }
          : undefined),
      holders,
      keyPlayerWallets: [],
      story,
      xFeed,
      xAsOf: xFeed.length ? '2026-12-25T16:39:00Z' : undefined,
      xNarrativeDraft: summarize(xFeed),
      summary: '',
    },
    ext,
    raw,
    wallets,
    labels,
  );
};
const rows = store.coins
  .filter((c) => c.sale)
  .sort((a, b) => b.vol - a.vol || a.id.localeCompare(b.id))
  .map((c) => generate(c.id, c));
const top = rows.slice(0, 50),
  more = [generate('pt-ivol'), generate('native-hype')];
if (rows.length !== 433 || rows.some((t) => !t.summary) || top.some((t) => !t.story))
  throw Error('Snapshot coverage');
const all = [...rows, ...more];
for (const t of all) {
  if (t.holders.topHolders.some((h) => !validAddress(t.chain, h.address)))
    throw Error('Address ' + t.id);
  if (t.holders.topHolders.length && !chains.includes(t.chain as (typeof chains)[number]))
    throw Error('Chain ' + t.id);
}
const report = {
  top50Maps: top.filter((t) => t.holders.topHolders.length).length,
  top50X: top.filter((t) => t.xFeed.length).length,
  transferMaps: all.filter((t) => t.holders.links.length).map((t) => t.id),
  uniqueProfileRoutes: new Set(
    all.flatMap((t) => t.holders.topHolders.map((h) => addrKey(t.chain, h.address))),
  ).size,
  matchedMapAdjustments: rows
    .filter((t) => t.holders.storeTop10 != null)
    .map((t) => ({ id: t.id, store: t.holders.storeTop10, map: t.holders.top10SharePct })),
  saleRows: rows.length,
  storePulse: store.coins.filter((c) => c.holders || c.top10 != null).length,
  externalBackfill: rows.filter((t) => t.holders.countUrl).map((t) => t.id),
  rejectedTop10: store.rejectedTop10,
  stories: all.filter((t) => t.story).length,
  rawPosts: pack.sourceCount ?? pack.tokens.flatMap((t) => t.xFeed).length,
  displayPosts: all.flatMap((t) => t.xFeed).length,
  profiles: wallets.length,
  maps: all.filter((t) => t.holders.topHolders.length).length,
  addressRows: all.flatMap((t) => t.holders.topHolders).length,
  transfers: all.flatMap((t) => t.holders.links).reduce((n, e) => n + e.count, 0),
  missingContract: rows.filter((t) => !t.address).map((t) => t.id),
};
const counts = {
  tokens: 50,
  realXPostsInFeeds: top.flatMap((t) => t.xFeed).length,
  walletProfiles: wallets.length,
  realWalletProfiles: wallets.length,
  demoWalletProfiles: 0,
};
write('token-intel-top50', {
  schemaVersion: 'token-intel-pack@2',
  builtAtMt: pack.builtAtMt,
  selection:
    'Top 50 by all-market 24h volume among 433 sale rows. Dec 23 store, Dec 25 enrichments.',
  sourceLegend: {
    Store: 'Pass 15 coins snapshot',
    Ethplorer: 'Captured Dec 25 via supplied pack',
    x_api_live: 'Dated X API captures',
    explorer: 'Individual retrieval and cache labels on holder records',
  },
  counts,
  tokens: top,
  wallets,
});
write('fallback-433', rows);
write('additional', more);
write('whale-leaderboard', leaderboard({ tokens: all, wallets, coins: store.coins }));
write('coverage', report);
const records = all.map((t, i) => ({
  storeRank: i < 433 ? i + 1 : null,
  id: t.id,
  chain: t.chain,
  address: t.address,
  scope: t.wrapped ? 'wrapper' : 'asset',
  count: t.holders.count,
  countSource: t.holders.countSource,
  countAsOf: t.holders.countAsOf,
  countURL: t.holders.countUrl,
  share: t.holders.top10SharePct,
  shareSource: t.holders.shareSource,
  shareAsOf: t.holders.shareAsOf,
  mapSource: t.holders.source,
  mapURL: t.holders.sourceUrl,
  addresses: t.holders.topHolders.length,
  links: t.holders.links.length,
  posts: t.xFeed.length,
  story: !!t.story,
}));
const csvField = (v: unknown) => '"' + String(v ?? '').replaceAll('"', '""') + '"';
writeFileSync(
  new URL('data/source-register.csv', root),
  [Object.keys(records[0]), ...records.map((r) => Object.values(r))]
    .map((row) => row.map(csvField).join(','))
    .join('\n') + '\n',
);
console.log(report);
