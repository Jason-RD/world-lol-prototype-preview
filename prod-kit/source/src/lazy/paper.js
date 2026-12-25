// The play-money account of /perps/: its clock, its fills, its fees, and the two sheets that every perps page can open. Nothing here can reach a real exchange.
// The prices are recorded: five-minute candles of December 23 from another exchange's public files. The clock starts at 9:20 AM MT, the moment of the snapshot, and runs one minute a second.
import { S, ACT, ISL, OVER, byId, price, pct, usd, cents, lolText, clock, when, t, w, at, ico, go, esc, each, cls, href, seg, btn, link, sheet, open, close, draw, save, inPage, need, lolPic, demo, lolOf, int, share, chainPic, soon, pic, part } from '../core/api.js';
import { PW, market, levOf, hourly, open as tradable, tick, secOf } from '../shared/perp.js';
export { market, levOf, tick };
/** Hyperliquid's own fee at the first tier (its docs, "Fees"). world.lol's own fee is not set: until it is, everything here counts with the most that Hyperliquid lets a builder take on perps */
export const HL = { taker: .00045, maker: .00015 }, OURS = { set: null, cap: .001 }, ourRate = () => OURS.set ?? OURS.cap;
export const T0 = Date.parse('2026-12-23T16:20:00Z'), T1 = Date.parse('2026-12-24T00:00:00Z'), START = 1e4, LEAST = 10, LEVS = [1, 2, 5, 10, 20];
const M5 = 3e5, STEP = 15e3;
// ---- the recorded candles
const A64 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_', V = Object.fromEntries([...A64].map((c, i) => [c, i])), TAPE = new Map(), LEN = { m5: M5, h1: 36e5, h4: 144e5, d1: 864e5 };
/** { m5, h1, h4, d1: [{ t, o, h, l, c, v }], depth, fund }, or null while the file is on its way */
export function tape(m) {
  if (TAPE.has(m)) return TAPE.get(m); const r = PW['p-' + m], x = market(m); if (!r) { if (x && tradable(x) && inPage) need('data/p/' + m).then(() => draw(true), () => {}); return null; }
  const q = (s, i) => V[s[i]] * 64 + V[s[i + 1]], un = ([lo, hi, t0, s, vm], step) => Array.from({ length: s.length / 10 }, (_, i) => { const g = (j) => lo + q(s, i * 10 + j) / 4095 * (hi - lo); return { t: t0 * 1000 + i * step, o: g(0), h: g(2), l: g(4), c: g(6), v: (q(s, i * 10 + 8) / 4095) ** 2 * vm }; });
  const o = { depth: r.depth, fund: r.fund }; for (const k in LEN) o[k] = un(r[k], LEN[k]); TAPE.set(m, o); return o;
}
/** inside a five-minute candle the price walks from its open over both ends to its close */
const inside = (b, f) => { const up = b.c >= b.o, P = [b.o, up ? b.l : b.h, up ? b.h : b.l, b.c], X = [0, .28, .72, 1]; for (let i = 1; i < 4; i++) if (f <= X[i]) return P[i - 1] + (P[i] - P[i - 1]) * (f - X[i - 1]) / (X[i] - X[i - 1]); return b.c; };
export function priceAt(m, T) { const z = tape(m); if (!z) return market(m)?.px ?? null; const i = Math.floor((T - z.m5[0].t) / M5); if (i < 0) return z.m5[0].o; if (i >= z.m5.length) return z.m5.at(-1).c; return inside(z.m5[i], (T - z.m5[i].t) / M5); }
/** candles of any length up to the clock. The last one is still open: it is made of the five-minute candles inside it */
const DONE = new Map();
export function bars(m, tf) {
  const z = tape(m); if (!z) return null; const T = now(), step = { 5: M5, 15: 9e5, 60: 36e5, 240: 144e5, 1440: 864e5 }[tf], s0 = Math.floor(T / step) * step, id = m + tf + s0;
  const join = (l) => (l.length ? { t: l[0].t, o: l[0].o, h: Math.max(...l.map((b) => b.h)), l: Math.min(...l.map((b) => b.l)), c: l.at(-1).c, v: l.reduce((a, b) => a + b.v, 0) } : null);
  if (!DONE.has(id)) { let l; if (tf === 15) { const by = new Map(); for (const b of z.m5) if (b.t < s0) { const k = Math.floor(b.t / step) * step; (by.get(k) || by.set(k, []).get(k)).push(b); } l = [...by.entries()].map(([k, x]) => ({ ...join(x), t: k })); } else l = z[{ 5: 'm5', 60: 'h1', 240: 'h4', 1440: 'd1' }[tf]].filter((b) => b.t < s0); DONE.set(id, l); }
  const c0 = Math.floor(T / M5) * M5, full = z.m5.filter((b) => b.t >= s0 && b.t < c0), cur = z.m5.find((b) => b.t === c0), px = priceAt(m, T); if (cur && T > c0) { const f = (T - c0) / M5, up = cur.c >= cur.o, seen = [cur.o, px, ...(f >= .28 ? [up ? cur.l : cur.h] : []), ...(f >= .72 ? [up ? cur.h : cur.l] : [])]; full.push({ t: c0, o: cur.o, h: Math.max(...seen), l: Math.min(...seen), c: px, v: cur.v * f }); }
  const last = join(full); return last ? [...DONE.get(id), { ...last, t: s0 }] : DONE.get(id);
}
// ---- the account
const fresh = () => ({ cash: START, pos: [], ord: [], log: [], at: T0, speed: 1, run: true, lev: 5, stake: 100, seq: 1, cut: 0, perm: null, live: 0, hl: 0 });
/** more: money that an order has landed in the Hyperliquid account while this file was not here */
export const acc = () => { if (!S.perp) S.perp = fresh(); const more = S.perp.more || 0; if (S.perp.seed) sow(); if (more) { S.perp = { ...(S.perp.pos ? S.perp : fresh()), hl: Math.round(((S.perp.hl || 0) + more) * 100) / 100 }; delete S.perp.more; } return S.perp; };
/** cut: the prices stopped at this moment */
export const now = () => S.perp?.at ?? T0;
export const px = (m) => priceAt(m, now());
/** the part of the position that Hyperliquid wants to see left: half of the margin at the highest leverage of the market */
export const mmOf = (m) => 1 / (2 * levOf(market(m)));
export const levsOf = (m) => { const top = levOf(market(m)), l = LEVS.filter((x) => x <= top); return l.at(-1) === top || top > 20 ? l : [...l, top]; };
/** what a stake becomes: the opening fee comes out of it, the rest is the margin */
export function sizeUp(m, side, stake, lev, p, maker) { const hl = maker ? HL.maker : HL.taker, us = ourRate(), value = stake * lev / (1 + lev * (hl + us)), feeHL = value * hl, feeUs = value * us; return { m, side, stake, lev, entry: p, value, size: value / p, margin: stake - feeHL - feeUs, feeHL, feeUs, fund: 0, win: 0, stop: 0 }; }
export const liqOf = (p) => { const room = (p.margin + Math.min(0, p.fund)) / p.size, mm = mmOf(p.m); return p.side > 0 ? Math.max(0, (p.entry - room) / (1 - mm)) : (p.entry + room) / (1 + mm); };
const rClose = () => HL.taker + ourRate(), opened = (p) => p.feeHL + p.feeUs;
/** what would be left after closing now, against the stake */
export const netOf = (p, x) => p.side * p.size * (x - p.entry) - rClose() * x * p.size - opened(p) + p.fund;
/** the price at which closing leaves a given result after all fees */
export const priceFor = (p, net) => (net + opened(p) - p.fund + p.side * p.size * p.entry) / (p.size * (p.side - rClose()));
export const evenOf = (p) => priceFor(p, 0);
export const equity = () => { const a = acc(); return a.cash + a.ord.reduce((s, o) => s + o.stake, 0) + a.pos.reduce((s, p) => s + Math.max(0, p.stake + netOf(p, px(p.m) ?? p.entry)), 0); };
export const posOf = (m) => acc().pos.find((p) => p.m === m);
let gone = 0;
const note = (l) => { acc().log.unshift({ id: 'T' + acc().seq++, ...l }); acc().log = acc().log.slice(0, 60); };
/** opens a position, adds to one of the same side, or closes the other side first */
export function enter(o, p, T, maker) {
  const a = acc(), was = posOf(o.m), n = { ...sizeUp(o.m, o.side, o.stake, o.lev, p, maker), at: T, win: o.win || 0, stop: o.stop || 0 };
  if(n.value>0)(a.fills15??=[]).push(n.value);
  if (was && was.side !== o.side) shut(was, p, 1, 'flip', T);
  if (was && was.side === o.side) { const size = was.size + n.size; Object.assign(was, { lev: +((was.lev * was.stake + n.lev * n.stake) / (was.stake + n.stake)).toFixed(1), entry: (was.entry * was.size + n.entry * n.size) / size, size, value: was.value + n.value, margin: was.margin + n.margin, stake: was.stake + n.stake, feeHL: was.feeHL + n.feeHL, feeUs: was.feeUs + n.feeUs, win: n.win || was.win, stop: n.stop || was.stop }); keepLines(was); }
  else { a.pos.unshift({ id: 'P' + a.seq++, ...n }); keepLines(a.pos[0]); }
  S.look.fill = { m: o.m, side: o.side, p, stake: o.stake, lev: o.lev, fee: n.feeHL + n.feeUs, us: n.feeUs, maker }; clearTimeout(gone); gone = soon(() => { S.look.fill = null; }, 6000);
  S.live = t(o.side > 0 ? 'live.long|Long {m} filled at {p}' : 'live.short|Short {m} filled at {p}', { m: tick(market(o.m)), p: price(p) });
}
/** Win stands on the winning side of the price, Stop between the price and the liquidation. A line that has become impossible goes away */
function keepLines(p) { const x = px(p.m) ?? p.entry, l = liqOf(p); if (p.win && p.side * (p.win - x) <= 0) p.win = 0; if (p.stop && (p.side * (p.stop - x) >= 0 || p.side * (p.stop - l) <= 0)) p.stop = 0; }
export const lineOk = (p, k, v) => { const x = px(p.m) ?? p.entry; return k === 'win' ? p.side * (v - x) > 0 : p.side * (v - x) < 0 && p.side * (v - liqOf(p)) > 0; };
/** closes a part of a position, or all of it. After a liquidation nothing of the stake comes back in this demo */
export function shut(p, x, part, why, T = now()) {
  const a = acc(), whole = part >= .999, k = whole ? 1 : part, liq = why === 'liq', net = liq ? -p.stake : Math.max(-p.stake, netOf(p, x)) * k, close = x * p.size * k, fee = { hl: p.feeHL * k + (liq ? 0 : close * HL.taker), us: p.feeUs * k + (liq ? 0 : close * ourRate()) };
  if(!liq&&close>0){
   (a.fills15??=[]).push(close);
   S.look.fill={m:p.m,side:p.side,p:x,stake:p.stake*k,lev:p.lev,fee:close*HL.taker+fee.us-p.feeUs*k,us:Math.max(0,fee.us-p.feeUs*k),closed:true};
   clearTimeout(gone);gone=soon(()=>{S.look.fill=null},6000)
  }
  a.cash += liq ? 0 : p.stake * k + net;
  note({ m: p.m, side: p.side, lev: p.lev, stake: p.stake * k, entry: p.entry, exit: x, size: p.size * k, net, hl: fee.hl, us: fee.us, fund: p.fund * k, why, open: p.at, at: T, part: k });
  if (whole) a.pos = a.pos.filter((q) => q !== p); else for (const f of ['stake', 'margin', 'size', 'value', 'feeHL', 'feeUs', 'fund']) p[f] *= 1 - k;
  S.look.done = a.log[0].id; S.live = t('live.shut|{m} closed at {p}', { m: tick(market(p.m)), p: price(x), n: signed(net) }); return net;
}
export const signed = (x) => (x >= 0 ? '+' : '\u2212') + cents(Math.round(Math.abs(x) * 100));
// ---- the clock
const HERE = ['perps', 'perp', 'ptoks', 'ptok', 'ppos', 'pfund', 'prew', 'pwhales'], ready = () => { const a = acc(); return [...a.pos, ...a.ord].every((p) => tape(p.m)); };
/** fifteen seconds of the tape at a time: funding on the hour, then the lines, then the limit orders */
function walk(from, to) {
  const a = acc(); for (let T = from; T < to; T += STEP) {
    const n = Math.min(to, T + STEP), hour = Math.floor(n / 36e5) > Math.floor(T / 36e5);
    for (const p of [...a.pos]) { const x = priceAt(p.m, n), s = p.side, l = liqOf(p); if (hour) p.fund -= s * p.size * x * hourly(market(p.m)) / 100; if (s * (x - l) <= 0) shut(p, l, 1, 'liq', n); else if (p.stop && s * (x - p.stop) <= 0) shut(p, x, 1, 'stop', n); else if (p.win && s * (x - p.win) >= 0) shut(p, p.win, 1, 'win', n); }
    for (const o of [...a.ord]) if (o.side * (priceAt(o.m, n) - o.p) <= 0) { a.ord = a.ord.filter((y) => y !== o); enter(o, o.p, n, 1); }
  }
}
let beatN = 0;
function beat() {
  if (!HERE.includes(S.route.name) || document.hidden) return; const a = acc(); if (!a.run || a.cut || !ready() || 'drag' in document.documentElement.dataset) return;
  const to = Math.min(T1, a.at + 25e1 * 60 * a.speed); walk(a.at, to); a.at = to; if (to >= T1) { a.run = false; a.end = 1; } if (++beatN % 8 === 0) save(); draw();
}
if (inPage) setInterval(beat, 250);
/** the two wallets with a past: their trades were opened at recorded prices */
function sow() {
  const k = S.perp.seed, L = k === 'holder' ? [['ZEC', 1, 500, 3, '2026-12-22T19:00:00Z'], ['ETH', -1, 300, 5, '2026-12-23T09:30:00Z']] : [['PUMP', -1, 200, 10, '2026-12-23T14:35:00Z']]; if (!L.every(([m]) => tape(m))) { delete S.perp.seed; const keep = S.perp; S.perp = { ...fresh(), wait: k }; return keep; }
  S.perp = fresh(); for (const [m, side, stake, lev, T] of L) { S.perp.cash -= stake; enter({ m, side, stake, lev }, priceAt(m, Date.parse(T)), Date.parse(T)); } S.look.fill = null; for (const p of S.perp.pos) for (let T = (Math.floor(p.at / 36e5) + 1) * 36e5; T <= T0; T += 36e5) p.fund -= p.side * p.size * priceAt(p.m, T) * hourly(market(p.m)) / 100; if (k === 'holder') { const p = S.perp.pos.find((x) => x.m === 'ZEC'); p.win = priceFor(p, p.stake * .75); p.stop = priceFor(p, -p.stake * .25); if (!lineOk(p, 'win', p.win)) p.win = 0; if (!lineOk(p, 'stop', p.stop)) p.stop = 0; note({ m: 'DOGE', side: 1, lev: 5, stake: 100, entry: priceAt('DOGE', Date.parse('2026-12-22T15:00:00Z')) || 1, exit: priceAt('DOGE', Date.parse('2026-12-22T20:00:00Z')) || 1, size: 0, net: 0, hl: 0, us: 0, fund: 0, why: 'close', open: Date.parse('2026-12-22T15:00:00Z'), at: Date.parse('2026-12-22T20:00:00Z'), part: 1 }); const l = S.perp.log[0], q = sizeUp('DOGE', 1, 100, 5, l.entry); l.size = q.size; l.hl = q.feeHL + l.exit * q.size * HL.taker; l.us = q.feeUs + l.exit * q.size * ourRate(); l.net = netOf(q, l.exit); S.perp.cash += l.net; } S.live = '';
}
/** a wallet with a past waits until its tapes are here */
export async function settle() { const k = S.perp?.seed || S.perp?.wait; if (!k) return; await Promise.all((k === 'holder' ? ['ZEC', 'ETH', 'DOGE'] : ['PUMP']).map((m) => need('data/p/' + m))); for (const m of ['ZEC', 'ETH', 'DOGE', 'PUMP']) tape(m); S.perp = { seed: k, more: (S.perp?.hl || 0) + (S.perp?.more || 0) }; acc(); save(); draw(true); }
if (inPage) settle();
Object.assign(ACT, {
  'pp.run': () => { const a = acc(); if (a.end) { ACT['pp.again'](); return; } a.run = !a.run; S.live = t(a.run ? 'live.run|The clock runs' : 'live.halt|The clock stands still'); }, 'pp.speed': (v) => { acc().speed = +v; acc().run = !acc().end; },
  'pp.again': () => { const a = acc(); for (const p of [...a.pos]) shut(p, px(p.m), 1, 'close'); a.at = T0; a.end = 0; a.run = true; a.ord = []; S.live = t('live.rewind|Back to 9:20 AM. Your trades of before are in the history'); },
  'pp.cut': () => { const a = acc(); a.cut = a.cut ? 0 : a.at; S.live = t(a.cut ? 'live.cut|The prices have stopped' : 'live.cutoff|The prices are back'); },
  'pp.reset': () => { const keep = S.perp; S.perp = { ...fresh(), perm: keep.perm, hl: keep.hl, live: keep.live }; S.look.fill = S.look.done = null; S.live = t('live.reset|A new practice account with $10,000'); }, /** the first time somebody goes live, the two permissions are explained once by themselves */
  'pp.live': (v) => { const a = acc(); a.live = +v; if (a.live && S.wallet && !a.perm && !a.asked) { a.asked = 1; open('approve', { step: 1 }); } },
  'pp.approve': () => open('approve', { step: 1 }), 'pp.step': (n) => { const a = acc(); S.over = { ...S.over, step: +n }; if (+n === 3) { a.perm = { agent: Date.now(), fee: Date.now() }; S.live = t('live.perm|1-click trading is switched on for this wallet'); } },
  'pp.sign': (n) => { S.over = { ...S.over, busy: 1 }; setTimeout(() => { if (S.over?.name !== 'approve') return; ACT['pp.step'](n); delete S.over.busy; save(); draw(); }, 700); }, 'pp.revoke': (k) => { const a = acc(); a.perm = { ...a.perm, [k]: 0 }; if (!a.perm.agent && !a.perm.fee) a.perm = null; S.live = t('live.revoked|Taken back. Nobody can use it any more'); },
});
// ---- what every page of the area shows on top: the account, and the controls of the recording
/** Practice or Live, what the account is worth, and the way to put money in */
export function bar() {
  const a = acc(), e = equity(), d = e - START, here = (n) => (S.route.name === n ? ' aria-current="page"' : ''); return `<section class="w-pacc" ${at('aria-label', 'pp.label|Your perps account')}>${seg(at('aria-label', 'pp.mode|Practice or live'), [['0', 'pp.practice|Practice'], ['1', 'pp.real|Live']], String(a.live), 'pp.live', 'w-seg--s w-pacc__m')}${a.live ? `<p class="w-pacc__n"><small>${esc(t('pp.hl|In your Hyperliquid account'))}</small><b>${cents(Math.round(a.hl * 100))}</b></p><p class="w-pacc__s">${ico('lock')}<span>${esc(t('pp.live.y|A preview. Live trading opens after the legal and security checks.'))}</span></p>` : `<p class="w-pacc__n"><small>${esc(t('pp.worth|Play money'))}</small><b data-live="eq">${cents(Math.round(e * 100))}</b></p><p class="w-pacc__n"><small>${esc(t('pp.free|Free to use'))}</small><b>${cents(Math.round(a.cash * 100))}</b></p><p class="w-pacc__n"><small>Open positions</small><b>${a.pos.length}</b></p>`}<nav class="w-pacc__l" ${at('aria-label', 'pp.nav|Your perps pages')}><a href="${href('perps/positions')}"${here('ppos')}>${ico('list')}${w('span', '', 'pp.pos|Positions')}${a.pos.length + a.ord.length ? `<em>${a.pos.length + a.ord.length}</em>` : ''}</a><a href="${href('perps/rewards')}"${here('prew')}>${lolPic(20)}${w('span', '', 'pp.rew|Rewards')}</a><button type="button" ${go('ph.settings')} aria-haspopup="dialog">${ico('gear')}${w('span', '', 'pp.set|Permissions')}</button><a class="is-main" href="${href('perps/fund')}"${here('pfund')}>${ico('bolt')}${w('span', '', 'pp.fund|Fund perps')}</a></nav></section>`;
}
part('pacc', bar);
/** the controls of the recording belong to the demo, not to the store */
export function reel() {
  const a = acc(), done = (a.at - T0) / (T1 - T0) * 100; return `<div class="x-reel">${a.cut ? `<p class="x-reel__t">${ico('warn')}<b>${esc(t('reel.cut|Prices stopped at {t}', { t: clock(a.cut) }))}</b></p>` : `<button type="button" class="x-reel__p" ${go('pp.run')} ${at('aria-label', a.end ? 'reel.again|Start the recording again' : a.run ? 'reel.pause|Stop the clock' : 'reel.play|Let the clock run')}>${ico(a.end ? 'repeat' : a.run ? 'pause' : 'play')}</button><p class="x-reel__t"><b>${esc(when(a.at))}</b><span>${esc(a.end ? t('reel.end|The recording ends here') : t('reel.y|Demo: recorded prices, one second is {n}', { n: t(a.speed === 1 ? 'reel.min1|a minute' : 'reel.min|{n} minutes', { n: String(a.speed) }) }))}</span></p><i class="x-reel__b" aria-hidden="true"><u style="width:${done.toFixed(1)}%"></u></i><div class="x-reel__s" role="group" ${at('aria-label', 'reel.speed|Speed of the recording')}>${each([1, 5, 15], (n) => `<button type="button" aria-pressed="${a.speed === n}" ${go('pp.speed', n)}>${n}x</button>`)}</div>`}<button type="button" class="x-reel__c" ${go('pp.cut')}>${w('span', '', a.cut ? 'reel.back|Bring them back' : 'reel.stop|Stop the prices')}</button>${a.end ? `<button type="button" class="x-reel__c" ${go('pp.again')}>${w('span', '', 'reel.from|From 9:20 AM again')}</button>` : ''}</div>`;
}
ISL.reel = { sig: () => { const a = acc(); return [a.run, a.end, a.speed, a.cut, Math.floor(a.at / 6e4)].join(); }, html: reel };
// ---- the pieces that the trade screen and the list of positions share
const NF = {}, nf = (n) => (NF[n] ??= new Intl.NumberFormat('en-US', { minimumFractionDigits: n, maximumFractionDigits: n }));
/** a price as a trader reads it: five or six figures, and as many places at every tick, so that nothing jumps */
export const places = (p) => (p >= 1e4 ? 1 : p >= 100 ? 2 : p >= 10 ? 3 : p >= 1 ? 4 : p > 0 ? Math.min(12, 4 - Math.floor(Math.log10(p))) : 2);
export const pp = (p, like) => (p == null ? '- -' : '$' + nf(places(like ?? p)).format(p));
export const away = (v, x) => pct((v / x - 1) * 100).text;
/** money that can be a part of a cent */
export const tiny = (x) => { const a = Math.abs(x); return (x < 0 ? '\u2212' : '') + '$' + (a >= .095 || a === 0 ? nf(2) : a >= .00095 ? nf(4) : nf(6)).format(a); };
export const sideTag = (s, lev) => `<span class="w-side is-${s > 0 ? 'long' : 'short'}">${ico(s > 0 ? 'up' : 'down')}<b>${esc(t(s > 0 ? 'px.long|Long' : 'px.short|Short'))}${lev ? ' ' + lev + 'x' : ''}</b></span>`;
/** one line from losing everything to the Win, always read from left to right: loss at the left, gain at the right, for a short trade as well */
export function ladder(p, x) {
  const l = liqOf(p), s = p.side, e = evenOf(p), top = p.win && s * (p.win - p.entry) > 0 ? p.win : p.entry + s * Math.max(Math.abs(p.entry - l) * .8, Math.abs(e - p.entry) * 3), end = s * (x - top) > 0 ? x : top, f = (v) => Math.max(0, Math.min(100, (v - l) / (end - l) * 100));
  return `<div class="w-lad" role="img" aria-label="${esc(t('lad.say|Liquidation at {l}, break-even at {e}, price now {x}', { l: pp(l, x), e: pp(e, x), x: pp(x) }))}"><i class="w-lad__a" style="width:${f(e).toFixed(1)}%"></i><i class="w-lad__b" style="left:${f(e).toFixed(1)}%"></i>${p.stop ? `<i class="w-lad__m is-stop" style="left:${f(p.stop).toFixed(1)}%"></i>` : ''}<i class="w-lad__m is-even" style="left:${f(e).toFixed(1)}%"></i>${p.win ? `<i class="w-lad__m is-win" style="left:${f(p.win).toFixed(1)}%"></i>` : ''}<i class="w-lad__x" style="left:${f(x).toFixed(1)}%"></i><span class="w-lad__l">${esc(t('lad.liq|Liquidation'))}<b>${pp(l, x)}</b></span><span class="w-lad__e" style="left:clamp(122px,${Math.min(68, Math.max(32, f(e))).toFixed(1)}%,100% - 122px)">${esc(t('lad.even|Break-even'))}<b>${pp(e, x)}</b></span><span class="w-lad__r">${esc(p.win ? t('lad.win|Win') : t('lad.target|Win'))}<b>${p.win ? pp(p.win, x) : ico('right')}</b></span></div>`;
}
/** how a trade ended, in words */
export const outcome = (l) => (l.why === 'liq' ? t('out.liq|Liquidated. The stake is gone') : l.why === 'win' ? t('out.win|Your Win line filled') : l.why === 'stop' ? t('out.stop|Your Stop closed the trade') : t('out.done|Position closed'));
const cell = (a, b) => `<div><dt>${esc(a)}</dt><dd>${b}</dd></div>`, dirTo = (n) => (n > .004 ? 'up' : n < -.004 ? 'down' : 'flat');
export function posRow(p) { const m = market(p.m), x = px(p.m) ?? p.entry, n = netOf(p, x); return `<li class="w-prow" data-k="${p.id}"><a class="w-prow__m" href="${href('perps/' + encodeURIComponent(p.m))}">${pic(byId[m.c], 40)}<span><b>${esc(tick(m))}</b>${sideTag(p.side, p.lev)}</span></a><p class="w-prow__n"><b>${cents(Math.round(p.stake * 100))}</b><small>Stake</small></p><dl>${cell(t('pc.entry|Entry'), pp(p.entry))}${cell(t('pc.now|Now'), pp(x))}${cell(t('lad.liq|Liquidation'), pp(liqOf(p), x))}${cell(t('pc.fund|Funding so far'), signed(p.fund))}${cell(t('pc.lines|Win and Stop'), p.win || p.stop ? `${p.win ? pp(p.win, x) : esc(t('pc.none|none'))} / ${p.stop ? pp(p.stop, x) : esc(t('pc.none|none'))}` : esc(t('pc.unset|Not set')))}</dl><div class="w-prow__b">${btn('ink', 'pc.close|Close', go('px.close', p.id), null, { cls: 'w-btn--s' })}${btn('line', 'pc.part|Close a part', go('px.part', p.id), null, { cls: 'w-btn--s' })}${btn('line', 'pc.flip|Flip', go('px.flip', p.id), null, { cls: 'w-btn--s', icon: 'flip' })}${btn('line', 'pc.edit|Win and Stop', go('px.edit', p.id), null, { cls: 'w-btn--s' })}</div></li>`; }
export function ordRow(o) { const m = market(o.m), x = px(o.m) ?? o.p; return `<li class="w-prow w-prow--o" data-k="${o.id}"><a class="w-prow__m" href="${href('perps/' + encodeURIComponent(o.m))}">${pic(byId[m.c], 40)}<span><b>${esc(tick(m))}</b>${sideTag(o.side, o.lev)}</span></a><dl>${cell(t('or.at|Waits for'), pp(o.p))}${cell(t('pc.now|Now'), pp(x))}${cell(t('or.away|Still to go'), away(o.p, x))}${cell(t('tk.stake|Your stake'), usd(o.stake))}</dl><div class="w-prow__b">${btn('line', 'or.cancel|Cancel the order', go('px.cancel', o.id), null, { cls: 'w-btn--s' })}</div></li>`; }
export function logRow(l) { const m = market(l.m), k = lolUp(l.us); return `<li class="w-prow w-prow--l" data-k="${l.id}"><a class="w-prow__m" href="${href('perps/' + encodeURIComponent(l.m))}">${pic(byId[m.c], 40)}<span><b>${esc(tick(m))}</b>${sideTag(l.side, l.lev)}</span></a><p class="w-prow__n"><b>${cents(Math.round(l.stake*100))} stake</b><small>${esc(when(l.at))}</small></p><p class="w-prow__w">${esc(outcome(l))}</p><dl>${cell(t('lg.from|In and out'), pp(l.entry) + ' ' + ico('right') + ' ' + pp(l.exit, l.entry))}${cell(t('tk.stake|Your stake'), usd(Math.round(l.stake * 100) / 100))}${cell(t('lg.hl|Hyperliquid fees'), tiny(l.hl))}${cell(t('lg.us|world.lol fee, up to'), tiny(l.us))}${cell(t('lg.fund|Funding'), tiny(l.fund))}${cell(t('lg.lol|LOL if live, up to'), lolText(Math.round(k * 100) / 100))}</dl></li>`; }
/** all open trades, waiting orders and closed trades of this account */
export function lists(on, act) {
  const a = acc(), l = { pos: a.pos, ord: a.ord, log: a.log }[on], N = { pos: ['tab.pos|Open'], ord: ['tab.ord|Limit orders'], log: ['tab.log|Closed'] };
  return `<div class="w-seg w-ptabs" role="group" ${at('aria-label', 'tab.label|Your trades')}>${each(Object.entries(N), ([k, [s]]) => `<button type="button" aria-pressed="${k === on}" ${go(act, k)}>${w('span', '', s)}${{ pos: a.pos, ord: a.ord, log: a.log }[k].length ? `<em>${{ pos: a.pos, ord: a.ord, log: a.log }[k].length}</em>` : ''}</button>`)}</div>${l.length ? `<ul class="w-prows">${each(l.slice(0, 20), { pos: posRow, ord: ordRow, log: logRow }[on])}</ul>` : `<p class="w-pnone">${ico({ pos: 'candle', ord: 'target', log: 'clock' }[on])}<span>${esc(on === 'pos' ? t('none.pos|No open trade. Pick long or short: it is play money.') : on === 'ord' ? t('none.ord|No limit order waits. Choose Limit in the ticket to name your own price.') : t('none.log|Nothing closed yet. Every finished trade shows its fees here.'))}</span></p>`}`;
}
export const listSig = (on) => { const a = acc(); return JSON.stringify([on, a.pos.map((p) => [p, px(p.m)]), a.ord.map((o) => [o.id, px(o.m)]), a.log.length, a.log[0]?.id]); };
/** a fill, said where every eye is */
export function fillNote() { const f = S.look.fill; if (!f) return ''; const x = market(f.m); return `<div class="w-fill is-${f.side > 0 ? 'long' : 'short'}">${pic(byId[x.c], 40)}<p><b>${esc(t(f.closed?'fill.c|Closed {m} at {p}':f.side > 0 ? 'fill.l|Long {m} at {p}' : 'fill.s|Short {m} at {p}', { m: tick(x), p: pp(f.p) }))}</b><span>${esc(t('fill.y|{n} at {l}x. Fees {f}, of that world.lol up to {u}', { n: usd(f.stake), l: String(f.lev), f: tiny(f.fee), u: tiny(f.us) }))}</span></p><p class="w-fill__l">${lolPic(24)}<span>${esc(t('fill.lol|+{n} LOL preview · Demo only', { n: lolText(Math.round(lolUp(f.us) * 100) / 100) }))}</span></p></div>`; }
part('pfill', fillNote);

