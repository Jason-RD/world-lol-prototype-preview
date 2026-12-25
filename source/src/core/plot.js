// The large chart of the quick look and of the coin page: a line on the coin's paint, or real daily candles on the dark ground. One reading line follows the pointer.
import { pointsOf, thin, scale, candles, changeOf, hasLine, dirOf, freshState, navOf } from './chart.js';
import { S, lines, pack, inPage } from './state.js';
import { price, day, when, NOW, pct } from './data.js';
import { t, w, at, go, esc, each, SPAN, ico, oddNote } from './parts.js';
/** a daily candle belongs to a day in UTC: its date is read at noon Mountain Time of that day, or it would name the day before */
const dayOf = (k) => day(k.t * 1000 + 684e5);
const HOURS = { d: 24, w: 168, m: 720, y: 8760 };
/** a coin with fewer than eight daily candles: its week began when it did */
const young = (c, s) => s === 'w' && c.days > 1 && c.days < 8, hoursOf = (c, s) => (young(c, s) ? (c.days - 1) * 24 + NOW % 864e5 / 36e5 : HOURS[s]);
/** all four spans always stand there, and the candles where the coin has at least eight days of them. A vault token has one line: all we have recorded */
export const spansOf = (c) => (c.pt ? ['y'] : ['d', 'w', 'm', 'y', ...(c.days >= 8 ? ['k'] : [])]);
const spanName = (c, s) => (c.pt ? t('span.all|Since Oct 1') : t(SPAN[s]));
/** Only draw a price path when the selected window has observations. */
const gap = (c, span) => freshState(c);
/** o.act: what the span buttons do, o.h: height in px */
export function plot(c, span, o = {}) {
  if (c.pt) lines('ptok'); else { pack(c); if (span !== 'k') lines(span, c); } const k = span === 'k' ? candles(c) : null; let inner, foot = '', READ = null;
  if (span === 'k' && k) {
    const n = k.length, W = n * 10, H = 300, V = 46, lo = Math.min(...k.map((x) => x.l)), hi = Math.max(...k.map((x) => x.h)), pad = (hi - lo) * .06, y = (v) => +((hi + pad - v) / (hi - lo + 2 * pad) * (H - V)).toFixed(1), X = (i) => i * 10 + 5;
    const part = (up) => { const l = k.map((x, i) => [x, i]).filter(([x]) => (x.c >= x.o) === up); return `<path class="w-k__w ${up ? 'is-up' : 'is-down'}" d="${l.map(([x, i]) => `M${X(i)} ${y(x.h)}V${y(x.l)}`).join('')}"/><path class="w-k__b ${up ? 'is-up' : 'is-down'}" d="${l.map(([x, i]) => { const a = y(Math.max(x.o, x.c)), b = y(Math.min(x.o, x.c)); return `M${X(i)} ${a}V${Math.max(b, a + 1.2)}`; }).join('')}"/><path class="w-k__v ${up ? 'is-up' : 'is-down'}" d="${l.map(([x, i]) => `M${X(i)} ${H}V${(H - Math.max(1, x.v * (V - 8))).toFixed(1)}`).join('')}"/>`; };
    inner = `<svg class="w-k" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true" focusable="false">${part(true)}${part(false)}</svg><span class="w-plot__hi">${esc(price(hi))}</span><span class="w-plot__lo" style="bottom:${(V / H * 100).toFixed(1)}%">${esc(price(lo))}</span>`;
    foot = `<span>${esc(dayOf(k[0]))}</span><span>${esc(dayOf(k[Math.floor(n / 2)]))}</span><span>${esc(dayOf(k.at(-1)))}</span>`; READ = 'k';
  } else if (span === 'k') inner = `<span class="w-plot__wait">${esc(t('plot.wait|Loading the daily candles'))}</span>`;
  else if (!hasLine(c, span)) inner = gap(c, span);
  else {
    const p = pointsOf(c, span); if (p.length < 2) inner = `<span class="w-plot__wait">${esc(t('plot.wait2|Loading the prices'))}</span>`; else {
      const q = thin(p, 190), [lo, hi] = scale(q.map((x) => x[1]), c.pegged), Y = (v) => +(84 - (v - lo) / (hi - lo) * 66).toFixed(2), P = q.map(([x, v]) => (x * 97).toFixed(2) + ' ' + Y(v)), v = q.map((x) => x[1]), hole = c.pt ? q.length - 2 : -1, dd = 'M' + (hole > 0 ? P.slice(0, -1) : P).join('L'), all = 'M' + P.join('L');
      inner = `<svg class="w-spark w-spark--big is-${dirOf(changeOf(c, span))}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="w-spark__a" d="${all}H100V100H0Z"/><path class="w-spark__l" d="${dd}"/>${hole > 0 ? `<path class="w-spark__l w-spark__gap" d="M${P[hole]}L${P.at(-1)}"/>` : ''}<path class="w-spark__e" d="M${P.at(-1)}h.01"/></svg><span class="w-plot__hi">${esc(price(Math.max(...v)))}</span><span class="w-plot__lo">${esc(price(Math.min(...v)))}</span>${oddNote(c, span)}`; READ = span; if (young(c, span)) foot = `<span>${esc(t('plot.young|Only {n} days of prices so far', { n: String(c.days) }))}</span>`; if (hole > 0) foot = `<span>${esc(t('pt.rec|Recorded on chain Oct 1 to Nov 6'))}</span><span>${esc(t('pt.gap|Dashed: no readings until Dec 23'))}</span>`;
    }
  }
  const p = span === 'k' ? (k ? (c.px / k[0].o - 1) * 100 : null) : changeOf(c, span);
  return `<div class="w-plot${span === 'k' ? ' w-plot--k' : ''}" data-plot="${c.id}" data-span="${span}"${o.h ? ` style="--ph:${o.h}px"` : ''}><div class="w-plot__in"${READ ? ` data-read="${READ}"` : ''} role="img" aria-label="${esc(!READ && span !== 'k' && !hasLine(c,span) ? c.name + ' · ' + spanName(c,span) + ' · Price history unavailable' : p == null ? t('plot.say0|Chart of {name}, {span}', { name: c.name, span: spanName(c, span) }) : t('plot.say|{name}, {span}: {p}', { name: c.name, span: spanName(c, span), p: pct(p).text }))}">${inner}<i class="w-plot__x" hidden></i><span class="w-plot__say" hidden></span></div>${foot ? `<p class="w-plot__days">${foot}</p>` : ''}${c.pt ? '</div>' : `<div class="w-seg w-seg--s w-plot__seg" role="group" ${at('aria-label', 'plot.span|Span of the chart')}>${each(spansOf(c), (s) => `<button type="button" aria-pressed="${s === span}" ${go(o.act || 'coin.span', s)}>${s === 'k' ? ico('candle') : ''}${w('span', '', SPAN[s])}</button>`)}</div></div>`}`;
}
// one listener for every chart: the nearest day or hour under the pointer
if (inPage) {
  const off = (b) => { b.querySelector('.w-plot__x').hidden = true; b.querySelector('.w-plot__say').hidden = true; };
  document.addEventListener('pointermove', (e) => {
    const b = e.target.closest?.('.w-plot__in[data-read]'); if (!b) return; const box = b.closest('.w-plot'), c = byId(box.dataset.plot), r = b.getBoundingClientRect(), x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); let at, text;
    if (b.dataset.read === 'k') { const k = candles(c); if (!k) return; const i = Math.min(k.length - 1, Math.floor(x * k.length)), z = k[i]; at = (i + .5) / k.length; text = t('plot.k|{day}: open {o}, high {h}, low {l}, close {c}', { day: dayOf(z), o: price(z.o), h: price(z.h), l: price(z.l), c: price(z.c) }); } else { const s = b.dataset.read, p = pointsOf(c, s), nav = c.pt && navOf(c); if (!p.length) return; let j = 0; for (let i = 1; i < p.length; i++) if (Math.abs(p[i][0] * .97 - x) < Math.abs(p[j][0] * .97 - x)) j = i; at = p[j][0] * .97; text = when(nav ? nav[j][0] * 1000 : NOW - (1 - p[j][0]) * hoursOf(c, s) * 36e5) + ': ' + price(p[j][1]); }
    const l = b.querySelector('.w-plot__x'), y = b.querySelector('.w-plot__say'); l.hidden = y.hidden = false; l.style.left = at * 100 + '%'; y.textContent = text; y.style.left = Math.min(74, Math.max(26, at * 100)) + '%';
  });
  document.addEventListener('pointerout', (e) => { const b = e.target.closest?.('.w-plot__in[data-read]'); if (b && !b.contains(e.relatedTarget)) off(b); });
}
import { byId as BY } from './data.js'; const byId = (id) => BY[id];
export { S };
