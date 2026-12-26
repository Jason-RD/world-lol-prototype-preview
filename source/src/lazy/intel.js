import {map18} from '../shared/atlas18.js';
// The only import of the source packet. Bundled as a file-safe deferred module.
import {concentration,walletPack} from '../../../prod-kit/holder.js';
import {assets as atlas,brief,evidence,profile} from '../shared/atlas17.js';
import packet from '../../gen/intel16.json';
const {S,go,esc:e,VIEW,ACT,draw,byId,coins,ico,usd,pic,big,amt,href,visit}=W;
const symbols={solana:'SOL',ethena:'ENA','ondo-finance':'ONDO',dogwifcoin:'WIF','pump-fun':'PUMP',bitcoin:'BTC','pt-ivol':'iVOL'};
const profiles=new Map(packet.wallets.map(w=>[w.address,w])),assets=new Map(packet.tokens.map(t=>[t.symbol,t]));
const demo=w=>w?.source==='demo_simulation';
const fmt=x=>Number(x).toLocaleString('en-US',{maximumFractionDigits:3}),money=x=>x==null?'Not checked':'$'+fmt(x);
const short=s=>s.length>22?s.slice(0,8)+'…'+s.slice(-6):s;
const link=(url,text)=>/^https:\/\/[^/]+\//.test(url)?`<a href="${e(url)}" target="_blank" rel="noopener noreferrer" class="ip-ext">${e(text)} ↗</a>`:'';
const time=packet.builtAtMt;
const blank=s=>`<p class="ip-missing">${s}</p>`;
const chain=s=>W.CHAIN[s]||s;
const small=innerWidth<720;
const label=h=>h.label?.replace(' (Arkham entity label)',' contract')||(h.isContract?'Contract':h.walletClass==='exchange'?'Exchange':'');
const excluded=h=>h.isContract||h.walletClass!=='unlabeled_wallet';
const value=(h,d)=>{const f=h['flow'+d+'d'];if(excluded(h)||!f?.coverageComplete||!Number.isFinite(f.netTokens)||h.balanceTokens==null)return null;
 const before=h.balanceTokens-f.netTokens;if(before<0)return null;
 return {net:f.netTokens,status:f.netTokens>before*.01?'Adding':f.netTokens<before*-.01?'Trimming':'Holding',before}};