// ---- 1-click trading: one approval, two signatures, each said on its own
export const feeSay = () => t(OURS.set == null ? 'fee.up|up to {n}' : 'fee.is|{n}', { n: share(ourRate() * 100, 2) });
OVER.approve = ({ step, busy }) => {
  const no = !S.wallet, S2 = [['appr.1|Your main wallet lets a helper key trade', 'appr.1.y|A key that lives in this browser may open and close trades on Hyperliquid for you. It can’t move money out. Hyperliquid calls it an agent wallet.', 'ApproveAgent'], ['appr.2|Your main wallet accepts our fee', 'appr.2.y|world.lol may take {f} of each perp trade, never more. This one has to come from your main wallet, a helper key is not allowed to sign it.', 'ApproveBuilderFee']];
  const list = `<ol class="w-appr">${each(S2, ([a, b, c], i) => `<li class="is-${step > i + 1 ? 'done' : step === i + 1 ? 'now' : 'wait'}"><span class="w-sigs__n">${step > i + 1 ? ico('check') : i + 1}</span><div><b>${esc(t(a))}</b><p>${esc(t(b, { f: feeSay() }))}</p><code>${c}</code></div></li>`)}</ol>`;
  if (step === 3) return sheet(esc(t('appr.done|1-click trading is on')), `${list}<div class="w-note w-note--good">${ico('check')}<div><b>${esc(t('appr.done.b|From now on one press is one trade'))}</b><p>${esc(t('appr.done.y|You can take both back at any time under Permissions. Live trading itself opens later, so practice goes on with play money.'))}</p></div></div>`, { read: 1, cls: 'w-sheet--sign', foot: btn('main', 'appr.ok|Back to trading', go('close'), null, { cls: 'w-btn--full' }) });
  return sheet(esc(t('appr.t|Enable 1-click trading on world.lol')), `<p class="w-sheet__p">${esc(t('appr.why|You sign twice, once. After that a trade is one press, without a wallet window.'))}</p><dl class="w-bill w-bill--in"><div><dt>${esc(t('appr.fee|world.lol fee'))}</dt><dd>${esc(t('appr.fee.y|{f} of each perp trade', { f: feeSay() }))}</dd></div><div><dt>${esc(t('appr.set|The exact rate'))}</dt><dd>${esc(t('appr.set.y|Not set yet. Hyperliquid allows 0.1% at most'))}</dd></div><div><dt>${esc(t('appr.hl|Hyperliquid’s own fee'))}</dt><dd>${esc(t('appr.hl.y|0.045% at once, 0.015% with a limit order'))}</dd></div></dl>${list}<p class="w-sheet__n">${ico('lock')}<span>${esc(t('appr.stay|Your money stays in your own Hyperliquid account. Take either permission back whenever you like.'))}</span></p>`, { read: 1, cls: 'w-sheet--sign', sub: demo(), foot: no ? btn('main', 'co.connect|Connect a wallet to pay', go('wal.open'), null, { cls: 'w-btn--full', icon: 'wallet' }) : btn('main', busy ? 'sign.sent|Sending' : step < 2 ? 'appr.go|Sign 1 of 2' : 'appr.go2|Sign 2 of 2', go('pp.sign', step + 1), null, { cls: 'w-btn--full', icon: 'sign', off: !!busy }) });
};
/** the most this trade would earn if it were real: a cent of our fee is one LOL */
export const lolUp = (fee) => lolOf(Math.round(fee * 1e4) / 100);
export const riskLine = () => `<p class="w-prisk">${ico('warn')}<span>${esc(t('px.risk|Leverage multiplies losses. At 20x a move of about 5% against you can liquidate this position.'))}</span></p>`;
export { hourly, secOf, tradable, PW, byId, pct, usd, int, link, close, cls, chainPic, lolText };
globalThis.PP = { HL, OURS, ourRate, T0, T1, START, LEAST, LEVS, tape, priceAt, bars, acc, now, px, mmOf, levsOf, sizeUp, liqOf, netOf, priceFor, evenOf, equity, posOf, enter, lineOk, shut, signed, settle, bar, reel, feeSay, lolUp, riskLine, market, levOf, tick, hourly, secOf, tradable, note, places, pp, away, tiny, sideTag, ladder, outcome, posRow, ordRow, logRow, lists, listSig, fillNote };
