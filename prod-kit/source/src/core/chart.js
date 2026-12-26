// The price line of a coin, read from its own points. They stand at even steps: the first is the price the percentage is measured from, the last is the price on the tile.
// So the line and the number can never point in two directions. A coin without a single price gets a drawn state of its own, never an empty field.
import { lines } from './state.js';
import { t, esc } from './h.js';
const G = globalThis.WD, A = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_', AT = Object.fromEntries([...A].map((x, i) => [x, i]));
const BIT = { w: 1, m: 2, y: 4, d: 8 }, PART = { d: 0, w: 1, m: 2, y: 3 }, ODD = { d: 1, w: 2, m: 4, y: 8 };
const at2 = (q, i) => AT[q[i]] * 64 + AT[q[i + 1]];
const MEMO = new Map();
export const hasLine = (c, s) => !!(c.line & BIT[s]) || (!!c.pt && s === 'y' && !!G.ptok?.t[c.sym]?.h.length);
/** two sources give two directions for this span: the tile says so in words and keeps its color */
export const differs = (c, s) => !!(c.odd & ODD[s]);
const rough = (c, s) => (s === 'm' || s === 'y' ? G[s]?.[c.id] : (G.l0?.[c.id] || G.l1?.[c.id])?.[s === 'd' ? 0 : 1]) || null;
/** a vault token: its recorded prices since October 1, then a gap, then today. Read by plot as they are */
const PT0 = Date.UTC(2026, 9, 1) / 1000;
export const navOf = (c) => { const r = G.ptok?.t[c.sym]; return r?.h.length ? [...r.h.filter((p) => p[0] >= PT0), [G.ptok.at, c.px]] : null; };
/** [[0..1 along the span, price], ...] oldest first, or null when it is not here. small: the picture behind words keeps the light points, so no row is drawn again when the fine ones arrive */
export function series(c, span = 'w', small) {
  if (c.pt) { const l = span === 'y' && navOf(c); return l ? l.map(([at, v]) => [(at - l[0][0]) / (l.at(-1)[0] - l[0][0]), v]) : null; }
  if (!hasLine(c, span)) return null; const f = !small && c.pack && G['k' + c.pack]?.[c.id]?.[PART[span]], s = f || rough(c, span); if (!s) return null;
  const id = span + (f ? '' : '0') + c.id; if (MEMO.has(id)) return MEMO.get(id);
  const [lo, hi, q] = s, n = f ? q.length / 2 : q.length, top = f ? 4095 : 63, o = Array.from({ length: n }, (_, i) => [i / (n - 1), lo + (f ? at2(q, 2 * i) : AT[q[i]]) / top * (hi - lo)]);
  MEMO.set(id, o); return o;
}
/** the span a coin is shown in: the wanted one, else the nearest that has a line, else one with a known change */
const NEAR = { d: 'dwmy', w: 'wmyd', m: 'mywd', y: 'ymwd' };
export const spanFor = (c, want) => { const l = [...NEAR[want]]; return l.find((s) => hasLine(c, s)) || l.find((s) => changeOf(c, s) != null) || want; };
export const dirOf = (p) => (p == null || Math.abs(p) < .05 ? 'flat' : p > 0 ? 'up' : 'down');
/** fewer points, same shape: in each stretch the point that sticks out the most stays */
export function thin(p, max) {
  if (p.length <= max) return p; const o = [p[0]], k = (p.length - 2) / (max - 2); let a = 0;
  for (let i = 0; i < max - 2; i++) {
    const s = Math.floor(i * k) + 1, e = Math.floor((i + 1) * k) + 1, n1 = Math.min(Math.floor((i + 2) * k) + 1, p.length); let ax = 0, ay = 0; for (let j = e; j < n1; j++) { ax += p[j][0]; ay += p[j][1]; } ax /= n1 - e || 1; ay /= n1 - e || 1;
    let b = s, m = -1; for (let j = s; j < e; j++) { const q = Math.abs((p[a][0] - ax) * (p[j][1] - p[a][1]) - (p[a][0] - p[j][0]) * (ay - p[a][1])); if (q > m) { m = q; b = j; } } o.push(p[b]); a = b;
  }
  o.push(p.at(-1)); return o;
}
/** the line uses the whole height, also on a quiet day: the number says how small the move was. Only a dollar coin is held to 2% of its price, so that it looks as flat as it is */
export function scale(v, peg) { const lo = Math.min(...v), hi = Math.max(...v), mid = (lo + hi) / 2, half = Math.max((hi - lo) / 2, mid * (peg ? .01 : .0004)); return [mid - half, mid + half]; }
/** the change over a span, in percent: the snapshot says 24 hours, 7 and 30 days; the year stands beside its line */
export function changeOf(c, span) { if (span !== 'y') {
    const reported={d:c.d1,w:c.d7,m:c.d30}[span];
    if(reported!=null)return reported;
    // Use a measured first price only when a complete daily month is available.
    const path=span==='m'&&hasLine(c,'m')&&series(c,'m',1);
    return path?.length>=31&&path[0][1]>0&&c.px>0?(c.px/path[0][1]-1)*100:null;
  } if (c.pt) { const l = navOf(c); return l ? (c.px / l[0][1] - 1) * 100 : null; } return G.y?.[c.id]?.[3] ?? null; }
