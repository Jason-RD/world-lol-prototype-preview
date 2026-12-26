import marks from '../../gen/marks.json';
import {position} from '../../../prod-kit/position.js';
const W=window.W,{S,esc,ptoks}=W;
const active=ptoks.filter(x=>x.sale);
const labels={'1D':'24H','7D':'7D','30D':'30D',sinceSep30:'Sep 30 – Dec 25'};
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
const bars=(choices,field,val)=>choices.map(([k,v])=>`<button type="button" data-simkey="${field}" data-val="${k}" aria-pressed="${val===k}">${v}</button>`).join('');
function panel(sym){
 if(S.restricted||sym&&!active.some(c=>sym===c.sym))return '';
 const context=S.route.name+'/'+(sym||'')+'/'+S.who;
 if(S.look.calc?.context!==context)S.look.calc={context,sym:sym||'VOL',basis:'cash',amount:S.amt||100,fraction:'0.5',span:'1D'};
 const a=S.look.calc,cap=W.maxOf(active.find(x=>x.sym===a.sym));
 if(a.basis==='cash')a.amount=Math.min(cap,+a.amount);
 return `<section class="sim14"><div class="sim-inputs"><small>ENSEMBLE  /  DEMO</small><h2>Position &amp; Hedge Simulator</h2>
 <label>Perp Token<select aria-label="Simulation token" id="sim-token">${active.map(c=>`<option value="${c.sym}" ${c.sym===a.sym?'selected':''}>${c.sym} · ${c.exposure}</option>`).join('')}</select></label>
 <div class="sim-rail">${bars([['cash','Token amount'],['btc','BTC holding']], 'basis',a.basis)}</div>
 <label>${a.basis==='cash'?'Amount to model':'BTC value'} in USD<input id="sim-cash" inputmode="decimal" type="number" step="0.01" min=".01" max="${a.basis==='cash'?cap:1e9}"  value="${esc(String(a.amount))}"></label>
 <div class="sim-rail">${bars([...new Set((P13.amounts()||[10,25,50]).map(v=>a.basis==='cash'?Math.min(v,cap):v))].filter(v=>v>0).map(n=>[String(n),'$'+n.toLocaleString('en-US')]),'amount',String(a.amount))}
 ${a.basis==='btc'&&P13.plan.profile.btcUsd>0?`<button data-simkey="amount" data-val="${P13.plan.profile.btcUsd.toFixed(2)}">My BTC</button>`:''}</div>
 ${a.basis==='btc'?`<p>BTC exposure to model</p><div class="sim-rail">${bars([['0.25','25%'],['0.5','50%'],['1','100%']],'fraction',a.fraction)}</div>`:''}</div>
 <div class="sim-report"><small>Starting NAV per share · USD</small><div class="sim-rail windows19">${bars(Object.entries(labels).map(([k,v])=>[k,(k==='sinceSep30'?'Sep 30':v)+'<b>'+(marks[a.sym]?.[k]?.baselineNavPerShareUsd?.toFixed(4)??'—')+'</b>']),'span',a.span)}</div>
 <div class="sim-result" aria-live="polite">${result(a)}</div></div></section>`
}
function result(a){
 const c=active.find(c=>c.sym===a.sym),w=marks[a.sym]?.[a.span];
 let r;
 try{r=position({token:c,marks:w,basis:a.basis,amount:+a.amount,fraction:+a.fraction})}catch(e){return '<p>'+esc(e.message)+'</p>'}
 if(!r||+a.amount<.01)return '<p>Check the amount or select a window with recorded marks.</p>';
 const points=(WD.ptok?.t[c.sym]?.h||[]).filter(([t])=>t>=Date.parse(w.baselineIso)-36e5&&t<=Date.parse(w.endIso));
 if(points.length<2)return '<p>No recorded series for this window.</p>';
 const low=Math.min(...points.map(x=>x[1])),high=Math.max(...points.map(x=>x[1])),first=points[0][0],length=points.at(-1)[0]-first;
 const line=points.map(([t,v],i)=>((i&&t-points[i-1][0]===36e5)?'L':'M')+(536*(t-first)/length+2).toFixed(1)+' '+(high===low?53:100-95*(v-low)/(high-low)).toFixed(1)).join('');
 const day=s=>new Date(s).toLocaleString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
 return `<div class="sim-value"><h3>${c.sym} · NAV</h3><b>$${w.endNavPerShareUsd}</b></div>
 <svg role="img" aria-label="${c.sym} NAV · ${points.length} hourly observations" viewBox="0 0 540 106" preserveAspectRatio="none"><path d="${line}" fill="none" stroke="currentColor" stroke-width="2.6" vector-effect="non-scaling-stroke"/></svg>
 <div class="sim-value"><span>${day(w.baselineIso)} · $${w.baselineNavPerShareUsd.toFixed(4)}</span><span>${day(w.endIso)} · $${w.endNavPerShareUsd.toFixed(4)}</span></div>
 <dl>${[['Starting amount',money(r.principal)],['Dec 25 mark',money(r.marked)],['BTC exposure',money(r.btc)],[a.basis==='btc'?'Net BTC exposure':'Total exposure',money(r.offset??r.notional)]].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <p>${r.capped?'This example stops at 10% of the Dec 25 Ensemble vault, rounded down to $10. ':''}${c.side===1?'Long adds BTC exposure.':'Short offsets some BTC exposure.'} BTC is ${Math.round(r.weight*100)}% of this basket. ${r.weight!==1?'Other assets can move differently.':''} Exposure uses the starting target. Daily resets can erode value even if prices recover. This can go to zero.</p>
 <small>Hourly NAV · gaps left open. Historical marks exclude entry, exit and routing costs. ${r.principal<10?'Below the $10 deposit minimum.':''}</small>
 <a href="#/perps/tokens/${c.sym}">${S.route.args?.[0]===c.sym?'Back to '+c.sym+' details':'View '+c.sym+' details'} ›</a>`
}
document.addEventListener('input',e=>{
 if(e.target.id!=='sim-cash')return;
 const a=S.look.calc;if(+e.target.value>+e.target.max)e.target.value=e.target.max;a.amount=e.target.value;
 const panel=e.target.closest('.sim14');
 panel.querySelector('.sim-result').innerHTML=result(a);
 panel.querySelectorAll('[data-simkey=amount]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.val===+a.amount))
});
function refresh(el,key,v){
 const a=S.look.calc;
 if(!a)return;
 a[key]=v;
 const root=el.closest('.sim14');
 W.morph(root,panel(S.route.name==='ptok'?S.route.args[0]:null).replace(/^<section class="sim14">|<\/section>$/g,''))
}
document.addEventListener('change',e=>{if(e.target.id==='sim-token')refresh(e.target,'sym',e.target.value)});
document.addEventListener('click',e=>{
 const button=e.target.closest('.sim14 button[data-simkey]');if(button)refresh(button,button.dataset.simkey,button.dataset.val)
});
globalThis.Sim14={panel,position}
