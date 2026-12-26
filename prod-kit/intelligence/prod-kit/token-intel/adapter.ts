import { isPct, summary, addrKey } from './model.ts';
import type { Coin, Holder, Wallet, Intel, Holders, Link } from './model.ts';
export interface Explorer {
  source: string;
  url: string;
  count?: number;
  approx?: boolean;
  cache: string;
  address: string;
  chain: string;
  observed: string;
  rows?: [number, string, number, number, string?][];
}
export function fallback(
  c: Pick<Coin, 'holders' | 'top10'>,
  date: string,
  extra?: Explorer,
): Holders | undefined {
  const count = c.holders && c.holders > 0 ? c.holders : extra?.count,
    share = isPct(c.top10) ? c.top10 : undefined;
  if (!count && share == null) return;
  const useExtra = !c.holders && extra;
  return {
    state: 'aggregate',
    topHolders: [],
    links: [],
    count,
    countSource: useExtra ? extra.source : 'Store',
    countUrl: useExtra ? extra.url : undefined,
    countAsOf: useExtra ? capture(extra) : date,
    approx: !!useExtra && extra.approx,
    top10SharePct: share,
    shareSource: share != null ? 'Store' : undefined,
    shareAsOf: share != null ? date : undefined,
  };
}
export function capture(v: Explorer) {
  return (
    'Retrieved ' +
    v.observed +
    ' · page indexed ' +
    (v.cache === 'today'
      ? 'that day'
      : v.cache === 'yesterday'
        ? 'a day earlier'
        : v.cache.replace('ago', 'earlier'))
  );
}
export function classify(address: string, label: string | undefined, contract: string) {
  if (/^0x0{36}(dead|0000)$/i.test(address) || /burn|dead/i.test(label || '')) return 'burn';
  if (
    address.toLowerCase() === contract.toLowerCase() ||
    /timelock|contract|bridge|migrator|pool|uniswap|pancakeswap|morpho/i.test(label || '')
  )
    return 'contract';
  if (
    /binance|kraken|bitget|okx|bybit|exchange|coinbase|kucoin|robinhood|gemini|gate io|bitvavo/i.test(
      label || '',
    )
  )
    return 'exchange';
  return label ? 'entity' : 'unclassified';
}
export function aggregateLinks(edges: Link[]) {
  const grouped = new Map<string, Link>();
  for (const e of edges) {
    const k = [e.from, e.to, e.kind].join('/');
    const prev = grouped.get(k);
    if (prev) prev.count += e.count;
    else grouped.set(k, { ...e });
  }
  return Array.from(grouped.values());
}
export function attach(
  t: Intel,
  ext: Explorer | undefined,
  original: Intel | undefined,
  wallets: Wallet[],
  labels: Map<string, string>,
) {
  const h = t.holders;
  if (original?.holders.topHolders.length) {
    if (addrKey(original.chain, original.address) !== addrKey(t.chain, t.address))
      throw Error('Contract mismatch');
    Object.assign(h, {
      state: 'read',
      source: 'Ethplorer',
      asOf: '2026-12-25',
      top10SharePct: original.holders.top10SharePct,
      top20SharePct: original.holders.top20SharePct,
      shareSource: 'Ethplorer',
      shareAsOf: '2026-12-25',
    });
    h.topHolders = original.holders.topHolders.map((r) => {
      const {
        rank,
        address,
        sharePctOfSupply,
        balanceTokens,
        valueUsd,
        isContract,
        walletClass,
        source,
      } = r;
      let label = r.label?.split(' (')[0];
      if (label === 'Exchange-style wallet') label = 'Possible exchange';
      if (walletClass.startsWith('issuer')) label += ' contract';
      const clean = (f?: Holder['flow7d']) =>
        f?.coverageComplete ? { coverageComplete: true, netTokens: f.netTokens } : undefined;
      return {
        rank,
        address,
        sharePctOfSupply,
        balanceTokens,
        valueUsd,
        isContract,
        walletClass,
        source,
        label,
        flow7d: clean(r.flow7d),
        flow30d: clean(r.flow30d),
      };
    });
    const links: Link[] = [];
    for (const r of h.topHolders) {
      const w = wallets.find((w) => addrKey(w.chain, w.address) === addrKey(t.chain, r.address));
      for (const m of w?.recentMoves || []) {
        if (m.token !== t.symbol || m.amount < 1 || !m.counterparty) continue;
        const incoming = m.direction === 'received';
        links.push({
          from: incoming ? m.counterparty : r.address,
          to: incoming ? r.address : m.counterparty,
          count: 1,
          url: m.explorer,
          kind: 'transfer',
        });
      }
    }
    h.links = aggregateLinks(links);
  } else if (ext?.rows) {
    h.topHolders = ext.rows.map(([rank, address, balanceTokens, sharePctOfSupply, tag]) => {
      const label = labels.get(addrKey(t.chain, address)) || tag || undefined;
      const walletClass = classify(address, label, t.address);
      return {
        rank,
        address,
        balanceTokens,
        sharePctOfSupply,
        label: walletClass === 'burn' ? 'Burn address' : label,
        walletClass,
        source: ext.source,
        approx: true,
      };
    });
    h.asOf = capture(ext);
    h.source = ext.source;
    h.sourceUrl = ext.url;
    h.state = 'read';
    if (h.topHolders.length >= 10) {
      h.storeTop10 = h.top10SharePct;
      const share = Number(
        h.topHolders
          .slice(0, 10)
          .reduce((s, r) => s + r.sharePctOfSupply, 0)
          .toFixed(2),
      );
      if (isPct(share)) {
        h.top10SharePct = share;
        h.shareSource = ext.source;
        h.shareAsOf = h.asOf;
      }
    }
  }
  t.keyPlayerWallets = wallets
    .filter((w) =>
      w.portfolio.some((p) => addrKey(p.chain, p.contract) === addrKey(t.chain, t.address)),
    )
    .map((w) => w.walletId);
  t.summary = summary(h);
  return t;
}

// Accept both hydrated Home coins and the compact Pass 15 columnar file.
export function storePulses(
  input:
    | { col: string[]; rows: unknown[][]; at: string }
    | Array<Pick<Coin, 'id' | 'holders' | 'top10'> & { sale: boolean | number }>,
  extras: Record<string, Explorer> = {},
  asOf?: string,
) {
  const rows = Array.isArray(input)
    ? input
    : input.rows.map((values) => Object.fromEntries(input.col.map((key, i) => [key, values[i]])));
  const date = asOf || (Array.isArray(input) ? undefined : input.at);
  if (!date) throw Error('A store snapshot date is required');
  const result = new Map<string, Holders>();
  for (const row of rows) {
    if (!row.sale) continue;
    if (typeof row.id !== 'string' || !row.id || result.has(row.id))
      throw Error('Missing or duplicate store identity');
    const h = fallback(
      {
        holders:
          typeof row.holders === 'number' && Number.isSafeInteger(row.holders) ? row.holders : null,
        top10: isPct(row.top10) ? row.top10 : null,
      },
      date,
      extras[row.id],
    );
    if (h) result.set(row.id, h);
  }
  return result;
}
