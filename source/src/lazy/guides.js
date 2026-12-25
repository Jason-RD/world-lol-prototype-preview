// The original Top 60 editorial fields. Only exact asset IDs link to purchases.
import {S,ACT,VIEW,byId,esc,t,pic,go,visit} from '../core/api.js';
import guides from '../../gen/guides.json';
const coin=g=>byId[g.catalog_id]||byId['pt-'+g.symbol.toLowerCase()];
function article(g,home=false){
 let c=coin(g);
 return `<section class="m-panel"><small>${esc(g.category)} · Token guide</small><h2>${esc(g.name)} · ${esc(g.symbol)}</h2><p><strong>${esc(g.pitch)}</strong></p><p>${esc(g.overview)}</p><h3>How it works</h3><p>${esc(g.mechanism)}</p><h3>${esc(g.topic||'Asset identity')}</h3><p><strong>${esc(g.form)}</strong> · ${esc(g.note)}</p><h3>What to watch</h3><p>${esc(g.risk)}</p>
    ${home?'':'<h3>Related reading</h3>'+g.read.map(([id,why])=>{let j=guides.findIndex(x=>x.id===id);return j<0?'':'<p><a class="w-txtbtn" href="#/guide/'+j+'">'+esc(guides[j].name)+' →</a> '+esc(why)+'</p>'}).join('')}<div class="m-links">${!home&&c?`<a href="#/coin/${c.id}">Open ${esc(g.symbol)} →</a>`:''}<a href="#/guide">All 60 guides</a></div></section>`;
}
globalThis.WGuide=c=>{let g=guides.find(g=>coin(g)?.id===c.id);return g?article(g,true):''};
VIEW.guide={title:()=> 'Coin guides',html:({args:[i]})=>{
 if(guides[+i])return article(guides[+i]);
 let types=[...new Set(guides.map(g=>g.category))];
 return `<h1 class="m-title">Coin guides</h1><p>60 explainers · How each asset works, and what can go wrong.</p><div class="m-rail">${['All',...types].map((s,j)=>`<button ${go('guide.filter',j)} aria-pressed="${(S.guide||0)===j}">${esc(s)}</button>`).join('')}</div><div class="m-guides">${guides.map((g,j)=>{let c=coin(g);return S.guide&&g.category!==types[S.guide-1]?'':`<a class="m-panel" href="#/guide/${j}">${c?pic(c,40):''}<h2>${esc(g.name)} · ${esc(g.symbol)}</h2>${esc(g.pitch)}<p><b>Read guide →</b></p></a>`}).join('')}</div>`
}};
ACT['guide.filter']=a=>S.guide=+a;
