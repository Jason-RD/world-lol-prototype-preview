import {escapeText as e,usd,eligible} from './storefront.js';
import {concentration,sizePack} from './holder.js';
const key=a=>e(encodeURIComponent(a));
const source=(href,label)=>{try{const u=new URL(href);if(u.protocol==='https:'&&!u.username&&!u.password)return `<a rel="noreferrer noopener" target="_blank" href="${e(u.href)}">${e(label)}</a>`}catch{}return ''};
export function pulse(h,period=7){
 if(h.isContract||h.walletClass!=='unlabeled_wallet')return 'Excluded';
 const f=h['flow'+period+'d'];
 if(!f?.coverageComplete||!Number.isFinite(f.netTokens)||!Number.isFinite(h.balanceTokens))return 'Not checked';
 const start=h.balanceTokens-f.netTokens;
 return start<0?'Not checked':Math.abs(f.netTokens)<=.01*start?'Holding':f.netTokens>0?'Adding':'Trimming'
}
export function tokenIntel(t,period=7){
 if(!t)return '<p>Token details unavailable.</p>';
 const h=t.holders||{},list=(h.topHolders||[]).slice(0,20),story=t.story||{},feed=t.xFeed||[];
 const rows=list.map(x=>`<li><a href="#/wallet/${key(t.chain)}/${key(x.address)}">${e(x.label||x.address)}</a> · ${pulse(x,period)} · ${usd(x.valueUsd)}</li>`).join('');
 return `<details><summary>Insider &amp; Top-Holder Pulse</summary><p>${concentration(h.top10SharePct,t.top10)?.text||'Top-10 share unavailable'}</p><p>${Array.isArray(h.bubblemapsClusters)?h.bubblemapsClusters.length+' clusters':'Holder map not checked yet'}</p><ol>${rows}</ol></details>
 <details><summary>The Story &amp; Drama</summary><p>${e(story.whatItDoes)}</p><p>${e(story.whereItCameFrom)}</p>${(story.dramaAndCatalysts||[]).map(d=>`<p>${e(d.date)} · ${e(d.text)} ${source(d.source,'Source')}</p>`).join('')}</details>
 <details><summary>Top voices on X</summary>${feed.length<3?'<p>Limited coverage</p>':''}${feed.map(p=>`<article>${source(p.url,p.authorHandle)} · ${e(p.authorFollowers)} followers · ${e(p.createdAtMt)}<p>${e(p.text)}</p>${e(p.likes)} likes · ${e(p.reposts)} reposts</article>`).join('')}<h3>Snapshot summary</h3><ul>${(t.xNarrativeDraft?.whatXIsSaying||[]).slice(0,3).map(x=>'<li>'+e(x)+'</li>').join('')}</ul></details>`
}
export function walletModel(w,{resolve,held=()=>false,dust=1000,limits=()=>({}),now=Date.now()}){
 const visible=w.portfolio.filter(p=>!p.spam&&!p.airdrop&&!w.hiddenSpamOrDustTokens?.includes(p.token)&&p.usd>=dust).sort((a,b)=>b.usd-a.usd);
 const seen=new Set(),picks=[];
 for(const p of visible){
  const c=resolve(p.chain,p.contract);
  if(!p.contract||!eligible(c,now)||c.ensemble||c.pegged||held(c)||seen.has(c.assetId||c.id))continue;
  picks.push(c);seen.add(c.assetId||c.id)
 }
 const top=visible.slice(0,3).map(p=>{const c=resolve(p.chain,p.contract);return p.contract&&picks.some(a=>a.id===c?.id)?{id:c.id,chain:p.chain,weight:p.usd,sym:c.sym,...limits(c,p.chain)}:null});
 const offer=sizePack(top.filter(Boolean));
 return {visible,picks,pack:offer.lines,offer}
}
export function walletPage(w,opts){
 if(!w)return '<p>Wallet not checked yet.</p>';
 const {visible,picks,pack,offer}=walletModel(w,opts);
 return `<section><h1>${e(w.address)}</h1><p>${w.source==='demo_simulation'?'Demo':w.source==='real_onchain'?'On-chain snapshot':'Unverified'} · ${e(w.chain)}</p>
 <p>7D ${e(w.flow?.['7d']||'Not checked')} · 30D ${e(w.flow?.['30d']||'Not checked')}</p>
 <h2>Holdings</h2>${visible.map(p=>`<p>${e(p.token)} · ${usd(p.usd)}</p>`).join('')}
 <h2>New this week</h2>${(w.newPositions7d||[]).map(p=>e(p.token||p)).join(' · ')||'None recorded'}
 <h2>Recent moves</h2>${(w.recentMoves||[]).map(p=>`<p>${e(p.atMt)} · ${e(p.direction)} ${e(p.amount)} ${e(p.token)} ${source(p.explorer,'Transaction')}</p>`).join('')}
 ${picks.map(p=>`<button data-quick="${e(p.id)}">+ ${e(p.sym)}</button>`).join('')}
 ${offer.reason?'<p>'+e(offer.reason)+'</p>':''}${pack.length?`<button data-pack="${e(JSON.stringify(pack))}">Copy their top 3 as a pack · ${usd(offer.total)}</button>`:''}</section>`
}
