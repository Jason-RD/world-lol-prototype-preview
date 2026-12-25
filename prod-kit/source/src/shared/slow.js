// A slow order: one order box on the coin's chain, and slices out of it over time. The clock of the demo runs in real time from the moment of the snapshot, and can be put ahead.
import { S, NOW, byId, feeOf, lolOf } from '../core/api.js';
import { code, hitOf, NET } from './quote.js';
export const demoNow = () => { if (!S.t0) S.t0 = Date.now(); return NOW + (Date.now() - S.t0) + S.skew; };
const rnd = (s) => { let a = code(s); return () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; }; };
/** the fee of a slow order after its first k slices, in cents. The slices share the one fee that the checkout showed, so they always add up to it */
export const feeUpTo = (bill, k, n) => Math.round(bill * k / n * 100) / 100;
/** the times of all slices. One of them finds the price too high, is skipped, and its money goes into a later one */
export function slots(s) {
  const gap = s.every * 6e4, r = rnd(s.id), rb = rnd(s.id + 'back'), skipAt = s.slices >= 6 ? 2 + code(s.id) % 2 : -1, c = byId[s.coin], each = s.usd / s.slices, bill = feeOf(s.usd, c.bps), out = [], now = s.pausedAt || s.endedAt || demoNow(); let n = 0;
  for (let i = 0; n < s.slices; i++) {
    const at = s.startedAt + i * gap + (i ? (r() - .5) * gap * .3 : 0), w = (r() - .45) * 1.6, sell = s.side === 'sell'; if (i === skipAt) { out.push({ skip: 1, at, up: (s.skip || 5) + .4 + r() * 1.2, state: at <= now ? 'skipped' : 'later' }); continue; }
    n++; const px = c.px * (1 + w / 100), usd = n === s.slices ? s.usd - Math.round(each * 100) / 100 * (s.slices - 1) : Math.round(each * 100) / 100, fee = Math.round((feeUpTo(bill, n, s.slices) - feeUpTo(bill, n - 1, s.slices)) * 100) / 100, stuck = s.state === 'stuck' && n > s.done;
    out.push({ n, at, px, usd, got: usd / px * (sell ? 1 : 1 - hitOf(c, usd) / 100), fee, lol: lolOf(fee), sb: s.mode === 'fox' && n % 2 && n < s.slices ? Math.round(usd * (s.back || 20) * (1.1 + rb() * .8)) / 100 : 0, state: s.endedAt && n > s.done ? 'back' : stuck ? 'wait' : at <= now ? 'filled' : 'later', tx: txId(s.id + n, s.chain) });
  }
  const next = out.find((x) => x.state === 'later'); if (next && s.state === 'working') next.state = 'next'; return out;
}
const B58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz', HEX = '0123456789abcdef';
/** an id that looks like one of the chain's, made up, and always the same for the same step */
export function txId(seed, chain) { const r = rnd(seed + chain), set = chain === 'solana' ? B58 : HEX, a = Array.from({ length: 12 }, () => set[Math.floor(r() * set.length)]).join(''); return chain === 'solana' ? a.slice(0, 5) + '…' + a.slice(5, 9) : '0x' + a.slice(0, 5) + '…' + a.slice(5, 9); }
/** where the order stands: filled slices, average price, money left */
export function stand(s) {
  const l = slots(s), done = l.filter((x) => x.state === 'filled'), usd = done.reduce((a, x) => a + x.usd, 0), got = done.reduce((a, x) => a + x.got, 0), c = byId[s.coin], once = c.px * (1 + hitOf(c, s.usd) / 100);
  const gasEach = NET[s.chain].gas, sold = done.reduce((a, x) => a + (x.sb || 0), 0), extra = Math.min(sold * .021, s.usd * (s.cap || 1.5) / 100);          // what a small trade there and back costs: a sample of about 2%
  return { l, done: done.length, usd, got, avg: got ? usd / got : null, once, left: Math.max(0, s.usd - usd), fee: done.reduce((a, x) => a + x.fee, 0), lol: done.reduce((a, x) => a + x.lol, 0), next: l.find((x) => x.state === 'next'), skipped: l.filter((x) => x.state === 'skipped').length, gasLeft: Math.max(0, (s.slices + 1 - done.length) * gasEach), sold, extra, last: l.at(-1).at };
}
