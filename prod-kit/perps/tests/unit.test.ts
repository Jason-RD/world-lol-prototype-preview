import test from 'node:test';
import assert from 'node:assert/strict';
import {
  U,
  SAT,
  HOUR,
  DAY,
  cfg,
  liquidation,
  quote,
  exposure,
  ceil,
  caps,
  fresh,
  funding,
  allowOpen,
  hedgePlan,
  waterfall,
  sizeOrder,
  suggestion,
  tokenCap,
  liveSuggestion,
} from '../backend/risk.ts';
import {
  newPool,
  issue,
  ERA,
  settlement,
  adjustedScore,
  startOf,
  periods,
  qualify,
} from '../backend/rewards.ts';
import { demo, feed } from '../backend/market.ts';
import { journal, replay, encode, decode } from '../backend/ledger.ts';
import { Engine, initial, dec, micro } from '../backend/engine.ts';
import { Frame, Order } from '../contracts/schema.ts';
import { sma, ema, rsi, bands, macd } from '../frontend/chart.js';
import vaults from '../public/ensemble.json' with { type: 'json' };
const at = Date.UTC(2026, 11, 22, 11, 15);
const tick = (ms = 0, price = 100000) => ({ ...demo(at + ms), mid: micro(price), mark: micro(price) });
function setup() {
  const engine = new Engine(initial(at));
  engine.create('one', at);
  return { engine, a: engine.account('one') };
}
const body = { book: 'paper', action: 'UP', clientOrderId: 'trade_0001', amount: 100, leverage: 5 };
function active(extra = {}) {
  const { engine, a } = setup();
  engine.submit('one', { ...body, ...extra }, tick(), at);
  engine.step(tick(300));
  assert(a.position);
  return { engine, a };
}
const dollars = (n: bigint) => dec(n).toFixed(2);
for (const [l, s, f, m] of [
  [5, '4975.12', '4.98', '995.02'],
  [20, '19607.84', '19.61', '980.39'],
] as const) {
  test('Original spec golden vector at ' + l + 'x with 10 bps fixture', () => {
    const q = sizeOrder(1000n * U, l, 99999n * U, 1000n);
    assert.deepEqual([dollars(q.size), dollars(q.fee), dollars(q.margin)], [s, f, m]);
  });
}
for (const [side, leverage, dist] of [
  ['UP', 20, '2.56'],
  ['DOWN', 20, '2.44'],
  ['UP', 5, '17.95'],
] as const) {
  test('Liquidation distance ' + side + ' ' + leverage + 'x', () => {
    const px = liquidation(side, 100n * U, SAT, (100n * U) / BigInt(leverage));
    assert.equal(Math.abs(dec(px) - 100).toFixed(2), dist);
  });
}
test('Fee policy in ppm and integer rounding', () => {
  const q = quote(100n * U, 5, 100000n * U, 'UP', 'isolated', cfg.initial);
  assert.equal(q.fee, ceil(q.size * 25n, 10000n));
  assert.equal(q.margin + q.fee, 100n * U);
  assert.equal(cfg.meme, 10000n);
});
test('Cross uses free cash for loss absorption', () => {
  const { a } = active({ mode: 'cross' });
  assert.equal(exposure(a.position!, tick().mid, a.cash).liq, 0n);
});
test('Capped exposure reports effective leverage', () => {
  const q = quote(cfg.initial, 20, tick().mid, 'UP', 'isolated', cfg.initial);
  assert.equal(q.size, 3750n * U);
  assert(q.capped && q.effective < 1);
});
for (const [side, rate, want] of [
  ['UP', 0n, 400000n],
  ['DOWN', 125n, 400000n],
  ['UP', 125n, 2500000n],
  ['DOWN', -125n, 2500000n],
] as const) {
  test('Hourly floor and payer ' + side + ' ' + rate, () =>
    assert.equal(funding(20000n * U, side, rate), want),
  );
}
test('No charge within hour, exactly one at UTC rollover', () => {
  const { a, engine } = active();
  engine.step(tick(10000));
  assert.equal(a.funding.length, 0);
  engine.step(tick(HOUR));
  engine.step(tick(HOUR + 1000));
  assert.equal(a.funding.length, 1);
  assert(a.funding[0].amount > 0);
});
test('Feed gap pauses at 3 seconds and rejects divergence', () => {
  assert(fresh(tick(), at + 2999));
  assert(!fresh(tick(), at + 3000));
  assert(!fresh({ ...tick(), mark: 99400n * U }, at));
  assert(!fresh(tick(), at - 1));
});
test('Public feed needs both channels, correct time and unique observations', () => {
  const read = feed(),
    book = JSON.stringify({
      channel: 'l2Book',
      data: { coin: 'BTC', time: at, levels: [[{ px: '100', sz: '1' }], [{ px: '102', sz: '2' }]] },
    });
  assert.equal(read(book, at), null);
  read(
    JSON.stringify({
      channel: 'activeAssetCtx',
      data: { coin: 'BTC', ctx: { markPx: '101', funding: '0.000125' } },
    }),
    at,
  );
  read(JSON.stringify({ channel: 'trades', data: [{ coin: 'BTC', tid: 5, time: at, sz: '2' }] }), at);
  const t = read(book, at);
  assert.equal(t?.mid, 101n * U);
  assert.equal(t?.volume, 2);
  assert.equal(t?.rate, 125n);
  assert.equal(read(book, at), null);
});
test('Net limit distinguishes reducing side', () => {
  const l = { oi: 50000n * U, net: caps().net, house: cfg.house, manual: false, hedge: false };
  assert.throws(() => allowOpen(l, 'UP', 100n * U), /CAP_NET/);
  allowOpen(l, 'DOWN', 100n * U);
  assert.throws(() => allowOpen({ ...l, oi: caps().oi }, 'DOWN', 1n), /CAP_OI/);
});
test('Hedge threshold, lag, rejection and leverage', () => {
  assert.equal(hedgePlan(25n * U, 0n, 100n * U, 0).ioc, 0n);
  assert.equal(hedgePlan(-200n * U, 0n, 100n * U, 5000).ioc, -200n * U);
  assert(hedgePlan(126n * U, 0n, 100n * U, 5000).pause);
  assert(!hedgePlan(126n * U, 0n, 100n * U, 4999).pause);
  assert(hedgePlan(0n, 0n, 100n * U, 0, true).pause);
  assert(hedgePlan(0n, 400n * U, 100n * U, 0).pause);
});
test('Hedge pause still permits reducing risk', () => {
  const l = { oi: 2000n * U, net: 1000n * U, house: cfg.house, manual: false, hedge: true };
  assert.throws(() => allowOpen(l, 'UP', 10n * U), /PAUSED_HEDGE/);
  allowOpen(l, 'DOWN', 10n * U);
});
test('Loss waterfall conserves each layer', () => {
  for (const n of [25n, 150n, 250n, 1000n]) {
    const w = waterfall(n, 100n, 100n, 100n);
    assert.equal(w.player + w.fund + w.house + w.manual, n);
    assert.equal(w.manual, n > 300n ? n - 300n : 0n);
  }
});
test('BTC threshold, round-down, and outstanding VOL', () => {
  const v = micro(76437.24);
  assert.equal(suggestion(120n * U - 1n, v), 0n);
  assert.equal(suggestion(120n * U, v), 10n * U);
  assert.equal(suggestion(500000n * U, v), 7640n * U);
  assert.equal(suggestion(500000n * U, v, 200n * U), 7440n * U);
  assert.equal(suggestion(500000n * U, v, 7640n * U), 0n);
});
test('Live suggestion rejects missing, stale and future inputs', () => {
  for (const s of [null, { size: U, asOf: at + 1 }, { size: 100000n * U, asOf: at - 60001 }])
    assert.equal(liveSuggestion(120n * U, s, at), 0n);
  assert.equal(liveSuggestion(100000n * U, { size: 5000n * U, asOf: at }, at), 500n * U);
});
for (const [k, size] of Object.entries({
  VOL: 76437.24,
  iVOL: 28878.9,
  BULL: 38777.2,
  iBULL: 53094.56,
  BEAR: 22129.59,
  iBEAR: 25108.69,
})) {
  test(k + ' size, limit and ordered observations', () => {
    const v = vaults[k as keyof typeof vaults];
    assert.equal(v.vaultSizeUsd, size);
    assert(tokenCap(micro(size)) * 10n <= micro(size));
    assert(
      v.history.length > 1800 && v.history.every(([t, x], i) => x > 0 && (!i || t > v.history[i - 1][0])),
    );
  });
}
test('Six-place rebate, additional referral and 80% reserve', () => {
  assert.deepEqual(issue(newPool(), 123456n, true), { buyer: 12345600n, bonus: 1234560n, buyback: 98764n });
});
test('Rebate rolls across an era within a fill', () => {
  const pool = { era: 1, room: 110n };
  const r = issue(pool, 3n, true);
  assert.equal(pool.era, 2);
  assert.equal(pool.room, ERA - 110n);
  assert.equal(r.buyer, 200n);
  assert.equal(r.bonus, 20n);
});
test('Referral binds once and gets a separate LOL ledger posting', () => {
  const { engine, a } = setup();
  engine.create('b', at, a.code);
  engine.create('b', at, '');
  engine.submit('b', body, tick(), at);
  engine.step(tick(301));
  assert.equal(a.bonus, engine.account('b').lol / 10n);
  assert(a.bonus > 0n);
  assert.equal(replay(engine.entries).get('LOL:one'), a.bonus);
});
test('Time-weighted segments ignore external flows', () => {
  assert.equal(
    adjustedScore([
      { before: 100n, after: 120n },
      { before: 300n, after: 250n },
    ]),
    1000000000000n,
  );
});
test('Daily, Monday and four-week resets are aligned', () => {
  assert.equal(new Date(startOf(at, 'weekly')).getUTCDay(), 1);
  for (const k of periods) assert.equal(new Date(startOf(at, k)).getUTCHours(), 0);
});
test('Eligibility, deterministic ranking, fee cap and rollover', () => {
  const rows = Array.from({ length: 12 }, (_, i) => ({
    id: String(i),
    trades: i ? 20 : 19,
    fees: i === 1 ? U : 5000n * U,
    average: 100n * U,
    score: BigInt(20 - i),
  }));
  assert(!qualify(rows[0]));
  assert(!qualify({ ...rows[1], average: 99n * U }));
  const result = settlement(rows, 1000n * U, (x) => x * 100n);
  assert.equal(result.winners.length, 10);
  assert.equal(result.winners[0].prize, 25n * U);
  assert.equal(result.winners[1].prize, 200n * U);
  assert.equal(result.carry + result.winners.reduce((s, r) => s + r.prize, 0n), 1000n * U);
});
test('Period rollover does not issue any prize', () => {
  const { engine, a } = setup();
  const s = a.stats.daily;
  s.trades = 25;
  s.fees = 500n * U;
  s.base = 5000n * U;
  engine.step(tick(DAY));
  engine.step(tick(DAY + 1000));
  assert.equal(a.awards.length, 0);
  assert.equal(a.prizes,0n);
});
test('10,000 double-entry postings replay exactly', () => {
  const rows = Array.from({ length: 10000 }, (_, i) => {
    const x = BigInt((i * 7919 + 17) % 100003);
    return journal(String(i), at, 'test', 'USD', [
      ['a', x],
      ['b', -x],
    ]);
  });
  const b = replay(rows);
  assert.equal(b.get('USD:a'), -b.get('USD:b')!);
  assert(b.get('USD:a')! > 0);
  assert.throws(
    () =>
      journal('x', at, 'test', 'LOL', [
        ['a', 1n],
        ['b', 0n],
      ]),
    /UNBALANCED/,
  );
  assert.throws(() => replay([rows[0], rows[0]]), /DUPLICATE/);
});
test('First valid tick at 300ms and same-side no-op', () => {
  const { engine, a } = setup();
  engine.submit('one', body, tick(), at);
  engine.step(tick(299));
  assert.equal(a.position, null);
  engine.step(tick(300, 100010));
  assert.equal(a.fills[0].price, 100010);
  const x = engine.submit('one', { ...body, clientOrderId: 'trade_0002' }, tick(1001), at + 1001);
  assert.equal(x.status, 'noop');
  assert.equal(a.fills.length, 1);
});
test('Flip is atomic, charged twice, all USD lines replay', () => {
  const { engine, a } = active();
  engine.submit('one', { ...body, action: 'DOWN', clientOrderId: 'trade_0002' }, tick(1000), at + 1000);
  engine.step(tick(1500, 100001));
  assert.equal(a.position?.side, 'DOWN');
  assert.equal(a.fills.length, 3);
  assert.equal(engine.entries.filter((j) => j.kind === 'flip').length, 1);
  const balances = replay(engine.entries);
  assert.equal(balances.get('USD:one:cash'), a.cash);
  assert.equal(balances.get('USD:one:margin'), a.position?.margin);
});
test('Rejected flip preserves earlier position', () => {
  const { engine, a } = active();
  engine.submit('one', { ...body, action: 'DOWN', clientOrderId: 'trade_0002' }, tick(1000), at + 1000);
  engine.s.manual = true;
  engine.step(tick(1450));
  assert.equal(a.position?.side, 'UP');
  assert.equal(a.orders[0].status, 'rejected');
});
test('Manual pause allows FLAT', () => {
  const { engine, a } = active();
  engine.s.manual = true;
  engine.submit('one', { ...body, action: 'FLAT', clientOrderId: 'trade_0002' }, tick(1000), at + 1000);
  engine.step(tick(1300));
  assert(!a.position);
});
test('Stop loss closes after delay with a normal fee', () => {
  const { engine, a } = active({ stop: 99000 });
  engine.step(tick(500, 98990));
  assert(a.position);
  engine.step(tick(800, 98985));
  assert(!a.position);
  assert.equal(a.fills[0].event, 'Stop loss');
  assert(a.fills[0].lol > 0);
});
test('Liquidation gap never touches isolated free funds', () => {
  const { engine, a } = active({ leverage: 20 });
  const cash = a.cash;
  engine.step(tick(500, 90000));
  engine.step(tick(801, 90000));
  assert(!a.position);
  assert.equal(a.cash, cash);
  assert.equal(a.fills[0].lol, 0);
  assert.equal(a.fills[0].event, 'Liquidation');
  assert.equal(replay(engine.entries).get('USD:one:cash'), a.cash);
});
test('Liquidation takes one percent with remaining equity credited', () => {
  const { engine, a } = active({ leverage: 20 });
  const cash = a.cash;
  engine.step(tick(500, 97420));
  engine.step(tick(801, 97420));
  assert(a.cash > cash);
  assert(Math.abs(a.fills[0].fee - a.fills[0].amount * 0.01) < 0.000001);
});
test('Daily limit blocks opens until UTC reset', () => {
  const { engine, a } = active();
  a.settings.dailyLimit = 1;
  engine.step(tick(700, 99000));
  assert.throws(
    () =>
      engine.submit('one', { ...body, action: 'DOWN', clientOrderId: 'trade_0003' }, tick(1200), at + 1200),
    /DAILY_LOSS/,
  );
  engine.step(tick(DAY));
  assert(!a.dailyBlocked);
});
test('Snapshot round trip preserves integers and types', () => {
  const { engine } = active();
  const next = new Engine(decode(encode(engine.s)));
  assert.deepEqual(next.s, engine.s);
  Frame.parse(next.frame('one', tick(800), at + 800));
});
test('Order rejects unknown fields and nonpaper books', () => {
  for (const bad of [
    { book: 'live' },
    { leverage: 25 },
    { amount: 0 },
    { amount: 10.001 },
    { id: 'unsafe' },
    { mode: 'other' },
  ])
    assert(!Order.safeParse({ ...body, ...bad }).success);
});
test('Indicator reference fixtures', () => {
  assert.deepEqual(sma([2, 4, 6], 2), [null, 3, 5]);
  assert.deepEqual(ema([2, 4, 6], 3), [2, 3, 4.5]);
  assert.deepEqual(bands([1, 3], 2), [
    [null, 0],
    [null, 4],
  ]);
  assert.equal(rsi([1, 2, 3, 2], 3)[3]?.toFixed(1), '66.7');
  assert.deepEqual(macd([1, 1, 1]), [
    [0, 0, 0],
    [0, 0, 0],
  ]);
});

