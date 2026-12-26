import {FORMULA as F} from './config.js';
// One persisted shopping view across the store. Only the measured discovery fields ship here.
import {coins,byId,CHAIN,big,price,nm} from './data.js';
import {S,ACT,draw,need,ISL,visit,href,save} from './state.js';
import {esc,t,go,ico,isle} from './h.js';
import {breakout} from './breakouts.js';
import {tile,deck} from './tile.js';
import {catOf,lensCat} from './rules.js';
import {fit,listingOn,shelfLand,landPool} from './money.js';
import observations from '../../gen/pulse.json' with {type:'json'};
coins.forEach((c,i)=>{let [x1,x7,v1,v7,v30]=observations[i]||[]; Object.assign(c,{x1,x7,v1,v7,v30})});
export const isMeme=k=> k==='memes'||k==='solana-memes'||k==='home'&&(S.lens==='memes'||globalThis.P13?.sniper());
export const scope=k=>coins.filter(c=>k==='home'?c.px!=null&&c.id!=='test-3'&&!c.stock&&(!lensCat()||c.cats.includes(lensCat())):c.cats.includes(k)&&(k==='stocks'||!c.stock)&&c.px!=null&&c.id!=='test-3');
const label=['Chart Tiles','Full Data Table','Mini-Block Rows'];
const svg=['<path d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"/>','<path d="M2 4h20v3H2zm0 6h20v3H2zm0 6h20v3H2z"/>','<path d="M2 4h8v7H2zm10 0h10v7H12zM2 13h8v7H2zm10 0h10v7H12z"/>'];
export const views=()=>'<div class="p-switch" role="group" aria-label="Display mode">'+label.map((s,i)=>`<button ${go('display',i)} aria-label="${s}" title="${s}" aria-pressed="${i===S.display}"><svg viewBox="0 0 24 24" aria-hidden="true">${svg[i]}</svg><span>${['Charts','Table','Blocks'][i]}</span></button>`).join('')+'</div>';
const links=()=>'<nav class="p-jump"><a href="#/research">Market share</a><a href="#/research/scan">Improving</a><a href="#/research/pairs">A vs B</a><a href="#/launch">Launchpads</a><a href="#/guide">Guides</a></nav>';
export const homeSpan=()=>isMeme('home')?['m5','h1','h6','d'][S.times[lensCat()||'home']??3]:['d','w','m','h1'][S.times[lensCat()||'home']||0];
const periods=k=>isMeme(k)?['5m','1h','6h','24h']:k==='home'&&!S.lens?['24H','7D','30D','1h']:['24H','7D','30D'];
export function pulse(k){
 const page=k==='home'&&lensCat()||k, meme=isMeme(k);
 const title=page==='home'?'Market':t(catOf(page)[0]);
 const a=page==='stablecoins'?[]:periods(k),idx=(S.times[page]??(meme?3:Math.max(0,['d','w','m'].indexOf(F.shelves.periods[page]))))%(a.length||1);
 const span=meme?['m5','h1','h6','d'][idx]:['d','w','m','h1'][idx];
 const {list,chain,kinds}=S.display?{list:[],kinds:[]}:breakout(k==='home'&&globalThis.P13?.sniper()?'memes':page,coins,!meme&&idx===3?0:idx),head=list[0];
 if(!meme&&idx===3&&!S.display){const ranked=coins.filter(c=>c.intra?.[1]!=null&&c.sale&&!c.pegged&&!c.stock&&!c.backed&&!c.oddv&&!S.declines[c.id]&&c.pool>1e6&&c.usd_h1>1000&&!globalThis.WRank9?.blocked(c)&&c.intra[1]>0&&c.intra[3]?.length>7).sort((a,b)=>b.usd_h1*b.intra[1]-a.usd_h1*a.intra[1]);list.splice(0,list.length,...ranked.slice(0,5))}
 const low=page==='home'&&idx===0&&!(head?.d1>=1);
 const order=page==='stablecoins'?'Liquid USD':low?'Largest today':meme&&idx===3?'Meme movers':page==='stocks'?'Not for sale yet':
  (meme||idx!==0)?(kinds[0]==='mover'?a[idx]+' volume':'24h volume leaders'):page==='home'?'Breakouts today':page==='rwa'?'Gold first':'Leaders & movers';
 const action=meme?'<a class="p-sample" href="#/launch">Launchpads →</a>':'';
 const tabs=a.length?`<div class="p-time" role="group" aria-label="Opening timeframe">${a.map((s,i)=>`<button ${go('pulse',k+':'+i)} aria-pressed="${idx===i}">${s}</button>`).join('')}</div>`:'';
 const controls=`${page==="home"?globalThis.P13?.confirmation?.()||"":""}<div class="p-top" data-k="market-controls"><div class="p-brand"><h1>${esc(title)}${page==="home"&&globalThis.P13?.tag?.()?`<small class="tag15">${esc(P13.tag())}</small>`:""}</h1><span>Dec 23</span></div>${tabs}
 <button type="button" class="p-option" ${go('chartOptions',page)} aria-haspopup="dialog" aria-label="Chart settings and ranking" title="Chart settings and ranking">${ico('filter')}<span>${order}</span><b>Each tap adds $${S.amt}</b></button>
 ${views()}${action}</div>`;
 const after=links();
 if(S.display)return controls+(globalThis.WMarket?globalThis.WMarket.board(k,scope(k)):'')+after;
 if(!list.length)return controls+'<p>No matches for this selection.</p>'+after;
 const opts=deck(list.slice(0,5),span);return controls+`<section class="${span==='m5'?'p-activity':'p-picks'}" aria-label="${span==='m5'?'5m activity · two recorded prices':esc(order)}" data-count="${Math.min(5,list.length)}" data-k="lead-${page}-${idx}-${head.id}">${list.slice(0,5).map((c,i)=>tile(c,{...opts[i],opening:page,span,tail:i>=3})).join('')}</section>`+after+(k!=='home'&&globalThis.SH?globalThis.SH.aisle(k,list,span):'');
}
export const front=k=>isle('pulse',k,pulse(k));
ISL.pulse={sig:k=>JSON.stringify([k,S.display&&S.look.light,S.amt,S.declines,S.times,S.display,S.lens,S.who,S.wallet?.accounts,S.cart,S.land,S.recent.length,S.market,!!globalThis.SH,S.restricted,globalThis.WD.l1?1:0,globalThis.WD.m?1:0,!!globalThis.WMarket]),html:pulse};
ACT.display=async a=>{if(+a)await need('js/market');S.display=+a;draw(true)};
ACT.pulse=async a=>{let [k,i]=a.split(':');if(isMeme(k)||+i===3)await need('js/market');S.times[k==='home'&&lensCat()||k]=+i;draw(true)};
ACT.direct=(a)=>{let [id,n]=a.split(':'),c=byId[id];if(!c?.sale||globalThis.WRank9.blocked(c)||S.declines?.[id]){ACT.whynot(id);return}if(!S.heldCart)S.heldCart=S.cart;if(listingOn(c))S.land={...S.land,[id]:shelfLand(c)};S.cart=[{id,usd:fit(c,+n||S.amt)}];S.fresh=null;S.over=null;S.payPlan={};S.mode='now';save();visit('checkout')};
ACT.resumeCart=()=>{if(S.splitDraft){Object.assign(S,S.splitDraft);S.splitDraft=null;}if(S.savedMode){S.mode=S.savedMode;delete S.savedMode}if(S.heldCart)S.cart=S.heldCart;S.heldCart=null;S.payPlan={};save();visit('cart')};
