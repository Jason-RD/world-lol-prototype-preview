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
  const c = byId[o.id], span = o.span || spanFor(c,'d'), x = whaleOf(c), r = risks(c).filter((x) => x.lvl !== 'info').slice(0, 2);
  return `<div class="w-qv w-paint--${c.paint}" role="dialog" ${o.soft ? '' : 'aria-modal="true" '}aria-labelledby="qv-t" data-qv="${c.id}"><div class="w-qv__head">${pic(c, 56, { on: listingOn(c), now: 1 })}<div class="w-qv__who"><h2 id="qv-t">${esc(nm(c))}</h2><p>${gotOn(c)}</p></div><div class="w-qv__px${tight(c) ? ' is-long' : ''}"><b>${esc(price(c.px))}</b>${pill(changeOf(c,span==='k'?'d':span), t(SPAN[span==='k'?'d':span]))}</div>${o.soft ? '' : `<button type="button" class="w-qv__close" ${go('close')} ${at('aria-label', 'sheet.close|Close')}>${ico('x')}</button>`}</div>
${plot(c, span, { act: 'qv.span', h: 220 })}${explain(o,c)}<div class="w-qv__body" tabindex="0" role="group" ${at('aria-label', 'qv.body|What we know about {name}', { name: nm(c) })}>${routeNote(c)?'<b>'+esc(routeNote(c))+'</b>':''}${kindLine(c)}${x ? `<a class="w-qv__wh" href="${href('coin/' + c.id + '?tab=whales')}">${ico('whale')}<b>${esc(t('qv.whales|Whales'))}</b>${leanChip(x.lean, 'w-lean--paper')}${x.win == null ? '' : `<b>${esc(t('whale.win|Winners'))}</b>${leanChip(x.win, 'w-lean--paper')}`}<span>${esc(t('whale.sum|{n} in perps', { n: big(x.sum) }))}</span></a>` : ''}${signals(c, 1)}${r.length ? `<ul class="w-qv__risk">${each(r, (x) => `<li class="is-${x.lvl}">${ico(x.lvl === 'bad' ? 'stop' : 'warn')}<span>${esc(x.s)}</span></li>`)}</ul>` : ''}</div>
<div class="w-qv__foot"><div class="w-qv__check">${checkTag(c,true)}${holdBadge(c)}<span class="w-qv__fee">${esc(t('qv.fee|{r} store fee, estimated reward {n} LOL', { r: rate(c), n: lolText(lolFor(c, fit(c, o.usd))) }))}</span></div>${amounts(o.usd, 'qv.amount', c)}<div class="w-qv__act"><div class="w-act w-act--qv">${act(c.id,{usd:o.usd})}</div><a class="w-btn w-btn--line" href="${href('coin/' + c.id)}">${w('span', '', 'tile.more|Learn more')}</a></div></div></div>`;
}
OVER.quick = (o) => (o.soft ? `<div class="w-qvbox" style="left:${o.x}px;top:${o.y}px">${body(o)}</div>` : `<div class="w-over w-over--qv" data-close="1">${body(o)}</div>`);
const seen = (id) => { S.recent = [id, ...S.recent.filter((x) => x !== id)].slice(0, 20); };
Object.assign(ACT,{
 'qv.open':async(id,el)=>{
 const origin=el?.closest?.('.p-card')?.dataset;
 const span=origin?.span||'d';seen(id);
 await open('quick',{id,origin,span:['m5','h1','h6'].includes(span)?spanFor(byId[id],'d'):spanFor(byId[id],span),usd:S.amt})
 },
 'qv.amount':v=>{S.over.usd=+v},
 'qv.span':v=>{S.over.span=v}
});
export { usd, chainTag, lolPic, close };
