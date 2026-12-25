// The quick look: a closer view of a coin without leaving the page. On a desktop it grows out of the tile when the pointer rests on the chart; on a phone it comes up from below.
import { listingOn,routeNote,gotOn, S, ACT, OVER, byId, nm, price, big, usd, lolFor, lolText, fit, spanFor, whaleOf, leanChip, t, w, at, ico, go, esc, each, href, pic, pill, SPAN, changeOf, act, isle, amounts, holdBadge, plot, risks, open, close, draw, inPage, chainTag, rate, lolPic, save } from '../core/api.js';
import { signals, checkTag, kindLine } from '../shared/signals.js';
/** on a phone: do the name and the price find room beside each other? Measured with the letters of the page */
let pen; const span_ = (s, px) => { pen ??= document.createElement('canvas').getContext('2d'); pen.font = `800 ${px}px ${getComputedStyle(document.documentElement).getPropertyValue('--font-display')}`; return pen.measureText(s).width - s.length * px * .02; };
const tight = (c) => inPage && innerWidth < 720 && span_(nm(c), 22) + Math.max(92, span_(price(c.px), 20)) > innerWidth - 194;
function explain(o,c){
 const a=o.origin;if(!a?.cue)return '';const x=a.span==='d'?c.x1:a.span==='w'?c.x7:c['pace_'+a.span];
 return '<p class="s-reason">'+(a.cue==='Heavy buying'?'At least 70% of tracked swaps were buys over 24 hours.':a.cue==='Whales long'?'At least 70% of tracked whale dollars are long.':Number.isFinite(x)?'Trading at '+x.toFixed(1)+' times its usual volume.':'')+'</p>'
}
function body(o) {
  const c = byId[o.id], span = o.span || (c.days >= 8 ? 'k' : spanFor(c, 'w')), x = whaleOf(c), r = risks(c).filter((x) => x.lvl !== 'info').slice(0, 2);
  return `<div class="w-qv w-paint--${c.paint}" role="dialog" ${o.soft ? '' : 'aria-modal="true" '}aria-labelledby="qv-t" data-qv="${c.id}"><div class="w-qv__head">${pic(c, 56, { on: listingOn(c), now: 1 })}<div class="w-qv__who"><h2 id="qv-t">${esc(nm(c))}</h2><p>${gotOn(c)}</p></div><div class="w-qv__px${tight(c) ? ' is-long' : ''}"><b>${esc(price(c.px))}</b>${pill(changeOf(c, 'd'), t(SPAN.d))}</div>${o.soft ? '' : `<button type="button" class="w-qv__close" ${go('close')} ${at('aria-label', 'sheet.close|Close')}>${ico('x')}</button>`}</div>
${plot(c, span, { act: 'qv.span', h: 220 })}${explain(o,c)}<div class="w-qv__body" tabindex="0" role="group" ${at('aria-label', 'qv.body|What we know about {name}', { name: nm(c) })}>${routeNote(c)?'<b>'+esc(routeNote(c))+'</b>':''}${kindLine(c)}${x ? `<a class="w-qv__wh" href="${href('coin/' + c.id + '?tab=whales')}">${ico('whale')}<b>${esc(t('qv.whales|Whales'))}</b>${leanChip(x.lean, 'w-lean--paper')}${x.win == null ? '' : `<b>${esc(t('whale.win|Winners'))}</b>${leanChip(x.win, 'w-lean--paper')}`}<span>${esc(t('whale.sum|{n} in perps', { n: big(x.sum) }))}</span></a>` : ''}${signals(c, 1)}${r.length ? `<ul class="w-qv__risk">${each(r, (x) => `<li class="is-${x.lvl}">${ico(x.lvl === 'bad' ? 'stop' : 'warn')}<span>${esc(x.s)}</span></li>`)}</ul>` : ''}</div>
<div class="w-qv__foot"><div class="w-qv__check">${checkTag(c,true)}${holdBadge(c)}<span class="w-qv__fee">${esc(t('qv.fee|{r} store fee, estimated reward {n} LOL', { r: rate(c), n: lolText(lolFor(c, fit(c, S.amt))) }))}</span></div>${amounts(S.amt, 'amt', c)}<div class="w-qv__act">${isle('act', c.id, act(c.id), 'div', 'w-act w-act--qv')}<a class="w-btn w-btn--line" href="${href('coin/' + c.id)}">${w('span', '', 'tile.more|Learn more')}</a></div></div></div>`;
}
OVER.quick = (o) => (o.soft ? `<div class="w-qvbox" style="left:${o.x}px;top:${o.y}px">${body(o)}</div>` : `<div class="w-over w-over--qv" data-close="1">${body(o)}</div>`);
const seen = (id) => { S.recent = [id, ...S.recent.filter((x) => x !== id)].slice(0, 20); };
let timer = 0, away = 0, since = 0;
const W = 560;
const place = (l, H) => { const r = l.getBoundingClientRect(); return { x: Math.round(Math.min(innerWidth - W - 12, Math.max(12, r.left + r.width / 2 - W / 2))), y: Math.round(Math.max(80, Math.min(innerHeight - H - 12, r.top + r.height / 2 - H / 2))) }; };
function leave() { if (S.over?.name !== 'quick' || !S.over.soft) return; const id = S.over.id; S.over = null; if (Date.now() - since > 900) seen(id); save(); draw(); }
Object.assign(ACT, {
  'qv.open': async (id, el, ev) => { clearTimeout(timer); clearTimeout(away); seen(id); await open('quick', { id,origin:el?.closest?.('.p-card')?.dataset }); return undefined; },
  'qv.span': (s) => { S.over = { ...S.over, span: s }; },
  'qv.hover': (l) => {
    if (S.over && !S.over.soft) return false; if (innerWidth < 720) return false; clearTimeout(timer); clearTimeout(away); const id = l.dataset.look; if (S.over?.id === id) return false;
    timer = setTimeout(async () => { if (!l.isConnected || !l.matches(':hover') || S.over&&!S.over.soft || LOOKING()) return; since = Date.now(); await open('quick', { id,origin:l.closest('.p-card')?.dataset, soft: true, ...place(l, 700) }); const b = document.querySelector('.w-qvbox'); if (b) { const p = place(l, b.offsetHeight); S.over = { ...S.over, ...p }; draw(); const r = l.getBoundingClientRect(); b.style.transformOrigin = `${r.left + r.width / 2 - p.x}px ${r.top + r.height / 2 - p.y}px`; if (!matchMedia('(prefers-reduced-motion: reduce)').matches) b.animate([{ transform: `scale(${Math.max(.42, r.width / W)})`, opacity: .2 }, { transform: 'none', opacity: 1 }], { duration: 190, easing: 'cubic-bezier(.2,.9,.3,1)' }); } }, 320); return false;
  },
});
const LOOKING = () => document.querySelector('.w-menu') || S.find;
if (inPage) {
  document.addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse') return; if (!e.target.closest?.('[data-look]')) clearTimeout(timer); if (!S.over?.soft) return; if (e.target.closest?.('.w-qvbox')) clearTimeout(away); else { clearTimeout(away); away = setTimeout(leave, 180); } });
  document.addEventListener('pointerleave', () => { clearTimeout(timer); away = setTimeout(leave, 180); }); addEventListener('scroll', () => { clearTimeout(timer); if (S.over?.soft) leave(); }, { passive: true }); addEventListener('keydown', (e) => { if (e.key === 'Escape') { clearTimeout(timer); leave(); } });
}
export { usd, chainTag, lolPic, close };
