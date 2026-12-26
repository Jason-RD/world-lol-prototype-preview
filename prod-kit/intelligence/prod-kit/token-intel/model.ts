export const chains = ['solana', 'ethereum', 'bnb', 'hyperevm', 'base', 'robinhood'] as const;
export type Chain = (typeof chains)[number];
export interface Limit {
  room: number | null;
  depth: number | null;
  pair?: string;
}
export interface Coin {
  id: string;
  sym: string;
  name: string;
  chain: string;
  home: string;
  addresses: Record<string, string>;
  limits: Record<string, Limit>;
  wrapped: boolean;
  holders: number | null;
  top10: number | null;
  sale: number;
  stock: number;
  kind: string;
  why: string | number;
  fee: number;
  pool: number | null;
  vol: number;
  px: number;
  d1: number;
  mcap: number;
  rank: string;
  aisle: string;
}
export interface Flow {
  coverageComplete: boolean;
  netTokens?: number;
  badge?: string;
}
export interface Holder {
  rank: number;
  address: string;
  sharePctOfSupply: number;
  balanceTokens: number;
  valueUsd?: number;
  isContract?: boolean;
  walletClass: string;
  label?: string | null;
  source: string;
  flow7d?: Flow;
  flow30d?: Flow;
  approx?: boolean;
}
export interface Link {
  from: string;
  to: string;
  count: number;
  kind: 'transfer' | 'relationship';
  url?: string;
}
export interface Holders {
  state: 'read' | 'aggregate' | 'absent';
  source?: string;
  sourceUrl?: string;
  asOf?: string;
  count?: number;
  storeTop10?: number;
  countAsOf?: string;
  countSource?: string;
  countUrl?: string;
  approx?: boolean;
  top10SharePct?: number;
  top20SharePct?: number;
  shareSource?: string;
  shareAsOf?: string;
  topHolders: Holder[];
  links: Link[];
  clusters?: string[][];
}
export interface Position {
  token: string;
  name: string;
  chain: string;
  contract: string;
  balance: number;
  usd?: number;
  sharePct?: number;
  spam?: boolean;
  airdrop?: boolean;
  id?: string;
  approx?: boolean;
  source?: string;
  asOf?: string;
}
export interface Move {
  atUtc: string;
  direction: string;
  token: string;
  amount: number;
  counterparty: string;
  explorer: string;
}
export interface Wallet {
  walletId: string;
  address: string;
  chain: string;
  archetype: string;
  source: string;
  asOf?: string;
  sourceDetail?: string;
  portfolio: Position[];
  recentMoves: Move[];
  hiddenSpamOrDustTokens?: string[];
  newPositions7d?: { token: string; isNewPosition: boolean | string }[];
  route?: string;
}
export interface Post {
  postId: string;
  authorHandle: string;
  authorDisplayName: string;
  authorFollowers: number;
  createdAtUtc: string;
  text: string;
  likes: number;
  reposts: number;
  url: string;
  source: string;
}
export interface Story {
  whatItDoes: string;
  whereItCameFrom: string;
  keyDates: { date: string; text: string; source: string }[];
  asOf: string;
  reference?: string;
}
export interface Intel {
  id: string;
  name: string;
  symbol: string;
  address: string;
  chain: string;
  wrapped: boolean;
  volumeRank?: number;
  price?: {
    usd: number;
    asOfUtc: string;
    source: string;
    change24hPct?: number;
    marketCapUsd?: number;
  };
  holders: Holders;
  keyPlayerWallets: string[];
  story?: Story;
  xFeed: Post[];
  xAsOf?: string;
  xNarrativeDraft?: { whatXIsSaying: string[]; method: string };
  summary: string;
}
export interface Catalog {
  tokens: Intel[];
  wallets: Wallet[];
  coins: Coin[];
}
export const addrKey = (chain: string, address: string) =>
  chain + ':' + (chain === 'solana' ? address : address.toLowerCase());
export const validAddress = (chain: string, s: string) =>
  typeof s === 'string' &&
  (chain === 'solana' ? /^[1-9A-HJ-NP-Za-km-z]{32,44}$/ : /^0x[a-f0-9]{40}$/i).test(s);
export const isPct = (v: unknown): v is number => typeof v === 'number' && v >= 0 && v <= 100;
export const excluded = (h: Holder) =>
  !!h.isContract || !['unlabeled_wallet', 'unclassified', 'wallet'].includes(h.walletClass);
export function flow(h: Holder, d: 7 | 30) {
  const f = h[d === 7 ? 'flow7d' : 'flow30d'];
  if (
    excluded(h) ||
    !f?.coverageComplete ||
    !Number.isFinite(f.netTokens) ||
    !Number.isFinite(h.balanceTokens)
  )
    return;
  const net = f.netTokens!,
    before = h.balanceTokens - net;
  if (before < 0) return;
  return {
    net,
    before,
    status: net > before * 0.01 ? 'Adding' : net < -before * 0.01 ? 'Trimming' : 'Holding',
  };
}
export function grade(p: unknown) {
  return !isPct(p)
    ? undefined
    : p < 30
      ? 'Spread out'
      : p < 50
        ? 'Somewhat concentrated'
        : 'Concentrated';
}
export function summary(h: Holders, d: 7 | 30 = 7) {
  const rows = h.topHolders,
    issuer = rows.find((r) => r.walletClass.startsWith('issuer'));
  const scored = rows.map((r) => flow(r, d)).filter(Boolean),
    adding = scored.filter((f) => f?.status === 'Adding').length;
  const number = (n: number) =>
    ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ||
    String(n);
  const lead = issuer?.label
    ? issuer.label.replace(/ contract$/, '') +
      '’s contract holds ' +
      issuer.sharePctOfSupply.toFixed(1) +
      '%'
    : null;
  const detail = scored.length
    ? number(adding) +
      ' of ' +
      number(scored.length) +
      ' wallets with full ' +
      d +
      '-day records added tokens'
    : null;
  if (lead && detail) {
    const allHeld = scored.every((f) => f?.status === 'Holding');
    return (
      lead +
      ', and ' +
      (allHeld
        ? 'all ' + number(scored.length) + ' wallets with full ' + d + '-day records held steady'
        : detail) +
      '.'
    );
  }
  if (detail) return detail[0].toUpperCase() + detail.slice(1) + '.';
  if (isPct(h.top10SharePct))
    return (
      'The ten largest addresses hold ' +
      h.top10SharePct +
      '% of this token’s supply on this network.'
    );
  if (h.count)
    return (
      (h.approx ? 'About ' : '') +
      h.count.toLocaleString('en-US') +
      ' addresses hold this token on this network.'
    );
  if (rows.length)
    return 'The largest address in this sample holds ' + rows[0].sharePctOfSupply + '% of supply.';
  return '';
}
