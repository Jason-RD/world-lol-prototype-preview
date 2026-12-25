import config from '../../../ai-formula/storefront-formula-v1.1.json';
import {buildRows,navRows} from '../../../prod-kit/formula-engine.js';
const W=window.W,{S,pic,esc,go,byId}=W;
const key=page=>'wl.program.14.'+page;
function read(page){try{return JSON.parse(localStorage.getItem(key(page))||'[]')}catch{return []}}
const range=t=>new Date(t).toISOString().slice(5,16).replace('T',' ');
const span={'1h':'h1','24h':'d','7d':'w','30d':'m'};
const asOf=()=>Math.floor(WD.ptok.at/36e5)*36e5;
function time(page){
 if(page==='ptoks')return ({w:'7d',m:'30d'})[S.ptSpan]||'24h';
 const value=S.times[page==='home'?W.lensCat()||page:page];
 if(W.isMeme(page))return value===1?'1h':'24h';
 return ['24h','7d','30d','1h'][value]||({d:'24h',w:'7d',m:'30d'})[W.FORMULA.shelves.periods[page]]||'24h'
}
function generate(page,window,order=read(page)){
 const p=P13.plan.profile,preferred=P13.plan.perpTokenUpsell?.token;
 if(page==='ptoks')return S.restricted||!WD.ptok?[]:navRows(W.ptoks.filter(c=>c.sale).map(c=>({...c,h:WD.ptok.t[c.sym]?.h||[]})),config,{window,order,preferred,asOf:asOf()});
 const list=W.scope(page).filter(c=>!WRank9.blocked(c)&&!S.declines[c.id]&&c.line)
 .map(c=>({...c,identity:c.stock?W.stockKey(c):c.sym.toUpperCase()}));
 const favorites=P13.sniper()?['buy','turn','busy','speed']:p.btcUsd>=120?['size','pool','depth']:p.homeChain?['venues','flow']:['flow','up'];
 return buildRows(list,config,{window,order,owned:list.filter(c=>P13.owns(c)).map(c=>c.identity),
 profile:{...p,interests:P13.plan.recommendedTokens.slice(0,3).flatMap(x=>byId[x.id]?.cats||[]),favorites}})
}
const labels={volume:'Trading volume',change:'Price change',abs:'Absolute price change',pool:'Pool size',pace:'Pace, capped at 4×',turnover:'Volume / market cap',flow:'Buy share of swaps · 24H',trades:'Swaps · 24H',ticket:'Average swap · 24H',depth:'Pool / volume',venues:'Venues',holders:'Holders',age:'Pool age in days',mcap:'Market cap',d1:'Change · 24H',d7:'Change · 7D',d30:'Change · 30D',gap:'Absolute gap · points',backing:'Pool / market cap',trend:'Absolute gap · points',fdv:'Diluted value',chains:'Chains'};
function show(n,k){
 if(['volume','pool','ticket','mcap','fdv'].includes(k))return W.big(n);
 if(['d1','d7','d30','change','abs','flow','backing','turnover'].includes(k))return (n*(['flow','backing','turnover'].includes(k)?100:1)).toLocaleString('en-US',{maximumFractionDigits:2})+'%';
 return n.toLocaleString('en-US',{maximumFractionDigits:2})+(['pace','depth'].includes(k)?'×':'')
}
function renderRow(el,r){
 if(!el.isConnected||!r)return;
 const pane=el.closest('wl-signals'),perp=pane.dataset.page==='ptoks',win=pane.window;
 const l=r.items.map(x=>byId[x.id]),s=span[win],deck=perp?[]:W.deck(l,s);
 const cards=r.items.map((x,i)=>{
  const c=l[i];
  if(perp){
   const d=x.points,lo=Math.min(...d.map(q=>q[1])),hi=Math.max(...d.map(q=>q[1]));
   const path=d.map(([t,v],j)=>(j&&t-d[j-1][0]===36e5?'L':'M')+(162*(t-r.from)/(r.to-r.from)).toFixed(1)+' '+(hi===lo?21:39-36*(v-lo)/(hi-lo)).toFixed(1)).join('');
   return `<article class="f-nav"><a href="#/perps/tokens/${c.sym}">${pic(c,28)} <b>${c.sym} <small>${c.lev}× ${c.side===1?'long':'short'}</small></b>
   <svg viewBox="0 0 162 42" aria-label="Hourly NAV"><path d="${path}" fill="none" stroke="currentColor" stroke-width="2.5"/></svg><strong>${x.signal.toFixed(2)}%</strong></a>
   <button aria-label="Add ${c.sym}" ${go('add',c.id)}>+</button></article>`
  }
  const view=s==='h1'&&c.intra?.[1]==null?'d':s;
  return `<div class="f-item"><small>${esc(show(x.signal,r.key))}${x.reference!==win?' · 24H vol':''}</small>${W.tile(c,{...deck[i],span:view})}</div>`
 }).join('');
 el.querySelector('.f-content').innerHTML=W.track(cards);
 el.classList.add('f-loaded')
}
const watch=new IntersectionObserver(es=>{for(const {target,isIntersecting} of es)if(isIntersecting){watch.unobserve(target);renderRow(target,target.row)}},{rootMargin:'360px'});
function move(el,src,at){
 const list=el.rows;if(at<0||at>=list.length||src===at||src<0)return;
 const box=el.querySelector('.f-stack'),node=box.children[src];
 list.splice(at,0,...list.splice(src,1));box.insertBefore(node,box.children[at+Number(at>src)]||null);
 el.order=list.map(r=>r.id);try{localStorage.setItem(key(el.dataset.page),JSON.stringify(el.order))}catch{}
 el.querySelector('output').textContent=list[at].title+' · row '+(at+1);
 index(box)
}
function index(box){[...box.children].forEach((n,i)=>{
 n.querySelector('[data-step="-1"]').disabled=i===0;
 n.querySelector('[data-step="1"]').disabled=i===box.children.length-1
})}
function paint(el){
 const page=el.dataset.page,pt=page==='ptoks',win=el.window;
 const rows=el.rows=generate(page,win,el.order);
 for(const old of el.querySelectorAll('.f-row'))watch.unobserve(old);
 el.innerHTML=`<div class="f-heading"><div><h2>${pt?'Inside the vaults':'Explore the market'}</h2><p>${pt?'Hourly NAV · UTC · Dec 25 vault size. Trading volume unavailable.':'Ranked by activity and price moves · Dec 23. Card labels show the available period.'}</p></div>
 <div class="f-times">${Object.keys(span).map(x=>`<button data-win="${x}" aria-pressed="${win===x}">${x.toUpperCase()}</button>`).join('')}<button data-reset>Reset order</button></div></div>
 <output aria-live="polite">${rows.length} rows · Drag or use the arrows</output><div class="f-stack"></div>`;
 const box=el.lastElementChild;
 rows.forEach((r,i)=>{
  const node=document.createElement('section');node.className='f-row';node.dataset.row=r.id;node.row=r;
  node.innerHTML=`<header><button draggable="true" class="f-grip" aria-label="Move ${r.title} with arrow keys">⠿</button><div><h3>${r.title}</h3><small>${pt?range(r.from)+' to '+range(r.to):labels[r.key]} · ${win.toUpperCase()}</small></div><button data-step="-1" aria-label="Move ${r.title} up">↑</button><button data-step="1" aria-label="Move ${r.title} down">↓</button></header><div class="f-content"></div>`;
  box.append(node);if(i<2)renderRow(node,r);else watch.observe(node)
 });
 index(box)
}
function bind(el){
 el.order=read(el.dataset.page);
 function pos(node){return [...el.querySelectorAll('.f-row')].indexOf(node.closest('.f-row'))}
 el.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.win){el.window=b.dataset.win;paint(el)}
  if(b.hasAttribute('data-reset')){el.order=[];try{localStorage.removeItem(key(el.dataset.page))}catch{}paint(el)}
  if(b.dataset.step){const i=pos(b);move(el,i,i+Number(b.dataset.step))}
 };
 el.onkeydown=e=>{if(e.target.matches('.f-grip')&&['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();const i=pos(e.target);move(el,i,i+(e.key==='ArrowDown'?1:-1));e.target.focus()}};
 el.ondragstart=e=>{if(e.target.matches('.f-grip')){el.drag=pos(e.target);e.dataTransfer.setData('text/plain',String(el.drag))}};
 el.ondragover=e=>{if(el.drag!=null)e.preventDefault()};
 el.ondrop=e=>{if(el.drag!=null){e.preventDefault();move(el,el.drag,pos(e.target));el.drag=null}};
 el.ondragend=()=>el.drag=null
}
function update(el){
 if(!el.order)bind(el);
 const stamp=[P13.version,S.lens,time(el.dataset.page),S.restricted].join('/');
 if(stamp!==el.stamp){el.stamp=stamp;el.window=time(el.dataset.page);el.sig=''}
 const sig=JSON.stringify([S.amt,S.cart,S.declines,S.land,!!WD.l1]);
 if(el.sig===sig)return;el.sig=sig;
 // Work below the fold stays out of the wallet click and layout.
 cancelAnimationFrame(el.job);
 el.job=requestAnimationFrame(()=>{if(el.isConnected)paint(el)})
}
globalThis.Explore14={generate,update,config};
