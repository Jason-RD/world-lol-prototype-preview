// Standalone editorial reader. It never creates comparison selections on a shopping card.
import {S,ACT,VIEW,byId,coins,whaleOf,pic,go,esc,t,CATS,big,price,visit,scope} from '../core/api.js';
import snapshot from '../../gen/insights.json';
const {groups,pairs}=snapshot,fields=Object.keys(groups),tabs=[['share','Market share'],['pairs','A vs B'],['scan','Improving'],['winners','Winners'],['rank','Category rankings']];
const known=x=>Number.isFinite(x),num=x=>known(x)?big(x):'—',pc=x=>known(x)?(100*x).toFixed(2)+'%':'—';
function resolve(sym){
 let l=coins.filter(c=>c.sym.toUpperCase()===String(sym).toUpperCase());
 return l.length===1?l[0]:null
}
const nam=(c,name)=>c?`<a href="#/coin/${c.id}">${pic(c,32)} ${esc(name||c.sym)}</a>`:`<b>${esc(name||'No matching listing')}</b>`;
const bar=v=>`<div class="m-bar"><i style="width:${Math.max(0,Math.min(100,v*100))}%"></i></div>`;
const item=(k,v)=>`<div class="m-detail"><small>${esc(k)}</small><b>${v}</b></div>`;
const select=(a,l,k)=>`<select class="m-pick" data-on="${a}" aria-label="Choose ${a.split('.')[1]}">${l.map((x,i)=>`<option value="${i}" ${i===k?'selected':''}>${esc(x)}</option>`).join('')}</select>`;
function shares(index){
 const key=fields[index]||fields[0],row=groups[key],metric=row[0][2],coin=key.endsWith('· coins'),sum=row.reduce((a,x)=>a+(x[4]||0),0);
 return `<div class="m-panel"><p class="m-kicker">21 protocol fields · 15 coin categories</p>${select('rs.field',fields,index)}<h2>${esc(key)} · ${esc(metric)}</h2><p>${esc(row[0][0])} leads the displayed group at ${pc(row[0][4])}. ${coin?'The denominator is the displayed cohort only.':'Shares use the field total reported by DefiLlama. A protocol and a token can represent different things.'}</p>
 ${row.map(([name,symbol,,value,share,fees,chg],i)=>`<div class="m-entry"><div style="flex:1;min-width:180px"><div class="m-barhead">${nam(resolve(symbol),name)}<b>${pc(share)}</b></div>${bar(share||0)}</div><div><b>${num(value)}</b><small> · 30D move ${pc(chg)}</small></div></div>`).join('')}${!coin&&sum<.999?item('Other entities',pc(1-sum)):''}</div>`
}
function pair(i){
 const x=pairs[i]||pairs[0];let a=resolve(x[2]),b=resolve(x[3]);
 return `<section class="m-panel"><small>398 editorial pairs · ${esc(x[1])}</small>${select('rs.pair',pairs.map(r=>r[0]),i)}<h2>${esc(x[0])}</h2><p>${known(x[4])&&known(x[5])&&x[4]&&x[5]?esc(x[x[4]>=x[5]?2:3])+' has '+(Math.max(x[4],x[5])/Math.min(x[4],x[5])).toFixed(2)+'× the circulating market cap of '+esc(x[x[4]>=x[5]?3:2])+' in this snapshot.':'The size relationship is unavailable.'} Protocol TVL, fee revenue and token market cap measure different things.</p></section><div class="m-guides">${[a,b].map((c,j)=>{let z=c&&whaleOf(c);return `<article class="m-panel"><h2>${nam(c,x[j+2])}</h2>${item('Market cap',num(x[4+j]))}${item('Volume · 24h',num(c?.vol))}${item('Tracked liquidity',num(c?.pool))}${item('Protocol TVL',num(c?.tvl))}${item('Fees · 30D',num(c?.fees30))}${item('Whales long by dollars',pc(z?.sum?z.long/z.sum:null))}${item('Weekly pool pace',c?.x7?c.x7.toFixed(2)+'×':'—')}${!c?'<small>Unresolved listing · no shopping link</small>':''}</article>`}).join('')}</div>`
}
const measurements=[['Volume · 1D vs previous 7D',c=>c.x1],['Volume · 7D vs previous 30D',c=>c.x7],['Fees · 7D vs prior 23D',c=>c.fees7>0&&c.fees30>c.fees7?(c.fees7/7)/((c.fees30-c.fees7)/23):null],['5m vs preceding 55m',c=>c.pace_m5],['1h vs preceding 5h',c=>c.pace_h1],['6h vs preceding 18h',c=>c.pace_h6],['Price · 1D',c=>known(c.d1)?1+c.d1/100:null],['Price · 7D',c=>known(c.d7)?1+c.d7/100:null],['Price · 30D',c=>known(c.d30)?1+c.d30/100:null]];
const filters=['home',...Object.keys(CATS)];
function scan(){
 const m=S.scan||0,o=S.scoped||0,k=filters[o],f=measurements[m]?.[1]||measurements[0][1],l=scope(k).filter(c=>f(c)>1).sort((a,b)=>f(b)-f(a));
 return `<section class="m-panel"><h2>Improving on a measured window</h2><p>${l.length} listings above 1×. A missing baseline stays out of the ranking.</p>${select('rs.metric',measurements.map(x=>x[0]),m)}${select('rs.scope',filters.map(x=>x==='home'?'All aisles':t(CATS[x][0])),o)}${l.map(c=>`<div class="m-entry">${nam(c,c.name)} <b>${f(c).toFixed(3)}×</b></div>`).join('')||'<p>No matching observations in this window.</p>'}</section>`
}
function wins(){
 return `<p>Winners are the top tenth of tracked traders over 30 days. Ranked by dollars long as a share of each market’s winner exposure. This is a snapshot, not a forecast.</p><div class="m-guides">${Object.keys(CATS).filter(k=>k!=='stocks').map(k=>{
 let l=scope(k).map(c=>[c,whaleOf(c)]).filter(([,w])=>w&&w.wl+w.ws>=1e5).map(([c,w])=>[c,w.wl/(w.wl+w.ws)]).sort((a,b)=>b[1]-a[1]).slice(0,5);
 return l.length?`<article class="m-panel"><h2><a href="#/c/${k}">${t(CATS[k][0])} →</a></h2>${l.map(([c,v])=>`<div class="m-entry">${nam(c)}<b>${pc(v)} long</b></div>`).join('')}</article>`:''}).join('')}</div>`;
}
function rank(){
 const a=Object.keys(CATS).map(k=>[k,scope(k)]).map(([k,l])=>[k,l.reduce((n,c)=>n+(c.vol||0),0),l.filter(c=>c.x1>1).length,l.length]).sort((a,b)=>b[1]-a[1]);
 return `<section class="m-panel"><h2>Reported 24-hour trading volume</h2><p>Networks count the listed assets’ global volumes. A coin can appear in several categories. Do not sum the rows.</p>${a.map(([k,n,r,l])=>`<a class="m-barhead" href="#/c/${k}"><b>${t(CATS[k][0])}</b><span>${r} spiking · ${l} coins · ${num(n)} →</span></a>${bar(n/a[0][1])}`).join('')}</section>`
}
VIEW.research={title:()=> 'Research · world.lol',html:({args:[tab='share',i='0']})=>`<h1 class="m-title">Market research</h1><p class="m-muted">Dec 23 demo · DefiLlama and HeyZibi on Hyperliquid · Updated 3:00 PM MT · Missing readings show —</p><nav class="m-tabs">${tabs.map(([k,v])=>`<a href="#/research/${k}" ${tab===k?'aria-current="page"':''}>${v}</a>`).join('')}</nav>${tab==='pairs'?pair(+i):tab==='scan'?scan():tab==='winners'?wins():tab==='rank'?rank():shares(+i)}`};
ACT['rs.field']=v=>visit('research/share/'+v);ACT['rs.pair']=v=>visit('research/pairs/'+v);
ACT['rs.metric']=v=>S.scan=+v;ACT['rs.scope']=v=>S.scoped=+v;
