const randomUUID = () => globalThis.crypto.randomUUID();
import {
  U,
  HOUR,
  DAY,
  cfg,
  caps,
  abs,
  min,
  max,
  ceil,
  allowOpen,
  ensure,
  exposure,
  fresh,
  hourly,
  funding,
  quote,
  sign,
  tokenCap,
  waterfall,
} from './risk.ts';
import type { Position, Limits } from './risk.ts';
import {
  budgets,
  periods,
  byScore,
  newPool,
  observe,
  issue,
  entrant,
  samples,
  tier,
  stats,
  qualify,
  startOf,
  settlement,
} from './rewards.ts';
import type { Period, Stats } from './rewards.ts';
import { journal } from './ledger.ts';
import type { Journal, Line } from './ledger.ts';
import type { Tick } from './market.ts';
import { Order, TokenOrder, Settings } from '../contracts/schema.ts';
import type { RequestOrder, SymbolName } from '../contracts/schema.ts';
import vaults from '../public/ensemble.json' with { type: 'json' };
export const dec = (x: bigint) => Number(x) / 1e6,
  micro = (x: number) => BigInt(Math.round(x * 1e6));
type Fill = {
  id: string;
  at: number;
  event: string;
  price: number;
  fee: number;
  lol: number;
  amount: number;
};
type Result = {
  clientOrderId: string;
  at: number;
  action: RequestOrder['action'] | 'BUY';
  limit: number;
  amount: number;
  status: 'open' | 'noop' | 'filled' | 'rejected' | 'cancelled';
  code: string;
};
type RecordOrder = Result & {
  request: RequestOrder | null;
  fingerprint: string;
};
type Account = {
  id: string;
  code: string;
  alias: string;
  ref: string;
  cash: bigint;
  fees: bigint;
  lol: bigint;
  bonus: bigint;
  prizes: bigint;
  settings: ReturnType<typeof Settings.parse>;
  position: Position | null;
  pending: string;
  auto: { at: number; event: string } | null;
  shares: Partial<Record<SymbolName, bigint>>;
  holdings: Partial<Record<SymbolName, bigint>>;
  orders: RecordOrder[];
  fills: Fill[];
  funding: { hour: number; rate: number; amount: number }[];
  awards: { period: string; at: number; prize: number }[];
  stats: Record<Period, Stats>;
  rates: number[];
  dailyBlocked: boolean;
};
type Ranking = { current: string[]; previous: string[]; bucket: number };
const periodMap = <T>(fn: (p: Period) => T) =>
  Object.fromEntries(periods.map((p) => [p, fn(p)])) as Record<Period, T>;