test('Normalized live VOL size overrides the snapshot and expires on the server', () => {
  const { engine } = setup();
  const o = { clientOrderId: 'token_live_demo', book: 'paper', symbol: 'VOL', amount: 510 };
  engine.volReport = { symbol: 'VOL', sizeUsd: 5099, observedAtMs: at };
  assert.throws(() => engine.buy('one', o, at), /VAULT_CAP/);
  assert.throws(() => engine.buy('one', { ...o, amount: 500 }, at + 60001), /VAULT_UNAVAILABLE/);
  assert.equal(engine.buy('one', { ...o, amount: 500 }, at + 2).status, 'filled');
});
test('Missing VOL feed suppresses suggestions and blocks purchase in strict mode', () => {
  const { engine } = setup();
  engine.volReport = null;
  assert.equal(engine.frame('one', tick(), at).vol.sizeUsd, 0);
  assert.throws(
    () => engine.buy('one', { clientOrderId: 'token_123', book: 'paper', symbol: 'VOL', amount: 10 }, at),
    /VAULT_UNAVAILABLE/,
  );
});
test('A resting sell fills only at the first eligible midpoint', () => {
  const { engine, a } = setup();
  engine.submit('one', { ...body, action: 'DOWN', limit: 101000 }, tick(), at);
  engine.step(tick(500, 100999));
  assert.equal(a.orders[0].status, 'open');
  engine.step(tick(800, 101001));
  assert.equal(a.orders[0].status, 'filled');
  assert.equal(a.position?.entry, 101001n * U);
});
test('Rank delta measures movement against the prior interval', () => {
  const { engine } = setup();
  engine.frame('one', tick(), at);
  engine.account('one').stats.weekly.trades=100;
  const f = engine.frame('one', tick(18000), at + 18000);
  assert(f.boards.weekly.rows.some((r) => r.delta !== 0));
});
test('Paused feed suspends already accepted orders until recovery', () => {
  const { engine, a } = setup();
  engine.submit('one', body, tick(), at);
  assert(!engine.step({ ...tick(500), mark: 102000n * U }));
  assert.equal(a.pending, body.clientOrderId);
  engine.step(tick(900));
  assert(a.position);
});

