// Paper-only presentation and fill ranking. The live adapter must supply approved prize tiers.
import {escapeText as e} from './storefront.js';
export const sampleTraders=[
 ['Solana whale','sol-demo-whale',[3500,2400,1100]],
 ['WIF whale','wif-demo-whale',[900,450,700]],
 ['PUMP trader','pump-demo-insider',[140,180]]
].map(([name,key,fills])=>({name,address:'demo-'+key,chain:'solana',fills}));
const fmt=(n,d=2)=>n.toLocaleString('en-US',{maximumFractionDigits:d});
export function traderBoard(peers,tiers){
 const seen=new Set();
 return peers.map(p=>{
  const key=p.chain+'/'+p.address;
  if(!/^[\w-]+\/[\w-]+$/.test(key)||seen.has(key)||!p.fills.every(x=>Number.isFinite(x)&&x>0))throw Error('Invalid trader or fill');
  seen.add(key);
  return {...p,href:'#/wallet/'+key,volume:p.fills.reduce((a,b)=>a+b,0)}
 }).sort((a,b)=>b.volume-a.volume||a.href.localeCompare(b.href)).map((p,i)=>({...p,rank:i+1,prize:p.volume?(tiers[i]??0):0}))
}
export function rankPanel(fills,peers=sampleTraders,tiers=[]){
 const board=traderBoard([...peers,{name:'You',mine:true,address:'demo-paper',chain:'solana',fills}],tiers);
 return `<section class="rank15"><header><small>DEMO · PAPER FILLS</small><h2>Paper activity</h2>
 <p>Ranked by filled dollar volume, including closes. Your rank updates with each practice fill. Other profiles are samples.</p>
 <div class="practiceTiers">${tiers.map((x,i)=>`<div>#${i+1}<b>${fmt(x)} LOL</b></div>`).join('')}</div><small>No payout. Paper volume never enters the weekly contest.</small></header>
 <ol aria-live="polite">${board.map(p=>`<li><a href="${p.href}" ${p.mine?'data-mine15':''}><strong>${p.volume?p.rank:'–'}</strong><span>${e(p.name)} ↗<small>${p.fills.length} fill${p.fills.length===1?'':'s'}</small></span><span>$${fmt(p.volume)}<small>${p.prize?fmt(p.prize)+' LOL':'Outside tiers'}</small></span></a></li>`).join('')}</ol><a class="trade15" href="#/perps/BTC">Practice on BTC →</a></section>`
}
export function pressure(long,short){
 return [long,short].every(x=>Number.isFinite(x)&&x>=0)&&long+short>0?100*long/(long+short):null
}
export function pressurePanel(markets,stock=false,count=6){
 const list=markets.filter(x=>x.stock===stock).sort((a,b)=>b.long+b.short-a.long-a.short);
 const usd=n=>'$'+Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(n);
 return `<section class="pressure15"><h2>Whale pressure</h2><p>Hyperliquid · Open positions by dollars</p><nav>${[false,true].map(v=>`<a href="#/perps?tab=leaders&sector=${v?'stock':'crypto'}" aria-current="${v===stock}">${v?'Stocks · view only':'Crypto'}</a>`).join('')}</nav>${list.slice(0,count).map(x=>{
 const pct=pressure(x.long,x.short);
 return `<a class="bar15" href="#/perps/${encodeURIComponent(x.id)}"><strong>${e(x.sym)} ↗</strong>${pct===null?'No positions recorded':`<span>${fmt(pct,1)}% long</span><i><u style="width:${pct}%"></u></i><small>${usd(x.long)} long</small><small>${usd(x.short)} short</small>`}</a>`
 }).join('')}${count<list.length?`<a class="more15" href="#/perps?tab=leaders&sector=${stock?'stock':'crypto'}&all=1">All ${list.length} markets ↓</a>`:''}</section>`
}
export const boundLev=(n,max)=>Math.min(Math.max(1,Math.floor(max)||1),Math.max(1,Math.floor(+n)||1));
export function sizePreset(cash,pct){
 if(!Number.isFinite(cash)||cash<0||![5,10,25].includes(pct))throw Error('Invalid margin preset');
 return Math.floor(cash*pct/100)
}
export function quickControls({lev,max,value,reward,risk,off,action}){
 return `<section class="quick15"><label><b>${lev}×</b><input aria-label="Leverage" type="range" min="1" max="${max}" step="1" value="${lev}" data-in="px.lev"><small>${max}×</small></label>
 <div>${[5,10,25].map(n=>`<button ${action('px.percent',n)}>${n}%</button>`).join('')}<small>of free cash</small></div>
 <div class="estimate15"><span>Size <b>$${fmt(value)}</b></span><span>Up to <b>+${fmt(reward)} LOL</b></span></div>
 <small class="risk15">${e(risk)}</small>${off?'':`<div class="fire15">${[-1,1].map(side=>`<button ${action('px.fast',side)}>${side===1?'Long':'Short'} · 1 tap</button>`).join('')}</div><small>Paper only · Uses your TP/SL. Opposite side flips position.</small>`}</section>`
}
