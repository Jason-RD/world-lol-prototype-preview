import { U, DAY, min, max, ensure } from './risk.ts';
export const ERA = 100_000_000n * U;
export type Pool = { era: number; room: bigint };
export const newPool = (): Pool => ({ era: 1, room: ERA });
// Both shopper allocation and additional referral allocation count against each era.
export function issue(pool: Pool, fee: bigint, referred = false) {
  ensure(fee >= 0n && pool.era >= 1 && pool.era <= 128 && pool.room >= 0n && pool.room <= ERA, 'BAD_REBATE');
  const buyback = (fee * 8n) / 10n;
  let buyer = 0n,
    bonus = 0n;
  while (fee) {
    const base = (x: bigint) => (x * 100n) >> BigInt(pool.era - 1);
    const total = (x: bigint) => base(x) + (referred ? base(x) / 10n : 0n);
    let lo = 0n,
      hi = fee;
    while (lo < hi) {
      const m = (lo + hi + 1n) / 2n;
      if (total(m) <= pool.room) lo = m;
      else hi = m - 1n;
    }
    buyer += base(lo);
    bonus += total(lo) - base(lo);
    pool.room -= total(lo);
    fee -= lo;
    if (fee) {
      pool.era++;
      pool.room = ERA;
    }
  }
  return { buyer, bonus, buyback };
}
export const periods = ['daily', 'weekly', 'season'] as const;
export type Period = (typeof periods)[number];
export function startOf(at: number, period: Period) {
  const epoch = 4 * DAY;
  const duration = { daily: DAY, weekly: 7 * DAY, season: 28 * DAY }[period];
  return Math.floor((at - epoch) / duration) * duration + epoch;
}
export type Stats = {
  start: number;
  base: bigint;
  integral: bigint;
  last: number;
  prior: bigint;
  fees: bigint;
  trades: number;
};
export const stats = (at: number, equity: bigint, period: Period): Stats => ({
  start: startOf(at, period),
  base: equity,
  integral: 0n,
  last: at,
  prior: equity,
  fees: 0n,
  trades: 0,
});
export function observe(s: Stats, at: number, equity: bigint) {
  ensure(at >= s.last, 'STALE_OBSERVATION');
  s.integral += s.prior * BigInt(at - s.last);
  s.prior = equity;
  s.last = at;
}
export function adjustedScore(segments: { before: bigint; after: bigint }[]) {
  // A new segment starts immediately after each external flow.
  let index = 1_000_000_000_000n;
  for (const x of segments) {
    ensure(x.before > 0n && x.after >= 0n, 'BAD_EQUITY');
    index = (index * x.after) / x.before;
  }
  return index;
}
export type Competitor = { id: string; score: bigint; fees: bigint; average: bigint; trades: number };
export function qualify(row: Competitor) {
  return row.trades >= 20 && row.average >= 100n * U;
}
export const tier = (i: number, b: bigint) =>
  i < 3 ? (b * [30n, 20n, 12n][i]) / 100n : i < 10 ? (b * 38n) / 700n : 0n;
export function settlement(rows: Competitor[], budget: bigint, feeToLol: (usd: bigint) => bigint) {
  ensure(budget >= 0n && new Set(rows.map((x) => x.id)).size === rows.length, 'BAD_POOL');
  let carry = budget;
  const winners = rows
    .filter(qualify)
    .sort(byScore)
    .slice(0, 10)
    .map((r, i) => {
      const prize = min(tier(i, budget), feeToLol(r.fees / 4n));
      ensure(prize >= 0n, 'BAD_PRIZE');
      carry -= prize;
      return { id: r.id, prize };
    });
  return { winners, carry };
}
export function byScore(a: Competitor, b: Competitor) {
  return a.score === b.score ? a.id.localeCompare(b.id) : a.score > b.score ? -1 : 1;
}
export const budgets = { daily: 1000n * U, weekly: 5000n * U, season: 20000n * U };
export const names = [
  'Kai River',
  'Ada Lane',
  'Max Vale',
  'Jules Kim',
  'Mia Park',
  'Sam Atlas',
  'Ari West',
  'Luna Ray',
  'Noah Fox',
  'Zoe Cruz',
];
// Clearly marked synthetic opponents. Only their inspectable positions are public.
export function samples(at: number, period: Period, mid: bigint) {
  const offset = periods.indexOf(period);
  return names.map((name, i) => {
    const side = (i + offset) % 3 ? ('DOWN' as const) : ('UP' as const),
      leverage = [2, 5, 10, 1, 20][(i + offset) % 5];
    const score =
      1000000000000n +
      BigInt(Math.trunc((4.5 - ((i + 3 * offset) % 10) + Math.sin(at / 8000 + i * 2) * 2.1) * 1e9));
    return {
      name,
      id: 'demo-' + i,
      score,
      fees: (50n + BigInt(i * 3)) * U,
      average: 4000n * U,
      trades: 22 + i * 3,
      position: {
        side,
        leverage,
        mode: i % 2 ? ('cross' as const) : ('isolated' as const),
        amount: 100 + i * 10,
        entry: (Number(mid) / 1e6) * (1 + (i - 5) / 1000),
      },
    };
  });
}
export function entrant(id: string, s: Stats, equity: bigint, at: number): Competitor {
  const length = BigInt(Math.max(1, at - s.start));
  return {
    id,
    score: s.base ? adjustedScore([{ before: s.base, after: max(0n, equity) }]) : 0n,
    fees: s.fees,
    average: (s.integral + s.prior * BigInt(Math.max(0, at - s.last))) / length,
    trades: s.trades,
  };
}
