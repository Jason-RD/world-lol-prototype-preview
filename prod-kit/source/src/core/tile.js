import {FORMULA as F} from './config.js';
// One link over the entire graph and one independent cart control.
// Hover uses data-look. A touch always opens details unless it hits the plus.
import { S, root, ISL, href, lines } from './state.js';
import { hasLine, spark, changeOf, series, spanFor, fill, freshState, differs } from './chart.js';
import { isle,t,w,at,d,ico,go,esc,pic,pill,pct,SPAN,price,nm,names,act,actSig,actIsle,cls,each,usd } from './parts.js';
import {listingOn,landPool,lolFor,roomOn} from './money.js';
import {byId,big,coins,lolText} from './data.js';
import {holdingOf} from './who.js';
ISL.act={sig:actSig,html:id=>act(id)};
const windows={d:'24H',w:'7D',m:'30D',y:'1Y',m5:'5m',h1:'1H',h6:'6H'};
const short=['m5','h1','h6'];
const signed=(p,places=1)=>p==null?'—':(p>0?'+':p<0?'−':'')+Math.abs(p).toFixed(places);
const compact=x=>x==null?'—':big(x);
function mini(id){
 const c=byId[id],x=S.cart.find(l=>l.id===id),was=x?.usd||0;
 if(!c.sale||c.stock||c.counsel||globalThis.WRank9.blocked(c)||S.declines?.[id])return '';
 const room=roomOn(c,listingOn(c)),inc=Math.min(S.amt,Math.max(0,Math.floor(room??Infinity)-was));
 const msg=(inc?'Add '+usd(inc)+' to cart':'View cart limit')+' · '+c.sym+(inc&&c.bps?' · est. +'+lolText(lolFor(c,inc))+' LOL':'')+(x?' · '+usd(was)+' in cart':'');
 return '<button type="button" class="w-add p-plus'+(x?' in-bag':'')+'" data-testid="cart-add" '+go(inc?'add':'most',id)+' title="'+esc(msg)+'" aria-label="'+esc(msg)+'"><span aria-hidden="true">'+ico('plus')+'</span>'+(x?'<b>'+esc(usd(was))+'</b>':'')+'</button>';
}
ISL.mini={sig:id=>actSig(id)+':'+S.amt+':'+!!S.declines?.[id]+':'+listingOn(byId[id]),html:mini};
// Do not substitute the ranking model's guessed pace for a volume measurement.
const medians=new Map();
const pace=(c,s)=>s==='d'?c.x1:s==='w'?c.x7:c['pace_'+s];
export function deck(l,s='w'){
 const a=l.map(c=>({c,s:short.includes(s)?s:spanFor(c,s)}));
 const median=!a.slice(0,5).every(x=>Number.isFinite(pace(x.c,x.s)));
 const tags=['3× volume','2× volume','Heavy buying','Whales long','Volume rising'];
 const d=a.map(({c,s},i)=>{
  const p=short.includes(s)?c.intra?.[short.indexOf(s)]:changeOf(c,s),r=pace(c,s),n=c.buys+c.sells;
  const rank=!(p>0)?9:r>=F.cues.triple?0:r>=F.cues.double?1:s==='d'&&n>=F.cues.minTrades&&c.buys/n>=F.cues.heavy_buying?2:s==='d'&&globalThis.W?.whaleOf(c)?.window==='24h'&&globalThis.W.whaleOf(c).lean>=F.cues.whales_long?3:F.cues.enable_volume_rising&&r>=F.cues.volume_rising?4:9;
  return {median,rank,r,i,cue:tags[rank]}
 });
 d.slice(0,5).sort((a,b)=>a.rank-b.rank||(b.r||0)-(a.r||0)) .slice(F.cues.max_per_opening_five).forEach(x=>x.cue='');
 return d
}
function relative(c,span,p,median){
 const ratio=span==='d'?c.x1:span==='w'?c.x7:c['pace_'+span];
 if(!median&&Number.isFinite(ratio)&&ratio>=0)return ['Pace',ratio===0?'0×':ratio<.01?'<.01×':ratio>=1000?big(ratio,'')+'×':+ratio.toFixed(ratio<10?2:1)+'×'];
 if(median&&p==null)return ["vs mkt","—"];if(p==null)return ['Pace','—'];
 const i=short.indexOf(span);
 if(!medians.has(span)){
  const vals=coins.filter(o=>o.on&&!o.stock&&!o.pegged).map(o=>i<0?changeOf(o,span):o.intra?.[i]).filter(Number.isFinite).sort((a,b)=>a-b);
  if(vals.length)medians.set(span,(vals[vals.length>>1]+vals[(vals.length-1)>>1])/2);
 }
 const base=medians.get(span);
 if(base==null)return ['Pace','—'];
 const diff=p-base;
 return ['vs mkt',signed(diff,Math.abs(diff)<100?1:0)+'pt'];
}
let deferred=[];
function finishTiles(){
 const queue=deferred;
 deferred=[];
 const nodes=document.querySelectorAll('[data-tail]');
 for(const node of nodes){
  const pair=queue.find(x=>x[0].id===node.dataset.tail);
  if(pair){ const [c,o]=pair; node.outerHTML=tile(c,{...o,tail:false});queue.splice(queue.indexOf(pair),1) }
 }
}
export function tile(c,o={}){
 // Phone rails can show at most three cards. Commit offscreen links, prices
 // and cart buttons with the visible batch. Expand their SVGs before scrolling.
 if(S.look?.light&&o.tail&&c){
  const i=c.id;
  if(!deferred.length)requestAnimationFrame(finishTiles);
  deferred.push([c,o]);
  return `<article class="w-tile p-card w-paint--${c.paint}" data-coin="${i}" data-tail="${i}" data-k="t-${i}"><a href="${href('coin/'+i)}">${esc(c.sym)} · ${price(c.px)}</a>${mini(i)}</article>`
 }
 const wanted=o.span||'w',i=short.indexOf(wanted),isShort=i>=0&&c.intra?.[i]!=null;
 const span=isShort?wanted:spanFor(c,i<0?wanted:'d');
 const label=windows[span],p=isShort?c.intra[i]:changeOf(c,span);
 const net=listingOn(c),pool=landPool(c,net),now=c.px,prev=p!=null&&p>-100&&now>0?now/(1+p/100):null;
 const before=prev==null?'':price(prev),px=price(now),delta=signed(p,Math.abs(p)<1?2:1)+(p==null?'':'%');
 const direction=p==null||p===0?'flat':p>0?'up':'down',opt={top:38,bot:78,end:97,max:96,dir:direction};
 let picture,paired=false;
 if(isShort||c.line&&prev!=null&&!hasLine(c,span)){
  const fine=c.intra?.[3],data=i>0&&fine?fine.slice(i===1?-(fine.length-1)/6-1:0):[prev,now];
  paired=data.length===2;
  picture=paired?`<svg class="w-spark s-points" viewBox="0 0 100 100" preserveAspectRatio="none" aria-label="2 prices"><circle cx="6" cy="${p>0?72:47}" r="1.8"/><circle cx="94" cy="${p>0?47:72}" r="1.8"/></svg>`:fill(data.map((v,j)=>[j/(data.length-1),v]),{...opt,cls:paired?'two-prices':''});
 }else picture=spark(c,span,opt);
 const quote=isShort?c['usd_'+span]:c.vol,volLabel=isShort?'Vol '+label:'Vol 24h';
 const metrics=[[volLabel,compact(quote)],['Pool',(pool?'~':'')+compact(pool)],relative(c,span,p,o.median)];
 const name=nm(c),sym=c.sym,h=holdingOf(c.id),extra=h&&h.usd>=1?'Held '+usd(Math.round(h.usd)):name;
 const title=name+' · '+px+' · '+label+' '+delta+(before?' · from ≈'+before:'')+(paired?' · two endpoints':'')+(net?' · '+(net==='bnb'?'BNB Chain':net):'');
 const url=(c.pt?'perps/tokens/'+sym:'coin/'+c.id);
 return `<article class="w-tile p-card w-paint--${c.paint}" data-coin="${c.id}" data-k="t-${c.id}" data-cue="${o.cue||''}" data-span="${span}" data-move="${p??''}" data-testid="coin-card">
 ${picture}<a class="w-tile__look" aria-keyshortcuts="Space" href="${href(url)}" data-look="${c.id}" title="${esc(title)}" aria-label="Learn more about ${esc(title)}"></a>
 <div class="p-id">${pic(c,32,{on:net})}<div class="p-idtext"><h3 class="${sym.length>7?'small':''}">${esc(sym)}</h3><span class="s-caption"><span>${esc(o.cue||sym.length<=2?name:extra)}</span>${o.cue?`<b class="s-cue ${sym.length<=2?'s-short':''}">${o.cue}</b>`:''}</span></div></div>
 <button class="q-look" aria-label="Quick look" ${go('qv.open',c.id)}>Quick look</button>${isle('mini',c.id,mini(c.id),'div','p-buy')}
 <div class="p-quote"><span class="p-price" data-testid="tile-price" data-digits="${px.length>12?'xl':px.length>=10?'l':px.length>7?'m':''}">${esc(px)}</span><strong class="p-change ${direction}" data-testid="tile-change">${delta}</strong></div>
 <div class="p-window"><span>${label}</span>${before?'<small>from '+esc(before)+'</small>':''}${paired?'<i>2 prices</i>':''}</div>
 <dl class="p-stats">${metrics.map(([key,value])=>'<div><dt>'+key+'</dt><dd class="'+(value.length>7?'tight':'')+'">'+esc(value)+'</dd></div>').join('')}</dl></article>`;
}
export const bones = (n = 6) => `<div class="w-bones" aria-hidden="true">${'<i></i>'.repeat(n)}</div>`;
/** the small tile of the hero: one tap puts the coin in the cart */
export function tapTile(c) {
  const x = S.cart.find((l) => l.id === c.id);
  return `<button type="button" class="w-tap w-paint--${c.paint}${x ? ' is-on' : ''}" ${go(x ? 'drop' : 'add', c.id)} aria-pressed="${!!x}" data-coin="${c.id}" ${at('aria-label', x ? 'tap.off|{sym} {p}. {name} is in your cart. Tap to take it out' : 'tap.on|{sym} {p}. Add {name} to the cart', { sym: c.sym, p: pct(c.d7).text + ' ' + t(SPAN.w), name: nm(c) })}>${spark(c, spanFor(c, 'w'), { top: 34, bot: 61, end: 96, max: 34 })}<span class="w-tap__top">${pic(c, 40, { now: 1 })}<span class="w-tap__mark">${ico(x ? 'check' : 'plus')}</span></span><span class="w-tap__foot"><b>${esc(c.sym)}</b>${pill(c.d7, t(SPAN.w))}</span></button>`;
}
/** one row of a list: search results, the cart sheet, tables */
export function line(c, o = {}) {
  return `<li class="w-line w-paint--${c.paint}" data-coin="${c.id}" data-k="l-${c.id}"><a class="w-line__go" href="${href('coin/' + c.id)}">${pic(c, 40, { on: listingOn(c) })}<span class="w-line__who">${names(c)}</span><span class="w-line__chart">${spark(c, spanFor(c, o.span || 'w'), { small: 1, top: 14, bot: 82, end: 96, max: 34 })}</span><span class="w-line__px"><b>${esc(price(c.px))}</b>${pill(changeOf(c, spanFor(c, o.span || 'w')), t(SPAN[spanFor(c, o.span || 'w')]))}</span></a>${o.act === false ? '' : actIsle(c.id, 'w-act--line')}</li>`;
}
export { series, lines, byId, each, cls, root };
