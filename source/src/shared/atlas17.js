import {map18} from './atlas18.js';
import atlas from '../../gen/atlas17.json';
import {accountKey} from '../../../prod-kit/holder-index17.js';
const {esc:e,CHAIN}=W,{assets,accounts,list}=atlas;
const pretty=n=>n.toLocaleString('en-US',{maximumFractionDigits:6}),short=a=>a.slice(0,6)+'…'+a.slice(-4);
const pct=n=>Number.isFinite(n)?(n>0&&n<.001?'<0.001':+n.toFixed(3))+'%':'–';
const chain=k=>CHAIN[k]||({bnb:'BNB Chain',hyperevm:'HyperEVM',robinhood:'Robinhood Chain'})[k]||k;
const url=(href,label)=>/^https:\/\//.test(href||'')?`<a class="a-source" target="_blank" rel="noreferrer noopener" href="${e(href)}">${e(label)} ↗</a>`:'';
const to=(a,n)=>'#/wallet/'+accountKey(a.chain,n)+'?from='+encodeURIComponent(a.symbol)+'&asset='+encodeURIComponent(a.id);
const boardLink=`<a class="a-source" href="#/wallet/leaderboard/all">Holder leaderboard →</a>`;
function ledger(a){
 return `<p class="a-small">${e(chain(a.chain))}${a.wrapped?' · Wrapped token':''} · ${e(a.stamp||'Dec 25 snapshot')} · ${url(a.url,a.source||'Source')}</p>`
}
function distribution(id,top){
 const a=assets[id];
 if(!a)return '';
 if(!a.rows.length){
  return top?`<div class="a-dist"><div class="a-key">Top 10 <strong>${pct(top.pct)}</strong><span>Other addresses · ${pct(100-top.pct)}</span></div><div class="a-track"><i style="width:${top.pct}%"></i></div><small>${e(chain(a.chain))} · Supply split only · No address list</small></div>`:''
 }
 const mx=Math.max(...a.rows.map(x=>x.share)),m=a.rows.length;
 const origin=id==='native-hype'?'Native HYPE · partial sample':m+' ranked addresses';
 const flag=a.rows.some(x=>x.label||/contract|entity|burn|pool|exchange|issuer/.test(x.kind));
 const edges=a.links.map(x=>`<a class="a-edge" target="_blank" rel="noopener noreferrer" href="${e(x.url)}"><span>${short(x.from)} → ${short(x.to)}</span><b>${x.count} tx ↗</b></a>`).join('');
 return `<section class="a-map" data-atlas="${id}"><div class="a-key"><strong>${origin}</strong>${flag?'<label><input type="checkbox" data-trim> Hide labeled</label>':''}</div>
 <div class="a-dots">${a.rows.map(x=>{
 const known=x.label||/contract|entity|burn|pool|exchange|issuer/.test(x.kind);
 return `<a class="a-dot${known?' known':''}" href="${to(a,x.address)}" title="${e(x.label||x.address)}" aria-label="Holder ${x.rank}, ${e(x.address)}, ${pct(x.share)}"><span><i style="width:${Math.max(16,Math.round(Math.sqrt(x.share/mx)*100))}%"></i><b>${x.rank}</b></span><small>${pct(x.share)}</small></a>`
 }).join('')}</div>
 <p class="a-small">Tap a rank to see the wallet. Larger circles hold more of the supply. Nearby addresses can have different owners.</p>
 ${ledger(a)}
 ${edges?`<details><summary>Recorded transfers · ${a.links.length} pairs</summary><p class="a-small">Each link opens a sample transaction. A transfer alone does not establish shared ownership.</p>${edges}</details>`:'<small>No transfer links in this sample.</small>'}
 </section>`
}
function evidence(id,top){
 if(map18.records[id])return map18.graph(id)+(id==='hyperliquid'?'<details><summary>Native HYPE · separate from WHYPE</summary>'+map18.graph('native-hype')+'</details>':id==='arbitrum'?'<details><summary>ARB on Ethereum</summary>'+map18.graph('arb-ethereum')+'</details>':'')+boardLink;
 const a=assets[id];if(!a)return '';
 const cnt=a.count?`<p class="count16 a-read"><b>${a.approx?'≈ ':''}${pretty(a.count)} holders</b> · ${e(chain(a.chain))}${a.wrapped?' · Wrapper':''}<br>${url(a.countUrl,a.countSource)} · ${e(a.scope)}</p>`:'';
 const native=id==='hyperliquid'?`<details class="a-native"><summary>Native HYPE sample · separate from WHYPE</summary>${distribution('native-hype')}</details>`:'';
 return cnt+distribution(id,top)+native+boardLink
}
function origin(network,address,from,asset){
 const set=accounts[accountKey(network,address)]||[];
 const items=set.map(([id,n])=>({a:assets[id],h:assets[id].rows[n]}));
 const picked=items.find(x=>x.a.id===asset)||items.find(x=>x.a.symbol===from)||items[0];
 return {items,picked}
}
function card(x){
 const {a,h}=x,id=a.id==='native-hype'?'hyperliquid':a.id;
 return `<div class="a-position"><div class="a-key"><a href="#/coin/${e(id)}">${W.pic(W.byId[id],32)} ${e(a.symbol)} ›</a><b>${pct(h.share)} of supply</b></div><div>${h.approx?'≈ ':''}${pretty(h.qty)} ${e(a.symbol)} · Rank ${h.rank}</div>${ledger(a)}</div>`
}
function profile(r,offer){
 const [network,address]=r.args;
 if(network==='leaderboard')return map18.board(address||'all');
 if(!address)return '';
 const {items,picked}=origin(network,address,r.q?.from,r.q?.asset);
 if(map18.records[r.q?.asset]||(!picked&&!r.q?.from)){
  const page=map18.wallet(r,offer);if(page)return page
 }
 if(!picked||['ethena','ondo-finance'].includes(picked.a.id))return '';
 const {a,h}=picked,other=items.filter(x=>x!==picked);
 return `<article class="ip-wallet"><button class="ip-back" ${W.go('focusBack')}>‹ Back</button>
 <section class="ip-profile-head"><small>${e(chain(network))} · Real on-chain data</small><h1>${e(h.label||a.symbol+' holder #'+h.rank)}</h1>
 <button class="ip-copy" ${W.go('intel.address')}>${short(address)} ${W.ico('copy')} Copy</button><p>${e(a.symbol)} · ${pct(h.share)} of supply</p></section>
 <section class="ip-panel ip-section"><h2>Observed holdings</h2><p>Only balances in these dated address lists are shown. Each percentage refers to that token’s supply.</p>${card(picked)}${other.slice(0,2).map(card).join('')}${other.length>2?`<details><summary>Show ${other.length-2} more</summary>${other.slice(2).map(card).join('')}</details>`:''}${boardLink}</section></article>`
}
function board(active='all'){
 const tabs=['all','ethereum','solana','base','bnb','robinhood','hyperevm'];
 const rows=list.filter(x=>active==='all'||active===x.chain);
 return `<article class="a-board"><a href="#/perps?tab=leaders">‹ Perps leaderboard</a><h1>Top holders</h1><p>Sorted by share of each token’s supply. Covers selected public lists. Labeled services and contracts are excluded when known.</p>
 <nav>${tabs.map(k=>`<a href="#/wallet/leaderboard/${k}" aria-current="${active===k}">${k==='all'?'All chains':e(chain(k))}</a>`).join('')}</nav>
 <h2>${rows.length} observations</h2>
 ${rows.map((x,i)=>`<a class="a-rank" href="${to(assets[x.id],x.address)}"><span>${i+1}</span>${W.pic(W.byId[x.id==='native-hype'?'hyperliquid':x.id],32)}<span><b>${e(x.symbol)} · ${e(short(x.address))}</b><small>${e(chain(x.chain))} · ${e(x.source)}</small></span><b>${pct(x.share)} ›</b></a>`).join('')||'<p>No qualifying observations in this snapshot.</p>'}</article>`
}
function brief(id){
 const s=assets[id]?.story;
 return s?`<h3>What it does</h3><p>${e(s.whatItDoes)}</p><h3>Where it came from</h3><p>${e(s.whereItCameFrom)}</p>${url(s.reference,'Asset reference')}`:''
}
document.addEventListener('change',ev=>{if(ev.target.matches('[data-trim]'))ev.target.closest('.a-map').classList.toggle('trim',ev.target.checked)});
globalThis.HolderAtlas={assets,accounts,list,profile,evidence,brief,origin};
export {assets,profile,evidence,brief}
