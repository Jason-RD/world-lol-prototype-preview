import { addrKey, chains, excluded, flow, grade, summary } from './model.ts';
import type { Catalog, Position, Holder, Intel, Coin } from './model.ts';
export type Line = { id: string; sym: string; chain: string; usd: number };
export type Policy = {
  allows: (c: Coin, chain: string) => boolean;
  owned?: (id: string) => boolean;
};
export type Quote = {
  totalCents: number;
  signatures: number;
  feesCents: number;
  networkCents: number;
  expires: number;
  mode: string;
  quoteId?: string;
};
export type Quoter = (lines: Line[]) => Promise<Quote>;
export function resolve(coins: Coin[], p: Position) {
  if (!p.contract) return;
  const key = addrKey(p.chain, p.contract);
  const hits = coins.filter(
    (c) => c.addresses[p.chain] && addrKey(p.chain, c.addresses[p.chain]) === key,
  );
  return hits.length === 1 ? hits[0] : undefined;
}
export function nameOf(data: Catalog, t: Intel, h: Holder) {
  const w = data.wallets.find((w) => addrKey(w.chain, w.address) === addrKey(t.chain, h.address));
  return (
    h.label ||
    w?.archetype ||
    (excluded(h)
      ? h.walletClass === 'burn'
        ? 'Burn address'
        : 'Contract'
      : t.symbol + ' holder #' + h.rank)
  );
}
export function tokenView(data: Catalog, t: Intel, d: 7 | 30) {
  const h = t.holders;
  const rows = h.topHolders.map((r) => ({
    ...r,
    name: nameOf(data, t, r),
    excluded: excluded(r),
    flow: flow(r, d),
    profile: data.wallets.some((w) => addrKey(w.chain, w.address) === addrKey(t.chain, r.address)),
  }));
  const multi = data.wallets.find(
    (w) =>
      w.portfolio.length >= 3 &&
      w.portfolio.some((p) => addrKey(p.chain, p.contract) === addrKey(t.chain, t.address)),
  );
  return {
    ...t,
    multi: multi ? { address: multi.address } : undefined,
    summary: summary(h, d),
    grade: grade(h.top10SharePct),
    holders: { ...h, topHolders: rows },
    coverage: rows.filter((r) => r.flow).length,
    windows: rows.some((r) => flow(r, 7) || flow(r, 30)),
  };
}
export function leaderboard(data: Catalog, chain?: string) {
  const rows = data.tokens.flatMap((t) =>
    chains.some((c) => c === t.chain) && (!chain || chain === t.chain)
      ? t.holders.topHolders
          .filter((h) => !excluded(h))
          .map((h) => ({
            id: t.id,
            address: h.address,
            chain: t.chain,
            name: nameOf(data, t, h),
            symbol: t.symbol,
            share: h.sharePctOfSupply,
            balance: h.balanceTokens,
            source: t.holders.source,
            asOf: t.holders.asOf,
            approx: h.approx,
            status: flow(h, 7)?.status,
            rank: h.rank,
            wrapped: t.wrapped,
          }))
      : [],
  );
  return rows.sort((a, b) => b.share - a.share || a.address.localeCompare(b.address));
}
export function profile(data: Catalog, chain: string, address: string, context: string) {
  const key = addrKey(chain, address),
    w = data.wallets.find((w) => addrKey(w.chain, w.address) === key);
  const positions: Position[] = [],
    held: { t: Intel; h: Holder }[] = [];
  for (const p of w?.portfolio || []) {
    if (p.airdrop || p.spam || w?.hiddenSpamOrDustTokens?.includes(p.token)) continue;
    positions.push({
      ...p,
      id: resolve(data.coins, p)?.id,
      asOf: w?.asOf || '2026-12-25',
      source: w?.source === 'real_onchain' ? 'Ethplorer' : w?.source,
    });
  }
  for (const t of data.tokens) {
    if (chain !== t.chain) continue;
    const h = t.holders.topHolders.find((r) => addrKey(chain, r.address) === key);
    if (!h) continue;
    held.push({ t, h });
    const pos = positions.find((p) => p.id === t.id);
    if (
      pos &&
      h.source === 'Bubblemaps' &&
      Date.parse(pos.asOf || '') < Date.parse(t.holders.asOf || '')
    ) {
      pos.balance = h.balanceTokens;
      pos.usd = undefined;
      pos.sharePct = undefined;
      pos.asOf = t.holders.asOf;
      pos.source = h.source;
    }
    if (!pos)
      positions.push({
        id: t.id,
        token: t.symbol,
        name: t.name,
        chain,
        contract: t.address,
        balance: h.balanceTokens,
        usd: h.valueUsd,
        approx: h.approx,
        source: t.holders.source,
        asOf: t.holders.asOf,
      });
  }
  if (!positions.length) return;
  const lead = held.find((x) => x.t.id === context) || held[0];
  const sorted = positions.sort(
    (a, b) => Number(b.id === context) - Number(a.id === context) || (b.usd || 0) - (a.usd || 0),
  );
  const p = sorted[0],
    focus = data.tokens.find((t) => t.id === p.id);
  const h = held.find((x) => x.t.id === p.id)?.h;
  return {
    address,
    chain,
    name: w?.archetype || (lead && nameOf(data, lead.t, lead.h)) || 'Token holder',
    label: lead?.h.label,
    context: focus?.id,
    symbol: p.token,
    source: p.source,
    asOf: p.asOf,
    portfolio: sorted,
    flows: h ? { week: flow(h, 7), month: flow(h, 30) } : {},
    excluded: held.some((x) => excluded(x.h)),
    recentMoves: w?.recentMoves || [],
    newPositions:
      w?.newPositions7d?.filter((x) => x.isNewPosition === true).map((x) => x.token) || [],
    knownTotal: positions.every((p) => p.usd != null)
      ? positions.reduce((s, p) => s + p.usd!, 0)
      : undefined,
  };
}
export type Profile = NonNullable<ReturnType<typeof profile>>;
// Same function for Home and wallet offers. Require a single pool on the exact chain.
export function homeEligible(
  c: Coin | undefined,
  chain: string,
  policy: Policy,
  amount = 5,
  pack = true,
) {
  if (
    !c ||
    !c.sale ||
    c.stock ||
    !chains.some((k) => k === chain) ||
    !c.addresses[chain] ||
    (pack && ['stable', 'wrapped', 'pt', 'fund'].includes(c.kind))
  )
    return false;
  const l = c.limits[chain];
  return (
    !!l &&
    Number.isFinite(l.depth) &&
    l.depth! >= 100000 &&
    Number.isFinite(l.room) &&
    Math.min(l.room!, l.depth!) >= amount * 10 &&
    policy.allows(c, chain) &&
    !(pack && policy.owned?.(c.id))
  );
}
// Allocate whole dollars by relative weight, with a floor on every leg.
export function distribute(weights: number[], budget: number) {
  const parts = weights.map(() => 5);
  for (let i = parts.length * 5; i < budget; i++) {
    const total = weights.reduce((a, b) => a + b, 0);
    const deficit = parts.map((n, j) => (weights[j] * budget) / total - n);
    parts[deficit.indexOf(Math.max(...deficit))]++;
  }
  return parts;
}
export function buildPack(user: Profile, coins: Coin[], budget: number, policy: Policy) {
  if (user.excluded || ![25, 50, 100].includes(budget)) return [];
  const sorted = user.portfolio
    .filter((p) => Number.isFinite(p.usd) && p.usd! >= 1000 && !p.spam && !p.airdrop)
    .sort((a, b) => b.usd! - a.usd!);
  const picks: { coin: Coin; p: Position }[] = [];
  for (const p of sorted) {
    const coin = resolve(coins, p);
    if (!coin || !homeEligible(coin, p.chain, policy) || picks.some((v) => v.coin.id === coin.id))
      continue;
    picks.push({ coin, p });
    while (picks.length === 3) {
      const amounts = distribute(
        picks.map((x) => x.p.usd!),
        budget,
      );
      const failed = picks.findIndex(
        ({ coin, p }, i) => !homeEligible(coin, p.chain, policy, amounts[i]),
      );
      if (failed >= 0) {
        picks.splice(failed, 1);
        continue;
      }
      return picks.map(({ coin, p }, i) => ({
        id: coin.id,
        sym: coin.sym,
        chain: p.chain,
        usd: amounts[i],
      }));
    }
  }
  return [];
}
export function dryQuote(coins: Coin[], network: Record<string, number>): Quoter {
  return async (lines) => {
    const feesCents = lines.reduce(
      (s, x) => s + Math.round((x.usd * (coins.find((c) => c.id === x.id)?.fee ? 100 : 25)) / 100),
      0,
    );
    const networkCents = lines.reduce((s, x) => s + Math.round(network[x.chain] * 100), 0);
    // Locally funded USDC, unbatched EVM swaps plus a permit per EVM chain.
    const signatures =
      lines.filter((x) => x.chain !== 'solana').length + new Set(lines.map((x) => x.chain)).size;
    return {
      totalCents: lines.reduce((s, x) => s + x.usd * 100, feesCents + networkCents),
      feesCents,
      networkCents,
      signatures,
      mode: 'Estimate',
      expires: Date.now() + 60000,
    };
  };
}
export async function offer(
  data: Catalog,
  user: Profile,
  budget: number,
  policy: Policy,
  quote: Quoter,
  only?: string,
) {
  let lines = buildPack(user, data.coins, budget, policy);
  if (only) {
    const p = user.portfolio.find((p) => p.id === only),
      c = p && resolve(data.coins, p);
    lines =
      p &&
      c &&
      Number.isInteger(budget) &&
      budget >= 5 &&
      homeEligible(c, p.chain, policy, budget, false)
        ? [{ id: c.id, sym: c.sym, chain: p.chain, usd: budget }]
        : [];
  }
  if (!lines.length) return;
  const q = await quote(lines);
  if (
    ![q.totalCents, q.feesCents, q.networkCents, q.signatures].every(
      (n) => Number.isSafeInteger(n) && n >= 0,
    ) ||
    !q.signatures ||
    q.totalCents !== budget * 100 + q.feesCents + q.networkCents ||
    !Number.isFinite(q.expires) ||
    q.expires <= Date.now()
  )
    throw Error('Invalid quote');
  return { lines, ...q };
}
