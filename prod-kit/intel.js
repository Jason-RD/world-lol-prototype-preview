import {isPerp,lintD55} from './policy.js';
import {escapeText as e,usd,eligible} from './storefront.js';
import {concentration,walletPack} from './holder.js';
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
 const h=t.holders||{},wrapper=({BTC:'WBTC',ETH:'WETH',SOL:'WSOL'})[t.symbol||t.sym],list=(h.topHolders||[]).filter(x=>!x.demo&&!/^demo-/i.test(x.address)&&!/^demo/i.test(x.source||'')&&!/^demo/i.test(x.label||'')).slice(0,20),story=t.story||{},feed=isPerp(t)?[]:(t.xFeed||[]).filter(x=>x?.text&&!lintD55(x.text,'copy').length&&!/[%％]/.test(x.text));
 const rows=list.map(x=>`<li><a href="#/wallet/${key(t.chain)}/${key(x.address)}?from=${key(t.symbol)}">${e(x.label||x.address)}</a> · ${pulse(x,period)} · ${usd(x.valueUsd)}</li>`).join('');
 const top=wrapper?null:concentration(h.top10SharePct,t.top10);
 const count=Number.isSafeInteger(t.holderCount)&&t.holderCount>0&&(!wrapper||t.measured===wrapper)?t.holderCount:0;
 const show=top||list.length||count;
 const safe=x=>lintD55(x,'story').length?'':e(x);
 const lines=(t.xNarrativeDraft?.whatXIsSaying||[]).filter(x=>!lintD55(x,'summary').length);
 return (show?`<details><summary>Top-Holder Pulse</summary><p>${top?.text||''} ${count?e(count)+(wrapper?' '+wrapper+' holders · Wrapper only':' holders'):''}</p><ol>${rows}</ol></details>`:'')+
 (story.whatItDoes?`<details><summary>Story &amp; key dates</summary><p>${safe(story.whatItDoes)}</p><p>${safe(story.whereItCameFrom)}</p>${(story.dramaAndCatalysts||[]).filter(d=>safe(d.text)).map(d=>`<p>${e(d.date)} · ${safe(d.text)} ${source(d.source,'Source')}</p>`).join('')}</details>`:'')+
 (feed.length?`<details><summary>What X said, ${e(t.asOf||'Dec 25')}</summary>${feed.map(p=>`<article>${source(p.url,p.authorHandle)} · ${e(p.authorFollowers)} followers · ${e(p.createdAtMt)}<p>${e(p.text)}</p>${e(p.likes)} likes · ${e(p.reposts)} reposts</article>`).join('')}<ul>${lines.map(x=>'<li>'+e(x)+'</li>').join('')}</ul></details>`:'')
}
export function walletModel(w,{resolve,held=()=>false,dust=1000,limits=()=>({}),now=Date.now()}){
 const visible=w.portfolio.filter(p=>!p.spam&&!p.airdrop&&!w.hiddenSpamOrDustTokens?.includes(p.token)&&p.usd>=dust).sort((a,b)=>b.usd-a.usd);
 const seen=new Set(),picks=[];
 for(const p of visible){
  if(!p.contract)continue;
  const c=resolve(p.chain,p.contract);
  if(!p.contract||!eligible(c,now)||c.ensemble||c.pegged||held(c)||seen.has(c.assetId||c.id))continue;
  picks.push(c);seen.add(c.assetId||c.id)
 }
 const top=visible.map(p=>{if(!p.contract)return null;const c=resolve(p.chain,p.contract);return p.contract&&picks.some(a=>a.id===c?.id)?{coin:c,id:c.id,chain:p.chain,weight:p.usd,sym:c.sym,...limits(c,p.chain)}:null});
 const offer=walletPack(top.filter(Boolean));
 return {visible,picks,pack:offer.lines,offer}
}
export function walletPage(w,opts){
 if(!w)return '<p>Wallet not checked yet.</p>';
 const {visible,picks,pack,offer}=walletModel(w,opts);
 const quote=pack.length?opts.quoteMerged?.(pack):null;
 const complete=Number.isSafeInteger(quote?.totalCents)&&quote.totalCents>=100*offer.total;
 return `<section><h1>${e(w.address)}</h1><p>${w.source==='demo_simulation'?'Demo':w.source==='real_onchain'?'On-chain snapshot':'Unverified'} · ${e(w.chain)}</p>
 ${['7d','30d'].filter(d=>w.flow?.[d]).map(d=>'<p>'+e(d)+' · '+e(w.flow[d])+'</p>').join('')}
 <h2>Holdings</h2>${visible.map(p=>`<p>${e(p.token)} · ${usd(p.usd)}</p>`).join('')}
 ${w.newPositions7d?.length?'<h2>New this week</h2>':''}${(w.newPositions7d||[]).map(p=>e(p.token||p)).join(' · ')}
 ${w.recentMoves?.length?'<h2>Recent moves</h2>':''}${(w.recentMoves||[]).map(p=>`<p>${e(p.atMt)} · ${e(p.direction)} ${e(p.amount)} ${e(p.token)} ${source(p.explorer,'Transaction')}</p>`).join('')}
 ${picks.map(p=>`<button data-quick="${e(p.id)}">+ ${e(p.sym)}</button>`).join('')}
 ${offer.reason?'<p>'+e(offer.reason)+'</p>':''}${complete?`<button data-pack="${e(JSON.stringify(pack))}">Shop 3 of their coins · Cart total $${(quote.totalCents/100).toFixed(2)}</button>`:pack.length?'<p>Waiting for the full cart quote.</p>':''}</section>`
}
