// Loaded with token intelligence only. Preserve asset, chain, contract and read time.
import db from '../../../prod-kit/holder-maps/public/snapshot.json';
import {profile,chains,leaderRows,pack} from '../../../prod-kit/holder-maps/public/model.mjs';
import {draw} from '../../../prod-kit/holder-maps/public/map.mjs';
const {esc:e}=W, short=a=>a.slice(0,6)+'…'+a.slice(-4);
const records=Object.fromEntries(db.tokens.map(t=>[t.id,t]));
const idOf=id=>({'native-hype':'hyperliquid','arb-ethereum':'arbitrum'})[id]||id;
const source=s=>`<a class="a-source" target="_blank" rel="noopener noreferrer" href="${e(s.url)}">${e(s.name)} ↗</a>`;
const date=s=>s?.slice(0,16).replace('T',' ')+' UTC';
const network=c=>chains[c]||'Arbitrum';
const link=(t,r)=>'#/wallet/'+t.chain+'/'+r.address+'?asset='+t.id+'&from='+encodeURIComponent(t.symbol);
const share=s=>s==null?'':(s<.001&&s>0?'&lt;0.001':+s.toFixed(3))+'%';
function countSource(t){return t.sources.find(s=>/count/i.test(s.field))||t.sources[0]}
const info=t=>`${e(t.measured)} · ${network(t.chain)} · ${date(t.at)}`;
function proof(x){
 const type={direct:'Between ranked wallets',external:'Outside address',shared:'Shared sender'}[x.kind];
 return `<a class="a-edge" href="${e(x.proof.url)}" rel="noopener noreferrer" target="_blank"><span>${type}<br>${short(x.from)} → ${short(x.to)}</span><b>${x.proof.time?.slice(0,10)||'Block '+x.proof.block} ↗</b></a>`
}
function graph(id){
 const t=records[id];if(!t)return '';
 const cnt=countSource(t);
 return `<section class="a-map map18" data-atlas="${id}">
 <p class="count16 a-read"><b>${Number(t.count).toLocaleString('en-US')} ${e(t.measured)} holders</b> · ${network(t.chain)}${t.wrapped?' · Wrapper only':''}<br>${source(cnt)} · ${date(cnt.observedAt)}</p>
 ${t.top10!=null?`<p class="a-small">Top 10 · <b>${t.rounded?'≈ ':''}${share(t.top10)}</b> of ${e(t.measured)} supply, including contracts.${t.rounded?' The source rounds shares.':''}</p>`:''}
 <details class="graph18"><summary>Holder map · ${t.rows.length} ranks</summary>
 <div class="map-key"><label><input type="checkbox" data-hide> Hide labeled services</label>${t.edges.length?'<label><input type="checkbox" data-lines checked> Transfers</label>':''}</div>
 <div class="plot18"></div><div class="picked18" aria-live="polite"></div>
 <p class="a-small">Sizes reflect balances in this sample. Select a number to open a wallet.${t.edges.length?' Diamonds are outside addresses. Follow an arrow to inspect a transfer. Neither transfers nor a common sender prove common ownership.':' No verified transfers in this sample.'}</p>
 </details>
 <details><summary>Ranked addresses · ${e(t.measured)}</summary>${t.rows.map(r=>`<a class="a-edge" href="${link(t,r)}"><span>${r.rank} · ${e(r.name||short(r.address))}</span><b>${share(r.share)} ›</b></a>`).join('')}</details>
 ${t.edges.length?`<details><summary>Recorded transfers · ${t.edges.length}</summary>${t.edges.map(proof).join('')}</details>`:''}
 <div class="a-small">${info(t)} · ${t.sources.map(source).join(' · ')}<br>${e(t.contract)}</div></section>`
}
function redraw(m){
 const t=records[m.dataset.atlas],cfg={mobile:innerWidth<720,hide:m.querySelector('[data-hide]').checked,links:m.querySelector('[data-lines]')?.checked};
 m.querySelector('.plot18').innerHTML=draw(t,cfg).replaceAll('#tip','#tip-'+t.id).replace('id="tip"','id="tip-'+t.id+'"');
 m.querySelector('.picked18').replaceChildren()
}
document.addEventListener('toggle',ev=>{if(ev.target.matches?.('.graph18[open]'))redraw(ev.target.closest('.map18'))},true);
document.addEventListener('change',ev=>{if(ev.target.closest('.map-key'))redraw(ev.target.closest('.map18'))});
function choose(ev){
 const n=ev.target.closest('.plot18 g[data-rank],.plot18 g[data-edge]');if(!n)return;
 ev.preventDefault();const m=n.closest('.map18'),t=records[m.dataset.atlas];
 if(n.hasAttribute('data-rank'))location.hash=link(t,t.rows.find(r=>r.rank===+n.dataset.rank));
 else {
 const x=t.edges[+n.dataset.edge];
 m.querySelector('.picked18').innerHTML=proof(x)+`<small>${x.proof.approx?'≈ ':''}${e(x.proof.amount)} ${e(t.measured)} · ${x.proof.time?date(x.proof.time):'Block '+x.proof.block}</small>`;
 m.querySelector('.picked18 a').focus()
 }
}
document.addEventListener('click',choose);
document.addEventListener('keydown',ev=>{if(ev.key===' '||ev.key==='Enter')choose(ev)});
function position(p){
 const id=idOf(p.id),c=W.byId[id];
 return `<div class="a-position"><div class="a-key">${c?`<a href="#/coin/${id}">${W.pic(c,32)} ${e(p.symbol)} ›</a>`:e(p.symbol)}<b>${p.share==null?'':share(p.share)+' of supply'}</b></div>
 <div>${e(String(p.balance))} ${e(p.symbol)}${p.rank?' · Rank '+p.rank:''}</div>
 <p class="a-small">${source({name:p.source,url:p.url})} · ${date(p.at)}</p></div>`
}
function lookup(r){
 const [network,address]=r.args;if(!address||network==='leaderboard')return null;
 return profile(db,network,address,r.q?.asset)
}
function wallet(r,offer){
 const p=lookup(r);if(!p)return '';
 const a=p.positions;
 return `<article class="ip-wallet"><button class="ip-back" ${W.go('focusBack')}>‹ Back</button><section class="ip-profile-head"><small>${network(p.chain)} · Real on-chain data</small><h1>${e(p.name)}</h1>
 <button class="ip-copy" ${W.go('intel.address')}>${short(p.address)} ${W.ico('copy')} Copy</button>
 <p>${e(a[0].symbol)} · ${date(a[0].at)}</p></section>${offer||''}
 <section class="ip-panel ip-section"><h2>Observed holdings</h2><p>Only balances on these public lists are shown. Shares refer to the supply of each asset.</p>${a.slice(0,3).map(position).join('')}${a.length>3?`<details><summary>Show ${a.length-3} more</summary>${a.slice(3).map(position).join('')}</details>`:''}
 <a class="a-source" href="#/wallet/leaderboard/${p.chain in chains?p.chain:'all'}">Holder leaderboard →</a></section></article>`
}
function board(active){
 const tabs=['all',...Object.keys(chains)],rows=(active==='all'?tabs.slice(1):[active]).flatMap(c=>leaderRows(db,c)).sort((a,b)=>b.share-a.share);
 return `<article class="a-board"><a href="#/perps?tab=leaders">‹ Perps leaderboard</a><h1>Top holders</h1><p>Largest observed share per address on each network. Excludes known services and contracts. Select a row for the source and snapshot time.</p>
 ${['all','ethereum'].includes(active)?`<details><summary>Ethereum portfolio samples</summary>${db.wallets.filter(x=>x.chain==='ethereum'&&!x.tag).map(x=>`<a class="a-edge" href="#/wallet/ethereum/${x.address}?asset=${x.positions[0].id}">${short(x.address)} · ${x.positions.length} observed positions ›</a>`).join('')}</details>`:''}
 <nav>${tabs.map(c=>`<a href="#/wallet/leaderboard/${c}" aria-current="${c===active}">${c==='all'?'All chains':network(c)}</a>`).join('')}</nav>
 <h2>${rows.length} addresses</h2>${rows.map((r,i)=>`<a class="a-rank" href="${link(records[r.id],r)}"><span>${i+1}</span>${W.pic(W.byId[idOf(r.id)],32)}<span><b>${e(r.asset)} · ${short(r.address)}</b><small>${network(r.chain)} · ${r.at.slice(0,10)}</small></span><b>${share(r.share)} ›</b></a>`).join('')}</article>`
}
export const map18={records,samples:db.wallets,graph,wallet,lookup,board,pack:p=>pack(db,p,50)};
globalThis.HolderMaps=map18;