const status=(h,d)=>excluded(h)?'Excluded':value(h,d)?.status||'Not checked';
const chip=s=>`<span class="ip-chip" data-status="${e(s)}">${e(s)}</span>`;
const holders=t=>t?.holders?.topHolders||[];
const resolve=pos=>{
 const candidates=coins.filter(c=>c.sym===pos.token&&!c.stock);
 if(pos.contract)return candidates.find(c=>WD.addr?.[c.id]?.some(a=>a.toLowerCase()===pos.contract.toLowerCase()));
 return candidates.find(c=>c.chains.includes(pos.chain)&&c.sale)||candidates.find(c=>c.sale)
};
const coinLink=c=>href('coin/'+c.id);
const visible=w=>(w?.portfolio||[]).filter(p=>!p.spam&&!p.airdrop&&!w.hiddenSpamOrDustTokens?.includes(p.token)&&(p.usd>=1000||demo(w)&&p.sharePct>0)).sort((a,b)=>(b.usd??b.sharePct)-(a.usd??a.sharePct));
const positionName=x=>x.isNewPosition===true||x.isNewPosition==='demo'?'New this week':'Received this week';
function addresses(t,d,id){
 const top=concentration(t?.holders?.top10SharePct,byId[id]?.top10);
 const count=packet.pulses[id]?.holders,metric=top?.text||(map18.records[id]?fmt(map18.records[id].count)+' '+map18.records[id].measured+' holders':atlas[id]?.count?(atlas[id].approx?'≈ ':'')+fmt(atlas[id].count)+' holders':top?.text||(count?fmt(count)+' holders':'Observed wallets'));
 const band=(count&&!map18.records[id]?`<p class="count16"><b>${fmt(count)} holders</b> · Dec 23</p>`:'')+(top?`<p class="share15" data-top10="${top.pct}"><strong>${top.text}</strong><small>${top.source==='detail'?'Dec 25':'Dec 23'} · Includes contract and exchange addresses</small></p>`:'');
 const all=holders(t),scored=all.filter(h=>!excluded(h));
 const counts=['Adding','Holding','Trimming','Not checked'].map(s=>scored.filter(h=>status(h,d)===s).length);
 const known=counts.slice(0,3).reduce((a,b)=>a+b,0);
 const summary=all.length?counts.map((n,i)=>n+' '+['adding','holding','trimming','not checked'][i]).join(' · '):'Holder map not checked yet';
 const profilesFor=(t?.keyPlayerWallets||[]).map(k=>packet.wallets.find(w=>w.walletId===k||'demo-'+w.walletId===k)).filter(Boolean);
 if(!all.length)return [metric,band+evidence(id,top)+profilesFor.map(w=>`<a class="ip-profile" href="${e(w.route)}">${chip('Demo data')} ${e(w.archetype.replace(/^Demo:\s*/,'').replace('high-win-rate ',''))} ${ico('right')}</a>`).join('')];
 const issuer=all.find(h=>h.walletClass.startsWith('issuer'));
 const spread=all.slice(0,10).map(h=>`<i style="width:${h.sharePctOfSupply}%" title="${h.sharePctOfSupply}%"></i>`).join('');
 const rows=all.map(h=>{
  const w=profiles.get(h.address),others=visible(w).filter(x=>x.token!==t.symbol).slice(0,3),fresh=w?.newPositions7d?.some(x=>positionName(x)==='New this week')||value(h,7)?.before===0;
  return `<li data-hold="${h.rank}"><a class="ip-row" href="${e(h.walletPage)}?from=${encodeURIComponent(t.symbol)}"><small>${h.rank}</small><span class="ip-ident"><strong>${short(h.address)}</strong>${label(h)?`<small>${e(label(h))}</small>`:''}</span><span class="ip-usd"><b>${h.sharePctOfSupply}%</b><small>${big(h.valueUsd)}</small></span>${chip(status(h,d))}${ico('right')}</a>${others.length||fresh?`<div class="ip-others">${fresh?chip('New this week'):''}${others.map(x=>{const c=resolve(x);return `<a href="${c?coinLink(c):h.walletPage}">${e(x.token)} ↗</a>`}).join('')}</div>`:''}</li>`
 });
 return [metric,band+`<div class="ip-scope"><div>${summary}</div><div role="group" aria-label="Holder activity period">${[7,30].map(n=>`<button ${go('intel.period',t.symbol+':'+n)} aria-pressed="${n===d}">${n}D</button>`).join('')}</div></div><div class="ip-meter">${spread}</div>
 <p class="ip-caption">${issuer?'Includes '+e(label(issuer))+' at '+issuer.sharePctOfSupply+'%. ':''}Activity excludes identified issuers and exchanges.</p>
 ${evidence(id,top)}
 <p><b>Top holders · ${d} days</b><br>${summary}</p>
 <div class="ip-caption">${known<10?chip('Partial check'):''} ${known} of ${scored.length} wallets checked. Excludes ${all.length-scored.length} exchange or contract addresses. Transfers alone do not show trading intent.</div>
 <ol class="ip-holders">${rows.slice(0,5).join('')}</ol><details class="more16" data-key="${id}" ${expanded.get(id+':list')?'open':''}><summary>Show all ${rows.length} holders</summary><ol class="ip-holders" start="6">${rows.slice(5).join('')}</ol></details><p class="ip-caption">Ethplorer · Dec 25, 2026 · Latest 50 transfers per address. A change above 1% in either direction counts as adding or trimming.</p>`]
}
function source(x,t){
 if(x.source.startsWith('https://'))return link(x.source,new URL(x.source).hostname.replace('www.',''));
 if(t.symbol==='iVOL')return link('https://ensemble.io/baskets/ivol','Ensemble · Dec 25');
 if(x.source.startsWith('CoinGecko'))return link('https://www.coingecko.com/en/coins/'+(t.symbol==='BTC'?'bitcoin':'dogwifcoin'),'CoinGecko');
 return link(t.xFeed.find(p=>/ETF/i.test(p.text))?.url||t.xFeed[0].url,'Related coverage on X')
}
function story(t){
 if(!t)return '';
 const s=t.story;
 return `<h3>What it does</h3><p>${e(s.whatItDoes)}</p><h3>Where it came from</h3><p>${e(s.whereItCameFrom)}</p><h3>Key dates</h3>
 <ol class="ip-events">${[...s.dramaAndCatalysts].sort((a,b)=>String(b.date).replace('risk','').localeCompare(String(a.date).replace('risk',''))).map(x=>`<li><time>${e(x.date==='risk'?'Risk':x.date)}${x.date.startsWith('2027')?' · Scheduled':''}</time><p>${e(x.text)}</p>${source(x,t)}</li>`).join('')}</ol><small>Sources linked above · Updated ${e(s.asOf)}</small>`
}
function feed(t){
 if(!t?.xFeed?.length||!t.xNarrativeDraft||t.symbol==='iVOL')return '';
 const v=t.xNarrativeDraft;
 return `${t.symbol==='WIF'||t.xFeed.length<4?blank('Few posts from major accounts this week'):''}<section class="ip-draft"><small>AI summary · Dec 25</small><ul>${v.whatXIsSaying.map(s=>`<li>${e(s)}</li>`).join('')}</ul></section>${[...t.xFeed].sort((a,b)=>b.createdAtUtc.localeCompare(a.createdAtUtc)).map(x=>`<article class="ip-post"><header><span class="ip-avatar" aria-hidden="true">${e(x.authorHandle.slice(1,3).toUpperCase())}</span><div><b>${e(x.authorDisplayName)}</b><small>${e(x.authorHandle)} · ${fmt(x.authorFollowers)} followers</small></div></header><p>${e(x.text).replace(/https:\/\/t.co\/[\w]+/g,'').trim()}</p><small>${fmt(x.likes)} likes · ${fmt(x.reposts)} reposts</small><footer>${e(x.createdAtMt)} ${link(x.url,'View on X')}</footer></article>`).join('')}`
}
const expanded=new Map(),period=new Map();
document.addEventListener('toggle',ev=>{if(ev.target.matches?.('.more16')&&ev.target.isConnected)expanded.set(ev.target.dataset.key+':list',ev.target.open)},true);
function panels(id){
 const sym=symbols[id],t=assets.get(sym),d=period.get(sym)||7,[intro,pulse]=addresses(t,d,id);
 return `<div class="ip-stack" data-intel="${e(id)}">${[['Top-Holder Pulse',intro,pulse,'people'],['Story &amp; key dates',t?'Origins · '+t.story.dramaAndCatalysts.length+' events and sources':'Project background and source',story(t)||brief(id),'book'],['What X said, Dec 25',t?t.xFeed.length+' posts · Dec 25 snapshot · AI summary':'Coverage not checked',feed(t),'x']].filter(a=>a[2]).map(([h,sub,body,kind])=>{
 const key=id+':'+kind,on=expanded.get(key)??(innerWidth>=720);
 return `<section class="ip-panel" data-ip="${kind}"><h2><button ${go('intel.expand',key)} aria-expanded="${on}" aria-controls="panel-${kind}"><span><b>${h}</b><small>${kind==='people'&&on?'Supply share and wallet activity':e(sub)}</small></span>${ico('dn')}</button></h2><div class="ip-body" id="panel-${kind}" ${on?'':'hidden'}>${body}</div></section>`}).join('')}</div>`
}
ACT['intel.expand']=key=>{expanded.set(key,!(expanded.get(key)??innerWidth>=720));draw(true)};
ACT['intel.period']=key=>{let [s,n]=key.split(':');period.set(s,+n);draw(true)};
const hit=addr=>[...assets.values()].flatMap(t=>holders(t).filter(h=>h.address===addr).map(h=>({h,t})));
const badges={'Pulling Back':'Trimming',Buying:'Adding'};
function walletData(r){
 let [network,address='']=r.args;
 if(/^0x/i.test(address))address=address.toLowerCase();
 const found=network==='ethereum'?hit(address):[], origin=r.q?.from||new URLSearchParams(location.hash.split('?')[1]).get('from');
 const {h,t}=found.find(v=>v.t.symbol===origin)||found[0]||{};
 if(map18.records[r.q?.asset]&&profiles.get(address)?.chain!==network){
 const a=map18.lookup(r);
 if(a){const qualified=map18.pack(a).lines;return {network,address,w:{copyTop3Pack:{available:qualified.length===3}},positions:qualified.map(x=>({token:x.symbol,chain:x.chain,usd:x.weight,id:x.id}))}}
 }
 const match=profiles.get(address),w=match?.chain===network?match:null;
 return {h,t,address,network,w,found,positions:visible(w)}
}
const can=c=>c?.sale&&!c.stock&&!c.counsel&&!S.declines[c.id]&&!WRank9.blocked(c);
const copied=new Map();
function review(d){
 if(!d.w?.copyTop3Pack?.available||d.positions.length<3)return {lines:[]};
 const prior=copied.get(d.address);
 if(prior&&prior.every(x=>S.cart.some(c=>c.id===x.id&&c.usd>=x.usd)))return {lines:prior,added:true};
 return walletPack(d.positions.map(x=>{
  const c=x.id?byId[x.id]:resolve(x);if(!can(c)||P13.owns(c))return null;
  const prev=S.cart.find(a=>a.id===c.id),chain=prev?W.landOf(c):S.land?.[c.id]||x.chain;
  return {coin:c,id:c.id,sym:c.sym,chain,inCart:prev?.usd??0,weight:x.usd??x.sharePct,room:c.chains.includes(chain)?W.roomOn(c,chain):null,depth:W.landPool(c,chain)}
 }))
}
ACT['intel.copy3']=key=>{
 const d=walletData(S.route),q=review(d);
 if(q.added){W.fresh({note:'Already in your cart'});return}
 if(!q.lines.length||key!==JSON.stringify(q.lines)){W.fresh({note:'Liquidity changed. Check the pack again.'});draw(true);return}
 SH.addAll(q.lines);
 if(q.lines.every(x=>S.cart.some(a=>a.id===x.id&&a.usd>=x.usd)))copied.set(d.address,q.lines);
 draw(true)
};
ACT['intel.address']=async()=>{const a=walletData(S.route).address;try{await navigator.clipboard.writeText(a);W.fresh({note:'Address copied'})}catch{W.open('ipAddress',a)}};
W.OVER.ipAddress=()=>W.sheet('Wallet address',`<input class="ip-address" readonly aria-label="Select this address" value="${e(walletData(S.route).address)}" onclick="this.select()">`);
function wallet(r){
 if(r.args[0]==='solana'&&r.args[1]==='demo-paper'){
  const a=S.perp||{},fills=a.fills15||[];
  return `<article class="ip-wallet"><a class="ip-back" href="#/perps?tab=leaders">‹ Trader leaderboard</a><section class="ip-profile-head"><small>Demo · Practice session</small><h1>Your paper wallet</h1><p>${fills.length} fills · ${money(fills.reduce((a,b)=>a+b,0))} in volume</p><p>${money(a.cash??10000)} available</p></section><section class="ip-section ip-panel"><h2>Positions</h2>${(a.pos||[]).map(p=>`<p><a href="#/perps/${encodeURIComponent(p.m)}">${e(p.m)} · ${p.side===1?'Long':'Short'} · ${p.lev}× ↗</a></p>`).join('')||'No open positions'}<p><a href="#/perps/positions">Open activity →</a></p></section></article>`
 }
 const qmap=map18.records[r.q?.asset]?review(walletData(r)):null;
 const offer=qmap?.lines.length?`<section class="ip-pack"><b>Copy their top 3 as a pack</b><p>${qmap.lines.map(x=>e(byId[x.id].sym)+' '+usd(x.usd)).join(' · ')}</p><button ${go('intel.copy3',JSON.stringify(qmap.lines))}>${qmap.added?'Already in your cart':'Copy their top 3 as a pack · '+usd(qmap.total)}</button></section>`:'';
 const detail=!r.q?.asset&&profiles.has(r.args[1])?null:profile(r,offer);if(detail)return detail;
 const d=walletData(r),{h,t,address,network,w,positions}=d,real=!!h||w?.source==='real_onchain',sym=t?.symbol||w?.holdsTokens[0];
 const title=w?.archetype?.replace('high-win-rate ','')||label(h||{})||'Wallet address',items=[...positions,...d.found.filter(y=>!positions.some(x=>x.token===y.t.symbol)).map(y=>({token:y.t.symbol,usd:y.h.valueUsd,chain:network}))].sort((a,b)=>+(b.token===sym)- +(a.token===sym));
 const notes=w?.newPositions7d||[],moves=(w?.recentMoves||[]).filter(x=>Date.parse(x.atUtc)>=Date.parse('2026-11-25T16:39:00Z')&&x.amount>=1).sort((a,b)=>b.atUtc.localeCompare(a.atUtc));
 let at=0;const colors=['#CC1A36','#4f66d5','#23937c','#8256bc','#438cbb','#c04e88','#74939b'];
 const chart=items.filter(i=>i.sharePct!=null).map((x,i)=>{let from=at;at+=x.sharePct;return colors[i%colors.length]+' '+from+'% '+at+'%'}).join(',');
 const {reason:why,lines:ready,total,added}=review(d);
 const reason=!ready.length&&network==='solana'&&demo(w)?({'sol-demo-whale':'Only two eligible positions. USDC is a stablecoin and stays out of copy packs.','wif-demo-whale':'Only two eligible positions. BONK’s pool is below the $1 million pack minimum.'})[w.walletId]||why:why;
 const preview=ready.length&&!added?SH.simulate(ready):null;
 const related=items.filter(x=>x.token!==sym);
 const flows=[7,30].map(n=>{const x=h&&value(h,n),f=w?.flow?.[n+'d'];if(!x&&(!f||/not checked/i.test(f)))return '';return `<div class="ip-panel"><small>${n} days · ${e(sym||'Activity')}</small><b>${e(x?status(h,n):badges[f]||f)}</b>${x?`<span>${x.net>0?'+':''}${fmt(x.net)} ${sym}</span>`:''}</div>`}).join('');
 const rows=items.map((x,i)=>{const c=resolve(x);return `<div class="ip-asset" style="--ip:${colors[i%colors.length]};--pct:${x.sharePct||0}%">
 ${c?`<a href="${coinLink(c)}">${pic(c,32)} ${e(x.token)}</a>`:`<span>${e(x.token)} · Not on world.lol yet</span>`}<b>${x.usd!=null?money(x.usd):''}</b>
 <small>${e(chain(x.chain))}</small><small>${x.sharePct!=null?x.sharePct+'%':''}</small></div>`});
 return `<article class="ip-wallet">
 <button class="ip-back" ${go('focusBack')}>‹ Back</button>
 <section class="ip-profile-head"><small>${e(chain(network))} · ${chip(real?'Real on-chain data':demo(w)?'Demo data':'Not checked')}</small>
 <h1>${e(title)}</h1><button class="ip-copy" ${go('intel.address')}>${e(short(address))} ${ico('copy')} Copy</button>
 <p>${sym?e(sym)+(h?' · ':''):''}${h?h.sharePctOfSupply+'% of supply':''}</p>
 <small>${real?'Ethplorer · ':''}Data as of ${time}</small></section>
 ${ready.length?`<section class="ip-pack"><b>Copy their top 3 as a pack</b><p>${ready.map(x=>e(byId[x.id].sym)+' '+usd(x.usd)).join(' · ')}</p><button ${go('intel.copy3',JSON.stringify(ready))}>${added?'Already in your cart':'Copy their top 3 as a pack · '+usd(total)}</button><small>${preview?`Pack alone · ${W.cents(preview.total)} with costs · ${preview.sigs.length} signature${preview.sigs.length===1?'':'s'}. `:''}Skips thin pools and coins you hold.</small></section>`:reason?blank(e(reason)):''}
 ${flows?`<div class="ip-pair">${flows}</div>`:''}
 ${rows.length?`<section class="ip-panel ip-section"><h2>Portfolio</h2><p>${positions.length?e(w.portfolioNote||'Known positions only'):'Only balances seen in the holder lists are shown.'}</p>
 <div class="ip-breakdown">${chart?`<div class="ip-pie" style="background:conic-gradient(${chart})"><strong>${positions.length}<small>positions</small></strong></div>`:''}<div>${small&&rows.length>3?rows.slice(0,3).join('')+`<details><summary>Show ${rows.length-3} more holdings</summary>${rows.slice(3).join('')}</details>`:rows.join('')}</div></div></section>`:blank('No positions recorded for this address.')}
 ${notes.length?` <section class="ip-panel ip-section"><h2>New positions this week</h2>${notes.length?notes.map(x=>`<p>${chip(positionName(x))} ${e(x.note||x.token)}</p>`).join(''):''}</section>`:''}
 ${moves.length?`<section class="ip-panel ip-section"><h2>30-day moves</h2>${moves.length?`<ol class="ip-events">${moves.map(x=>`<li><time>${e(x.atMt)}</time><b>${x.direction==='received'?'Received':'Sent'} ${fmt(x.amount)} ${e(x.token)}</b><small>USD at transfer · ${x.usdAtTime!=null?money(x.usdAtTime):'—'}</small>${link(x.explorer,'Transaction')}</li>`).join('')}</ol>`:''}</section>`:''}
 ${related.length?`<section class="ip-panel ip-section"><h2>Other tokens they hold</h2>${related.length?`<div class="ip-related">${items.filter(x=>x.token!==sym).map(x=>{const c=resolve(x);return c?`<div><a href="${coinLink(c)}">${pic(c,32)}${e(c.sym)}</a>${can(c)?`<button aria-label="Add ${e(c.sym)} for ${usd(S.amt)}" ${go('add',c.id)}>+</button>`:'View only'}</div>`:`<span>${e(x.token)} · Not on world.lol yet</span>`}).join('')}</div>`:''}</section>`:''}</article>`
}
VIEW.wallet={title:r=>r.args[0]==='leaderboard'?'Holder leaderboard':'Wallet · '+short(r.args[1]||''),html:wallet};
globalThis.Intel={panels,walletData,visible,value,status,resolve,packet,review};