export function initial(at: number) {
  return {
    users: {} as Record<string, Account>,
    pool: newPool(),
    house: cfg.house,
    insurance: caps().oi / 20n,
    manual: false,
    hedge: false,
    periods: periodMap((p) => ({ start: startOf(at, p), budget: budgets[p] })),
    ranking: periodMap<Ranking>(() => ({
      current: [],
      previous: [],
      bucket: 0,
    })),
    lastAt: 0,
  };
}
export type State = ReturnType<typeof initial>;
function result({ request, fingerprint, ...r }: RecordOrder): Result {
  return r;
}
function value(a: Account, t: Tick) {
  const p = a.position;
  return a.cash + (p ? p.margin + exposure(p, t.mid, a.cash).pnl : 0n);
}
function balance(a: Account, t: Tick) {
  return max(0n, value(a, t));
}
import { policy } from './vaults.ts';
import type { Report } from './vaults.ts';
export class Engine {
  volReport: Report | null | undefined;
  s: State;
  entries: Journal[] = [];
  dirty = false;
  constructor(s: State) {
    this.s = s;
  }
  log(at: number, kind: string, lines: Line[], unit: Journal['unit'] = 'USD') {
    this.entries.push(journal(randomUUID(), at, kind, unit, lines));
    this.dirty = true;
  }
  create(id: string, at: number, ref = '') {
    if (this.s.users[id]) return;
    const other = Object.values(this.s.users).find((a) => a.code === ref);
    ensure(!ref || (other && other.id !== id), 'INVALID_REFERRAL');
    const code = randomUUID().slice(0, 12);
    const a: Account = {
      id,
      code,
      alias: 'Trader ' + code.slice(0, 5),
      ref: other?.id || '',
      cash: cfg.initial,
      fees: 0n,
      lol: 0n,
      bonus: 0n,
      prizes: 0n,
      shares: {},
      holdings: {},
      pending: '',
      auto: null,
      position: null,
      orders: [],
      fills: [],
      funding: [],
      awards: [],
      stats: periodMap((p) => stats(at, cfg.initial, p)),
      rates: [],
      dailyBlocked: false,
      settings: { dailyLimit: 0, btcUsd: 0, leverage: 5, sound: false },
    };
    this.s.users[id] = a;
    this.log(at, 'start', [
      [id + ':cash', cfg.initial],
      ['paper:bank', -cfg.initial],
    ]);
  }
  account(id: string) {
    const a = this.s.users[id];
    ensure(a, 'UNAUTHORIZED');
    return a;
  }
  refill(id: string, at: number) {
    const a = this.account(id);
    ensure(!a.pending && !a.position, 'CLOSE_FIRST');
    const delta = cfg.initial - a.cash;
    a.cash = cfg.initial;
    a.stats = periodMap((p) => stats(at, a.cash, p));
    a.dailyBlocked = false;
    this.log(at, 'refill', [
      [id + ':cash', delta],
      ['paper:bank', -delta],
    ]);
  }
  settings(id: string, data: unknown) {
    this.account(id).settings = Settings.parse(data);
    this.dirty = true;
  }
  limits(t: Tick, skip = ''): Limits {
    let oi = 0n,
      net = 0n;
    for (const a of Object.values(this.s.users)) {
      if (a.id === skip || !a.position) continue;
      const size = exposure(a.position, t.mid, a.cash).size;
      oi += size;
      net += size * sign(a.position.side);
    }
    return {
      oi,
      net,
      house: this.s.house,
      manual: this.s.manual,
      hedge: this.s.hedge,
    };
  }
  reward(a: Account, fee: bigint, at: number) {
    const { buyer, bonus } = issue(this.s.pool, fee, !!a.ref);
    a.lol += buyer;
    a.fees += fee;
    if (a.ref) {
      const r = this.account(a.ref);
      r.bonus += bonus;
      r.lol += bonus;
    }
    if (buyer)
      this.log(
        at,
        'rebate',
        [[a.id, buyer], ['paper:rebates', -buyer - bonus], ...(a.ref ? [[a.ref, bonus] as Line] : [])],
        'LOL',
      );
    return buyer;
  }
  prior(a: Account, key: string, body: unknown, at: number) {
    a.orders = a.orders.filter((o) => o.status === 'open' || at - o.at < DAY);
    const prior = a.orders.find((o) => o.clientOrderId === key);
    if (prior) {
      ensure(prior.fingerprint === JSON.stringify(body), 'ID_CONFLICT');
      return result(prior);
    }
    a.rates = a.rates.filter((v) => at - v < 60_000);
    ensure(a.rates.length < 30 && (!a.rates.length || at - a.rates.at(-1)! >= 1000), 'RATE_LIMIT');
  }
  buy(id: string, body: unknown, at: number, t?: Tick) {
    const a = this.account(id),
      o = TokenOrder.parse(body),
      old = this.prior(a, o.clientOrderId, o, at);
    if (old) return old;
    ensure(!a.pending && a.position?.mode !== 'cross', 'CLOSE_FIRST');
    const v = vaults[o.symbol],
      amount = micro(o.amount),
      held = a.holdings[o.symbol] || 0n;
    const ceiling = o.symbol === 'VOL' ? policy(this.volReport, at).size : micro(v.vaultSizeUsd);
    ensure(ceiling > 0n, 'VAULT_UNAVAILABLE');
    ensure(amount <= tokenCap(ceiling, held), 'VAULT_CAP');
    ensure(amount <= a.cash, 'INSUFFICIENT_CASH');
    const fee = ceil(amount * cfg.trade, U),
      remaining = amount - fee;
    const units = (remaining * 100_000_000n) / BigInt(Math.round(v.navPerShareUsd * 1e8));
    a.shares[o.symbol] = (a.shares[o.symbol] || 0n) + units;
    const before = t ? balance(a, t) : a.cash + (a.position?.margin || 0n);
    a.cash -= amount;
    a.holdings[o.symbol] = held + amount;
    const lol = this.reward(a, fee, at);
    this.log(at, 'buy ' + o.symbol, [
      [id + ':cash', -amount],
      [id + ':' + o.symbol, remaining],
      ['paper:buyback', (fee * 8n) / 10n],
      ['paper:ops', fee - (fee * 8n) / 10n],
    ]);
    for (const p of periods) {
      const s = a.stats[p];
      const after = max(0n, before - amount);
      observe(s, at, after);
      if (before > 0n) s.base = (s.base * after) / before;
    }
    a.fills.unshift({
      id: randomUUID(),
      at,
      event: 'Buy ' + o.symbol,
      amount: o.amount,
      price: v.navPerShareUsd,
      lol: dec(lol),
      fee: dec(fee),
    });
    a.fills.length = Math.min(100, a.fills.length);
    const r: RecordOrder = {
      clientOrderId: o.clientOrderId,
      at,
      action: 'BUY',
      amount: o.amount,
      status: 'filled',
      limit: 0,
      code: '',
      request: null,
      fingerprint: JSON.stringify(o),
    };
    a.orders.unshift(r);
    a.rates.push(at);
    return result(r);
  }
  submit(id: string, body: unknown, t: Tick, at: number) {
    const a = this.account(id),
      o = Order.parse(body),
      old = this.prior(a, o.clientOrderId, o, at);
    if (old) return old;
    ensure(fresh(t, at), 'PAUSED_PRICE');
    ensure(!a.pending && !a.auto, 'ORDER_PENDING');
    ensure(o.action !== 'FLAT' || (!o.limit && !o.stop && !o.take), 'BAD_CLOSE');
    const noop = o.action === (a.position?.side || 'FLAT');
    if (!noop && o.action !== 'FLAT') this.preview(a, o, t, true);
    const r: RecordOrder = {
      clientOrderId: o.clientOrderId,
      action: o.action,
      at,
      limit: o.limit || 0,
      amount: o.amount || 0,
      status: noop ? 'noop' : 'open',
      code: '',
      request: o,
      fingerprint: JSON.stringify(o),
    };
    if (!noop) a.pending = o.clientOrderId;
    a.orders.unshift(r);
    a.rates.push(at);
    this.dirty = true;
    return result(r);
  }
  cancel(id: string, key: string) {
    const a = this.account(id),
      r = a.orders.find((o) => o.clientOrderId === key);
    ensure(r, 'ORDER_MISSING');
    if (r.status === 'cancelled') return result(r);
    ensure(r.status === 'open', 'NOT_OPEN');
    r.status = 'cancelled';
    a.pending = '';
    this.dirty = true;
    return result(r);
  }
  preview(a: Account, o: RequestOrder, t: Tick, submitting: boolean) {
    ensure(o.action !== 'FLAT', 'BAD_SIDE');
    const p = a.position,
      e = p && exposure(p, t.mid, a.cash),
      closing = e ? ceil(e.size * cfg.trade, U) : 0n;
    const free = balance(a, t) - closing;
    ensure(
      !a.dailyBlocked && (!a.settings.dailyLimit || a.stats.daily.base - free < micro(a.settings.dailyLimit)),
      'DAILY_LOSS_LIMIT',
    );
    const price = o.limit && submitting ? micro(o.limit) : t.mid;
    const q = quote(
      o.amount ? micro(o.amount) : free,
      o.leverage,
      price,
      o.action,
      o.mode,
      free,
      caps(this.s.house).player,
    );
    allowOpen(this.limits(t, a.id), o.action, q.size);
    ensure(!o.stop || sign(o.action) * (price - micro(o.stop)) > 0n, 'INVALID_STOP');
    ensure(!o.take || sign(o.action) * (micro(o.take) - price) > 0n, 'INVALID_TAKE');
    return q;
  }
  fill(a: Account, t: Tick, o: RequestOrder | null, event = '') {
    const p = a.position,
      e = p && exposure(p, t.mid, a.cash),
      at = t.at;
    // Both legs are validated before mutation. FLAT never goes through opening limits.
    const q = o && o.action !== 'FLAT' ? this.preview(a, o, t, false) : null;
    const liquid = event === 'Liquidation',
      before = a.cash,
      margin = p?.margin || 0n,
      lines: Line[] = [];
    let tradeFees = 0n;
    const record = (name: string, size: bigint, fee: bigint) => {
      if (!liquid) tradeFees += fee;
      const lol = liquid ? 0n : this.reward(a, fee, at);
      a.fills.unshift({
        id: randomUUID(),
        event: name,
        at,
        amount: dec(size),
        price: dec(t.mid),
        fee: dec(fee),
        lol: dec(lol),
      });
      a.fills.length = Math.min(a.fills.length, 100);
    };
    if (p && e) {
      const fee = min(max(0n, e.equity), ceil(e.size * (liquid ? cfg.liquidation : cfg.trade), U));
      const loss = waterfall(
        max(0n, -e.pnl),
        p.margin + (p.mode === 'cross' ? a.cash : 0n),
        this.s.insurance,
        max(0n, this.s.house - this.s.insurance),
      );
      a.cash += p.margin + e.pnl + loss.fund + loss.house + loss.manual - fee;
      lines.push(
        ['house:pnl', -e.pnl],
        ['house:insurance', -loss.fund],
        ['house:reserve', -loss.house],
        ['house:manual', -loss.manual],
      );
      this.s.house -= loss.fund + loss.house;
      this.s.insurance -= loss.fund;
      if (loss.manual) this.s.manual = true;
      if (liquid) {
        this.s.insurance += fee;
        this.s.house += fee;
        lines.push(['house:insurance', fee]);
      }
      record(event || 'Close', e.size, fee);
      if (!liquid && at - p.opened >= 30000) for (const k of periods) a.stats[k].trades++;
      a.position = null;
    }
    if (q && o && o.action !== 'FLAT') {
      a.cash -= q.margin + q.fee;
      a.position = {
        side: o.action,
        leverage: o.leverage,
        mode: o.mode,
        margin: q.margin,
        entry: t.mid,
        sats: q.sats,
        opened: at,
        lastHour: Math.floor(at / HOUR),
        stop: micro(o.stop || 0),
        take: micro(o.take || 0),
      };
      record(o.action === 'UP' ? 'Long' : 'Short', q.size, q.fee);
    }
    for (const k of periods) a.stats[k].fees += tradeFees;
    const buyback = (tradeFees * 8n) / 10n,
      insurance = tradeFees / 10n;
    this.s.insurance += insurance;
    this.s.house += insurance;
    lines.push(
      [a.id + ':cash', a.cash - before],
      [a.id + ':margin', (a.position?.margin || 0n) - margin],
      ['paper:buyback', buyback],
      ['house:insurance', insurance],
      ['paper:ops', tradeFees - buyback - insurance],
    );
    this.log(at, event || (p && q ? 'flip' : q ? 'open' : 'close'), lines);
  }
  charge(a: Account, t: Tick) {
    const p = a.position;
    if (!p) return;
    const f = hourly(p, t.at, t.mid, t.rate);
    if (!f) return;
    const m = min(p.margin, f.charge),
      c = p.mode === 'cross' ? min(a.cash, f.charge - m) : 0n;
    p.margin -= m;
    a.cash -= c;
    p.lastHour = f.hour;
    a.funding.unshift({
      hour: f.hour,
      rate: Number(f.rate),
      amount: dec(m + c),
    });
    a.funding.length = Math.min(168, a.funding.length);
    this.log(t.at, 'hourly', [
      [a.id + ':margin', -m],
      [a.id + ':cash', -c],
      ['house:hold', m + c],
    ]);
  }
  step(t: Tick, now = t.at) {
    if (!fresh(t, now) || t.at <= this.s.lastAt) return false;
    this.s.lastAt = t.at;
    this.roll(t);
    for (const a of Object.values(this.s.users)) {
      this.charge(a, t);
      const p = a.position,
        r = a.pending && a.orders.find((o) => o.clientOrderId === a.pending);
      if (p) {
        const d = sign(p.side),
          event = exposure(p, t.mid, a.cash).liquidate
            ? 'Liquidation'
            : p.stop && d * (t.mid - p.stop) <= 0n
              ? 'Stop loss'
              : p.take && d * (t.mid - p.take) >= 0n
                ? 'Target exit'
                : '';
        if (event && (!a.auto || (event === 'Liquidation' && a.auto.event !== event))) {
          a.auto = { at: t.at, event };
          this.dirty = true;
          if (r) this.cancel(a.id, r.clientOrderId);
        }
      }
      if (a.auto) {
        if (t.at >= a.auto.at + cfg.delay) {
          this.fill(a, t, null, a.auto.event);
          a.auto = null;
        }
      } else if (r && r.request && r.status === 'open' && t.at >= r.at + cfg.delay) {
        if (!r.limit || (r.action === 'UP' ? t.mid <= micro(r.limit) : t.mid >= micro(r.limit))) {
          try {
            this.fill(a, t, r.request);
            r.status = 'filled';
          } catch (err) {
            const code = (err as Error).message;
            if (
              ![
                'CAP_OI',
                'CAP_NET',
                'INSUFFICIENT_CASH',
                'DAILY_LOSS_LIMIT',
                'PAUSED_HEDGE',
                'PAUSED_MANUAL',
                'INVALID_STOP',
                'INVALID_TAKE',
                'BAD_MARGIN',
                'ORDER_TOO_SMALL',
              ].includes(code)
            )
              throw err;
            r.status = 'rejected';
            r.code = code;
          }
          a.pending = '';
          this.dirty = true;
        }
      }
      const eq = balance(a, t);
      for (const k of periods) if (t.at >= a.stats[k].last) observe(a.stats[k], t.at, eq);
      if (
        !a.dailyBlocked &&
        a.settings.dailyLimit &&
        a.stats.daily.base - eq >= micro(a.settings.dailyLimit)
      ) {
        a.dailyBlocked = true;
        this.dirty = true;
      }
    }
    return true;
  }
  rows(k: Period, t: Tick) {
    return [
      ...samples(t.at, k, t.mid),
      ...Object.values(this.s.users).map((a) => ({
        ...entrant(a.id, a.stats[k], balance(a, t), t.at),
        name: a.alias,
        position: null,
      })),
    ].sort(byScore);
  }
  roll(t: Tick) {
    for (const k of periods) {
      const period = this.s.periods[k],
        next = startOf(t.at, k);
      if (next <= period.start) continue;
      const { winners, carry } = settlement(this.rows(k, t), period.budget, (usd) => usd * 100n);
      for (const w of winners) {
        const a = this.s.users[w.id];
        if (a) {
          a.prizes += w.prize;
          a.lol += w.prize;
          a.awards.unshift({ period: k, at: t.at, prize: dec(w.prize) });
        }
        this.log(
          t.at,
          'award ' + k,
          [
            [w.id, w.prize],
            ['paper:prizes', -w.prize],
          ],
          'LOL',
        );
      }
      for (const a of Object.values(this.s.users)) {
        a.stats[k] = stats(t.at, balance(a, t), k);
        if (k === 'daily') a.dailyBlocked = false;
      }
      this.s.periods[k] = { start: next, budget: budgets[k] + carry };
      this.s.ranking[k] = { current: [], previous: [], bucket: 0 };
      this.dirty = true;
    }
  }
  frame(id: string, t: Tick, now: number, forced = '') {
    const a = this.account(id),
      p = a.position,
      l = this.limits(t),
      cap = caps(l.house),
      e = p && exposure(p, t.mid, a.cash);
    const boards = periodMap((k) => {
      const { start, budget } = this.s.periods[k],
        rows = this.rows(k, t),
        rank = this.s.ranking[k],
        bucket = Math.floor(t.at / 10000);
      if (bucket !== rank.bucket) {
        rank.previous = rank.current;
        rank.bucket = bucket;
      }
      rank.current = rows.map((row) => row.id);
      const list = rows
        .map((r, i) => {
          const prev = rank.previous.indexOf(r.id);
          return {
            name: r.id === id ? 'You' : r.name,
            rank: i + 1,
            delta: prev < 0 ? 0 : prev - i,
            mine: r.id === id,
            trades: r.trades,
            eligible: qualify(r),
            position: r.position,
          };
        })
        .filter((r) => r.rank <= 20 || r.mine);
      return {
        start,
        pool: dec(budget),
        tiers: [0, 1, 2, 3].map((i) => dec(tier(i, budget))),
        rows: list,
      };
    });
    const vol = policy(this.volReport, now);
    return {
      vol: {
        source: vol.source,
        sizeUsd: dec(vol.size),
        observedAtMs: vol.observedAtMs,
      },
      type: 'snapshot' as const,
      version: 1 as const,
      seq: now,
      market: {
        ...t,
        mid: dec(t.mid),
        mark: dec(t.mark),
        rate: Number(t.rate),
      },
      status: {
        oi: dec(l.oi),
        net: dec(l.net),
        cap: dec(cap.oi),
        max: dec(cap.player),
        paused:
          forced ||
          (!fresh(t, now) ? 'PAUSED_PRICE' : l.manual ? 'PAUSED_MANUAL' : l.hedge ? 'PAUSED_HEDGE' : ''),
        nextHour: (Math.floor(now / HOUR) + 1) * HOUR,
      },
      account: {
        alias: a.alias,
        balance: dec(balance(a, t)),
        cash: dec(a.cash),
        fees: dec(a.fees),
        lol: dec(a.lol),
        bonus: dec(a.bonus),
        prizes: dec(a.prizes),
        code: a.code,
        settings: a.settings,
        position:
          p && e
            ? {
                side: p.side,
                mode: p.mode,
                leverage: p.leverage,
                margin: dec(p.margin),
                entry: dec(p.entry),
                opened: p.opened,
                sats: Number(p.sats),
                stop: dec(p.stop),
                take: dec(p.take),
                size: dec(e.size),
                pnl: dec(e.pnl),
                liq: dec(e.liq),
                risk: e.risk,
                maintenance: dec(e.maintenance),
                equity: dec(e.equity),
                hold: dec(funding(e.size, p.side, t.rate)),
              }
            : null,
        orders: a.orders.slice(0, 25).map(result),
        funding: a.funding,
        shares: Object.fromEntries(Object.entries(a.shares).map(([k, v]) => [k, dec(v)])),
        holdings: Object.fromEntries(Object.entries(a.holdings).map(([k, v]) => [k, dec(v)])),
        fills: a.fills.slice(0, 25),
        awards: a.awards.slice(0, 10),
      },
      boards,
    };
  }
}
