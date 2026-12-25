import {S,ACT,VIEW,visit,esc,go,root,big,usd,lolText} from '../core/api.js';
import demos from '../../gen/launches.json';
const time=['5m','1h','6h','24h'],pads=[...new Set(demos.map(x=>x.pad))],names=['All pads',...pads];
const image=i=>`<i class="m-padcoin" style="background-image:url('${root('brand/launch-icons.png')}');background-position:${.32+i%4*33.12}% ${5.84+Math.floor(i/4)*44.16}%"></i>`;
function plot(c){
 const vals=c.history.map(a=>a[1]),lo=Math.min(...vals),hi=Math.max(...vals),line=vals.map((y,i)=>[i*300/(vals.length-1),95-90*(y-lo)/(hi-lo||1)].join(',')).join(' ');
 return `<svg viewBox="0 0 300 104" class="m-launchplot" role="img" aria-label="Demo price history, 24 hours"><polygon fill="currentColor" opacity=".14" points="0,104 ${line} 300,104"/><polyline stroke="currentColor" stroke-width="2.5" fill="none" points="${line}"/></svg>`
}
const opts=(a,l)=>`<div class="m-rail">${l.map((s,j)=>`<button ${go('launch.'+a,j)} aria-pressed="${j===(S[a]||0)}">${s}</button>`).join('')}</div>`;
function card(x,i,detail=false){
 let w=x.windows[time[S.lwin||0]],ratio=w.previousUsd?w.volumeUsd/w.previousUsd:null;
 return `<article class="m-panel"><div class="m-name">${image(i)}<div><small>${x.chain} · ${x.pad}</small><h2>${esc(x.name)} · ${x.symbol}</h2></div></div>${plot(x)}<div class="m-barhead"><b>${x.graduatedAt?'Graduated':x.curve.progress+'% of curve'}</b><span>${ratio?ratio.toFixed(2)+'×':'—'} volume</span></div><div class="m-bar"><i style="width:${x.curve.progress}%"></i></div><p>${big(w.volumeUsd)} · ${w.buys} buys / ${w.sells} sells · ${w.buyers} buyers</p><small>Fictional listing · No sell evidence</small>${detail?`<p>${esc(x.story)}</p><p>${x.holders} holders · ${big(x.liquidityUsd)} liquidity</p><h3>Check the order math</h3>${opts('lstake',['$10','$25','$50','$100'])}<p>On a ${usd([10,25,50,100][S.lstake||0])} demo meme purchase the store fee is ${([10,25,50,100][S.lstake||0]/100).toLocaleString('en-US',{style:'currency',currency:'USD'})}. Estimated reward · ${[10,25,50,100][S.lstake||0]} LOL.</p><p>These examples are separate from the coin catalog. Choose a listed meme to try checkout.</p><nav class="m-links"><a href="#/c/memes">Shop listed memes</a><a href="#/launch">All launches</a></nav>`:`<div class="m-links"><a href="#/launch/${i}">Inspect launch →</a><button class="m-outline" ${go('launch.watch',i)}>${(S.watch||[]).includes(i)?'Unwatch':'Watch'}</button></div>`}</article>`
}
VIEW.launch={title:()=> 'Launchpads · Demo',html:({args:[i]})=>{
 let header=`<h1 class="m-title">Launchpad watch</h1><p>Demo · Fictional launches on six pads. Chart shows 24h. Volume uses the selected window against the prior window.</p>${opts('lwin',time)}`;
 if(demos[+i])return header+card(demos[+i],+i,true);
 let rows=demos.map((x,j)=>[x,j]).filter(([x,j])=>(!S.pad||x.pad===names[S.pad])&&(!S.stage||[true,!x.graduatedAt,!!x.graduatedAt,(S.watch||[]).includes(j)][S.stage])).sort(([a],[b])=>S.stage===1?b.curve.progress-a.curve.progress:b.windows[time[S.lwin||0]].volumeUsd-a.windows[time[S.lwin||0]].volumeUsd);
 return header+opts('pad',names)+opts('stage',['All','Near graduation','Graduated','Watching'])+`<p class="m-muted">${rows.length} examples · ${S.stage===1?'Highest curve completion first':'Highest window volume first'}</p><div class="m-guides">${rows.map(([x,j])=>card(x,j)).join('')||'<p>No launches in this filter. Change stage or pad.</p>'}</div>`
}};
for(const a of ['lwin','pad','stage','lstake'])ACT['launch.'+a]=v=>S[a]=+v;
ACT['launch.watch']=v=>{let w=S.watch||[];S.watch=w.includes(+v)?w.filter(i=>i!==+v):[...w,+v]};
