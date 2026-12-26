// USD, price and LOL are integer millionths. BTC is always satoshis. Rates are ppm.
export const U = 1_000_000n,
  SAT = 100_000_000n,
  HOUR = 3600000,
  DAY = 24 * HOUR;
export const cfg = Object.freeze({
  trade: 2500n,
  meme: 10000n,
  maintenance: 25000n,
  liquidation: 10000n,
  floor: 20n,
  delay: 300,
  stale: 3000,
  spread: 5000n,
  house: 25000n * U,
  initial: 10000n * U,
  band: 25n * U,
  leverages: [1, 2, 5, 10, 20],
});
export type Side = 'UP' | 'DOWN';
export type Mode = 'isolated' | 'cross';
export type Position = {
  side: Side;
  mode: Mode;
  leverage: number;
  entry: bigint;
  sats: bigint;
  margin: bigint;
  opened: number;
  lastHour: number;
  stop: bigint;
  take: bigint;
};
export const min = (a: bigint, b: bigint) => (a < b ? a : b),
  max = (a: bigint, b: bigint) => (a > b ? a : b),
  abs = (x: bigint) => (x < 0n ? -x : x);
export function ensure(condition: unknown, code: string): asserts condition {
  if (!condition) throw Error(code);
}
export const ceil = (a: bigint, b: bigint) => (a + b - 1n) / b;
export const floor = (a: bigint, b: bigint) => (a >= 0n ? a / b : -ceil(-a, b));
export const sign = (side: Side) => (side === 'UP' ? 1n : -1n);
export function caps(house = cfg.house) {
  const oi = max(0n, house * 3n);
  return { oi, net: (oi * 6n) / 10n, player: oi / 20n };
}
export function sizeOrder(cash: bigint, leverage: number, limit: bigint, rate: bigint = cfg.trade) {
  ensure(cash > 0n && cfg.leverages.includes(leverage) && rate >= 0n && rate < U, 'BAD_MARGIN');
  const l = BigInt(leverage),
    raw = (cash * l * U) / (U + rate * l),
    size = min(raw, limit),
    fee = ceil(size * rate, U);
  ensure(size > 0n && fee < cash, 'INSUFFICIENT_CASH');
  return { size, fee, margin: cash - fee, capped: size < raw };
}
export function quote(
  cash: bigint,
  leverage: number,
  price: bigint,
  side: Side,
  mode: Mode,
  free: bigint,
  cap = caps().player,
) {
  ensure(price > 0n && free >= cash, 'INSUFFICIENT_CASH');
  const q = sizeOrder(cash, leverage, cap),
    sats = (q.size * SAT) / price;
  ensure(sats > 0n, 'ORDER_TOO_SMALL');
  const size = (sats * price) / SAT,
    fee = ceil(size * cfg.trade, U),
    margin = cash - fee;
  const collateral = mode === 'cross' ? free - fee : margin;
  return {
    ...q,
    size,
    margin,
    sats,
    fee,
    liq: liquidation(side, price, sats, collateral),
    effective: Number(size) / Number(collateral),
  };
}
export function liquidation(side: Side, entry: bigint, sats: bigint, collateral: bigint) {
  ensure(entry > 0n && sats > 0n && collateral >= 0n, 'BAD_POSITION');
  const d = sign(side),
    n = entry * sats - d * collateral * SAT;
  return max(0n, (n * U) / (sats * (U - d * cfg.maintenance)));
}
export function exposure(p: Position, price: bigint, cash: bigint) {
  const size = (p.sats * price) / SAT,
    pnl = floor(sign(p.side) * (price - p.entry) * p.sats, SAT);
  const backing = p.margin + (p.mode === 'cross' ? cash : 0n),
    equity = backing + pnl,
    maintenance = ceil(size * cfg.maintenance, U);
  return {
    size,
    pnl,
    equity,
    maintenance,
    liq: liquidation(p.side, p.entry, p.sats, backing),
    liquidate: equity <= maintenance,
    risk: equity <= 0n ? 100 : Math.min(100, Number((maintenance * 1000n) / equity) / 10),
  };
}
export function funding(size: bigint, side: Side, rate: bigint) {
  ensure(size >= 0n && abs(rate) < U, 'BAD_FUNDING');
  return ceil(size * max(cfg.floor, rate * sign(side)), U);
}
export function hourly(p: Position, at: number, price: bigint, rate: bigint) {
  const hour = Math.floor(at / HOUR);
  if (hour <= p.lastHour || hour <= Math.floor(p.opened / HOUR)) return null;
  // Each rate applies only to its own hour. Replay past ticks in order to backfill.
  return { hour, rate, charge: funding((p.sats * price) / SAT, p.side, rate) };
}
export function fresh(t: { mid: bigint; mark: bigint; at: number }, now: number) {
  return (
    t.mid > 0n &&
    t.mark > 0n &&
    now >= t.at &&
    now - t.at < cfg.stale &&
    abs(t.mid - t.mark) * U <= cfg.spread * t.mark
  );
}
export type Limits = {
  oi: bigint;
  net: bigint;
  house: bigint;
  manual: boolean;
  hedge: boolean;
};
export function allowOpen(l: Limits, side: Side, size: bigint) {
  const target = abs(l.net + sign(side) * size),
    increase = target > abs(l.net),
    cap = caps(l.house);
  ensure(!l.manual, 'PAUSED_MANUAL');
  ensure(l.house > 0n && size <= cap.player && l.oi + size <= cap.oi, 'CAP_OI');
  ensure(!increase || !l.hedge, 'PAUSED_HEDGE');
  ensure(!increase || target <= cap.net, 'CAP_NET');
}
export function hedgePlan(net: bigint, held: bigint, collateral: bigint, lagMs: number, rejected = false) {
  const diff = net - held,
    tooFar = abs(diff) > cfg.band;
  return {
    target: net,
    ioc: tooFar ? diff : 0n,
    alert: abs(held) >= 3n * collateral || abs(net) > 3n * collateral,
    pause: rejected || abs(held) >= 4n * collateral || (abs(diff) > 5n * cfg.band && lagMs >= 5000),
  };
}
export function waterfall(loss: bigint, stake: bigint, insurance: bigint, reserve: bigint) {
  ensure(
    [loss, stake, insurance, reserve].every((n) => n >= 0n),
    'BAD_LOSS',
  );
  const player = min(loss, stake),
    fund = min(loss - player, insurance),
    house = min(loss - player - fund, reserve);
  return { player, fund, house, manual: loss - player - fund - house };
}
export function tokenCap(size: bigint, inCart = 0n) {
  ensure(size >= 0n && inCart >= 0n, 'BAD_VAULT');
  // Round the total limit first so small prior fills cannot lift the ceiling.
  const limit = (size / (100n * U)) * 10n * U;
  return max(0n, limit - inCart);
}
export function suggestion(btc: bigint, volSize: bigint, inCart = 0n) {
  if (btc < 120n * U) return 0n;
  const remaining = min(
    tokenCap(min(volSize, 76400n * U), inCart),
    max(0n, ((btc + 30n * U) / (60n * U)) * 5n * U - inCart),
  );
  return remaining >= 10n * U ? remaining : 0n;
}
export function liveSuggestion(
  btc: bigint,
  snap: { size: bigint; asOf: number } | null,
  now: number,
  inCart = 0n,
) {
  if (!snap || snap.size <= 0n || now < snap.asOf || now - snap.asOf > 60000) return 0n;
  return suggestion(btc, snap.size, inCart);
}
