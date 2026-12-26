import { z } from 'zod';
const n = z.number(),
  positive = n.positive(),
  amount = n
    .min(1)
    .max(1000000)
    .refine((v) => Math.abs(Math.round(v * 100) - v * 100) < 1e-6);
const mode = z.enum(['isolated', 'cross']),
  lev = z.union([z.literal(1), z.literal(2), z.literal(5), z.literal(10), z.literal(20)]);
const side = z.enum(['UP', 'DOWN']),
  action = z.enum(['UP', 'DOWN', 'FLAT']);
const key = z.string().regex(/^[a-zA-Z0-9_-]{8,80}$/),
  price = positive.max(10000000);
export const symbol = z.enum(['VOL', 'iVOL', 'BULL', 'iBULL', 'BEAR', 'iBEAR']);
export type SymbolName = z.infer<typeof symbol>;
export const Order = z.strictObject({
  clientOrderId: key,
  book: z.literal('paper'),
  action,
  leverage: lev.default(5),
  mode: mode.default('isolated'),
  amount: amount.optional(),
  limit: price.optional(),
  stop: price.optional(),
  take: price.optional(),
});
export type RequestOrder = z.infer<typeof Order>;
export const TokenOrder = z.strictObject({ clientOrderId: key, book: z.literal('paper'), symbol, amount });
export const Settings = z.strictObject({
  dailyLimit: n.min(0).max(1000000),
  btcUsd: n.min(0).max(100000000),
  leverage: lev,
  sound: z.boolean(),
});
export const Session = z.strictObject({ referrer: key.optional() });
const pos = z.object({
  side,
  mode,
  leverage: lev,
  entry: positive,
  margin: n,
  sats: n.int(),
  opened: n,
  stop: n,
  take: n,
  size: n,
  pnl: n,
  liq: n,
  risk: n.min(0).max(100),
  maintenance: n,
  equity: n,
  hold: n,
});
const Level = z.tuple([positive, positive]);
const Market = z.object({
  volume: n,
  mid: positive,
  mark: positive,
  at: n,
  source: z.enum(['Demo', 'Hyperliquid']),
  rate: n,
  bids: z.array(Level),
  asks: z.array(Level),
});
export const Status = z.object({ oi: n, net: n, cap: n, max: n, paused: z.string(), nextHour: n });
const row = z.object({
  name: z.string(),
  rank: n,
  delta: n,
  mine: z.boolean(),
  trades: n,
  eligible: z.boolean(),
  position: z.object({ side, mode, leverage: n, amount: n, entry: n }).nullable(),
});
const board = z.object({ start: n, pool: n, tiers: z.array(n), rows: z.array(row) });
export const OrderResult = z.object({
  clientOrderId: key,
  action: z.enum(['UP', 'DOWN', 'FLAT', 'BUY']),
  status: z.enum(['open', 'filled', 'rejected', 'cancelled', 'noop']),
  at: n,
  limit: n,
  code: z.string(),
  amount: n,
});
export const Frame = z.object({
  vol: z.object({
    source: z.enum(['snapshot', 'verified', 'unavailable']),
    sizeUsd: n.nonnegative(),
    observedAtMs: n,
  }),
  type: z.literal('snapshot'),
  version: z.literal(1),
  seq: n.int(),
  market: Market,
  status: Status,
  account: z.object({
    alias: z.string(),
    balance: n,
    cash: n,
    fees: n,
    lol: n,
    bonus: n,
    prizes: n,
    code: z.string(),
    settings: Settings,
    position: pos.nullable(),
    orders: z.array(OrderResult),
    funding: z.array(z.object({ hour: n, amount: n, rate: n })),
    shares: z.record(z.string(), n),
    holdings: z.record(z.string(), n),
    fills: z.array(
      z.object({ id: z.string(), at: n, event: z.string(), fee: n, price: n, lol: n, amount: n }),
    ),
    awards: z.array(z.object({ period: z.string(), at: n, prize: n })),
  }),
  boards: z.object({ daily: board, weekly: board, season: board }),
});
export const ErrorBody = z.object({ error: z.string() });
export const Candles = z.array(z.tuple([n, positive, positive, positive, positive, n, n, n]));