test('VOL keeps the absolute ceiling even if the vault grows', () => {
  const {engine}=setup();
  engine.volReport={symbol:'VOL',sizeUsd:999999,observedAtMs:at};
  const o={book:'paper',clientOrderId:'cap_after_growth',symbol:'VOL',amount:7640.01};
  assert.equal(liveSuggestion(micro(2000000),{size:micro(999999),asOf:at},at),micro(7640));
  assert.throws(()=>engine.buy('one',o,at),/VAULT_CAP/);
});
test('Small prior purchases cannot unlock rounding slack',()=>{
  const {engine}=setup();
  const o={book:'paper',clientOrderId:'cap_small_fill',symbol:'VOL',amount:10.01};
  assert.throws(()=>engine.buy('one',{...o,amount:1.01},at),/MIN_TOKEN/);
  engine.buy('one',o,at);
  const next={...o,clientOrderId:'cap_next_fill',amount:7630};
  assert.throws(()=>engine.buy('one',next,at+1001),/VAULT_CAP/);
  engine.buy('one',{...next,amount:7629.99},at+1001);
  assert.equal(engine.account('one').holdings.VOL,micro(7640));
});
test('A residual below the storefront minimum is not suggested',()=>{
  assert.equal(suggestion(micro(1500000),micro(76437.24),micro(7630.01)),0n);
  assert.equal(suggestion(micro(1500000),micro(76437.24),micro(7630)),micro(10));
});

// A client-side maximum alone is insufficient. Reject one cent too much,
// accept the exact boundary and prevent a second order using the same room.
for (const [symbol,limit] of Object.entries({VOL:7640,iVOL:2880,BULL:3870,iBULL:5300,BEAR:2210,iBEAR:2510})) {
  test(symbol+' execution enforces the boundary across purchases',()=>{
    const {engine,a}=setup();
    const order={book:'paper',symbol,clientOrderId:'boundary_first',amount:limit};
    assert.throws(()=>engine.buy('one',{...order,amount:limit+0.01},at),/VAULT_CAP/);
    assert.equal(a.cash,10000n*U);
    engine.buy('one',order,at);
    assert.equal(a.holdings[symbol as keyof typeof vaults],micro(limit));
    assert.throws(()=>engine.buy('one',{...order,clientOrderId:'boundary_next',amount:10},at+1001),/VAULT_CAP/);
  })
}