export const pointsOf = (c, span, small) => series(c, span, small) || [];
const r1 = (x) => +x.toFixed(1);
/** the picture behind a tile: the line lives between top and bot (percent of the tile), the wash under it runs to the floor. dir: up, down or flat, the same as the number beside it. gap: nothing was recorded before the last point, so the way to it is dashed */
export function fill(p, { dir = '', peg = false, top = 24, bot = 60, end = 94, max = 48, cls = '', gap = 0 } = {}) {
  if (p.length < 2) return `<svg class="w-spark ${cls}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"></svg>`;
  gap=0;const q = thin(p, max), [lo, hi] = scale(q.map((x) => x[1]), peg), P = q.map(([x, v]) => r1(x * end) + ' ' + r1(bot - (v - lo) / (hi - lo) * (bot - top))), line = 'M' + P.join('L');
  return `<svg class="w-spark${dir ? ' is-' + dir : ''}${cls ? ' ' + cls : ''}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="w-spark__a" d="${line}H100V100H0Z"/><path class="w-spark__l" d="${gap ? 'M' + P.slice(0, -1).join('L') : line}"/>${gap ? `<path class="w-spark__l w-spark__gap" d="M${P.at(-2)}L${P.at(-1)}"/>` : ''}<path class="w-spark__e" d="M${P.at(-1)}h.01"/></svg>`;
}
/** a coin without one recorded price: plain words only, never a synthetic line */
export const freshState = (c, small) => `<span class="w-new${small?' w-new--s':''}" data-history="unread" role="img" aria-label="Price history unavailable for this period"><b>Price history unavailable</b></span>`;
/** the picture of a coin over a span. Its points can still be on their way: then the field says nothing for a moment and is drawn when they are here */
// An immutable series may be projected repeatedly. Cache only SVG, never prices,
// wallet data, actions or labels. Replacement data has a new object identity.
const images=new WeakMap();
export function spark(c, span = 'w', o = {}) {
  if (c.pt) { span = 'y'; o = { ...o, gap: 1 }; if (!G.ptok) { lines('ptok'); return '<span class="w-wait" aria-hidden="true"></span>'; } }
  if (!hasLine(c, span)) return freshState(c, o.small); const p = series(c, span, 1); if (!p) { lines(c.pt ? 'ptok' : span, c); return '<span class="w-wait" aria-hidden="true"></span>'; }
  const settings={dir:dirOf(changeOf(c,span)),peg:c.pegged,...o};
  if(c.pt)return fill(p,settings);
  const key=JSON.stringify(settings),hit=images.get(p);
  if(hit?.key===key)return hit.mark;
  const mark=fill(p,settings);images.set(p,{key,mark});return mark;
}
/** several coins as one line: the plain average of their changes since the first point */
export function indexOf(list, span = 'w', n = 40) {
  const l = list.map((c) => series(c, span, 1)).filter(Boolean); if (l.length < 2) return null; const o = [];
  for (let i = 0; i < n; i++) { const x = i / (n - 1); let s = 0, k = 0; for (const p of l) { let j = p.findIndex((q) => q[0] >= x); if (j < 0) j = p.length - 1; const a = p[Math.max(0, j - 1)], b = p[j], f = b[0] === a[0] ? 1 : (x - a[0]) / (b[0] - a[0]), v = a[1] + (b[1] - a[1]) * Math.min(1, Math.max(0, f)); s += v / p[0][1]; k++; } o.push([x, s / k]); }
  return { p: o, change: (o.at(-1)[1] - 1) * 100, n: l.length };
}
/** the daily candles of a coin, once its pack is loaded: { t (seconds), o, h, l, c, v (0..1) } */
export function candles(c) {
  const e = c.pack && G['k' + c.pack]?.[c.id]?.[4]; if (!e) return null; const id = 'k' + c.id; if (MEMO.has(id)) return MEMO.get(id);
  const [lo, hi, first, q, off] = e, n = q.length / 10, u = (i) => lo + at2(q, i) / 4095 * (hi - lo), o = [];
  for (let i = 0; i < n; i++) o.push({ t: first + (off ? off[i] : i) * 86400, o: u(i * 10), h: u(i * 10 + 2), l: u(i * 10 + 4), c: u(i * 10 + 6), v: (at2(q, i * 10 + 8) / 4095) ** 2 });
  MEMO.set(id, o); return o;
}
export { at2 };
