import {homeLeg} from '../../../prod-kit/holder.js';
// The catalog adapter and UI projections live outside the supplied pure engine.
import {buildPersonalizedStorefront,hedgeSize} from '../../../prod-kit/personalization-engine.js';
import data from '../../../inputs/personalization/demo-wallet-personas.json';
import {personalization_rules as rules,perp_tokens,packs as defaults} from '../../../ai-formula/storefront-formula.json';
const W=globalThis.W,{S,esc,go,ico,t,usd,byId}=W;
for(const p of data.personas)for(const key of ['tagline','name','story'])if(p[key])p[key]=p[key].replace(/Pass [0-9]+ */g,'');
const owners=new Map(data.personas.map(p=>[p.id,p])),group=x=>Object.entries(rules.profile.asset_groups).find(([,v])=>v.includes(x.toUpperCase()))?.[0]||x.toUpperCase();
const aliases14=new Map();
const canonical=s=>{if(!aliases14.has(s))aliases14.set(s,group(s));return aliases14.get(s)};
const coins=W.coins.map(c=>({...c,sale:c.sale&&!c.pegged&&!c.counsel&&!WRank9.blocked(c)&&!!(c.line&8),swaps24h:(c.buys||0)+(c.sells||0),dexVol:c.dex}));
const viable=homeLeg;
const pool16=coins.filter(viable);
const idx=new Map(pool16.slice().sort((a,b)=>a.pool-b.pool).map(c=>[c.sym,c]));
const catalog={coins,perpTokens:W.ptoks.filter(c=>c.sale).map(c=>({sym:c.sym,ensembleSizeUsd:c.vaultSize}))};
const formula={personalization_rules:rules,perp_tokens,packs:defaults};
for(const p of owners.values()){
 if(W.WHO[p.id])continue;
 const money=p.holdings.map(h=>{
  let c=byId[h.catalogId]||(h.symbol==='BNB'&&h.chain==='bnb'&&byId.binancecoin)||W.ptoks.find(x=>x.sym===h.symbol)||W.coins.find(x=>x.sym===h.symbol&&x.sale);
  if(!c){
   const id='balance-'+h.symbol.toLowerCase(),ref=byId[group(h.symbol)==='BTC'?'bitcoin':group(h.symbol)==='ETH'?'ethereum':'usd-coin'];
   c=byId[id]??={...ref,id,sym:h.symbol,name:h.symbol+' · Demo balance',px:h.usd/h.amount,home:h.chain,chains:[h.chain],sale:false,unlisted:true,room:0,cats:[],line:0,pegged:false};
  }
  return [c.id,h.chain,h.usd/c.px,c.unlisted||c.pegged||['ETH','BNB','SOL','HYPE'].includes(c.sym)?null:0]
 });
 W.WHO[p.id]={id:p.id,wallet:{name:p.name,accounts:{evm:p.sampleAddress.evm||'0xD3…013',solana:p.sampleAddress.solana||'D3mo…0013'},money},lol:p.lolBalance};
 W.PEOPLE[p.id]=['p13.'+p.id+'|'+p.name,'p13.tag.'+p.id+'|'+p.tagline,'wallet'];
}
const views=id=>owners.get(id)?.recentViews.slice();
let packKey='',packsCached=[],stamp='',held=new Set(),shelves=[],byKey={},memo=null;
const fingerprint=()=>JSON.stringify([S.who,!!S.wallet,S.restricted,S.wallet?.money.map(h=>[h.id,h.n]),S.lol?.waiting]);
function sync(){if(stamp!==fingerprint())apply(false)}
const active=()=>!!S.wallet&&P.plan?.profile.connected;
function owns(c){return !!c&&!!S.wallet&&(held.has(canonical(c.sym))||S.wallet.money.some(h=>h.id===c.id&&h.n>0))}
const aliases={popular_not_owned:'popular',most_swapped:'popular',keep_shopping:'keep',packs:'trios',perp_tokens:'ptoks',whales:'whale',moving_both_ways:'bubbles'};
function apply(reset=false){
 const base=owners.get(S.who)||owners.get('new');
 const holdings=(S.wallet?.money||[]).filter(h=>h.n>0&&byId[h.id]).map(h=>{
  const c=byId[h.id],symbol=c.sym,orig=base.holdings.find(y=>y.symbol===symbol&&y.chain===h.chain);
  return {...orig,symbol,chain:h.chain,usd:h.n*c.px,amount:h.n,assetGroup:group(symbol),kind:orig?.kind||(c.pt?'perp':c.meme?'meme':c.pegged?'stable':c.kind)}
 });
 const wallet={...base,connected:!!S.wallet,holdings,totalUsd:holdings.reduce((n,x)=>n+x.usd,0),lolBalance:S.lol||base.lolBalance,recentViews:S.recent||[]};
 held=new Set(holdings.map(h=>group(h.symbol)));
 // Keep tiny positions out of suggested bundles too. Treat sold balances as absent.
 const pool={...catalog,coins:catalog.coins.filter(c=>!held.has(canonical(c.sym))&&!S.declines[c.id])};
 const region=S.restricted?'restricted':'open';
 P.compute=()=>buildPersonalizedStorefront(wallet,pool,formula,{region});
 const plan=P.plan=P.compute();
 if(plan.defaultDisplayMode==='table'&&!globalThis.WMarket)W.need('js/market').then(()=>W.draw(true));
 if(S.restricted&&plan.heroMode==='perps')plan.heroBanner.line="Frequently swapped coins outside your wallet.";
 P.version++;buckets.clear();memo=null;stamp=fingerprint();
 shelves=plan.shelfOrder.slice(1).map(r=>({...r,id:aliases[r.key]||'pw_'+r.key}));
 byKey=Object.fromEntries(shelves.map(r=>[r.id,r]));
 for(const r of shelves)if(r.id.startsWith('pw_'))W.SPECIAL[r.id]={t:'pw.'+r.key+'|'+r.title,y:'pwy.'+r.key+'|'+(r.subtitle||reason(r)),html:pg=>personalRow(pg,r),sig:()=>P.version};
 if(reset){
  if(S.route.name==='home'){
   S.look.swap=true;
   for(const k of S.look.up)if(k.startsWith('home:'))S.look.up.delete(k);
   S.look.up.add('home:popular');
   const id=S.who;
   const resetRails=()=>{if(id===S.who)for(const t of document.querySelectorAll('.w-row--popular .w-row__track,[class*="w-row--pw_"] .w-row__track')){t.style.scrollSnapType='none';t.scrollTo({left:0,behavior:'instant'});requestAnimationFrame(()=>{if(t.isConnected){t.scrollTo({left:0,behavior:'instant'});t.style.scrollSnapType=''}})}};
   requestAnimationFrame(resetRails);
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(id!==S.who||S.route.name!=='home')return;
    S.look.up.add('home:ptoks');S.look.up.add('home:trios');W.draw();requestAnimationFrame(resetRails)
   }));
  }
  S.lens='';S.market={};S.display=plan.defaultDisplayMode==='table'?1:0; S.times.home=({'1h':1,'24h':0,'7d':1,'30d':2})[plan.defaultTimeframe];
  S.ptSpan='d';S.amt=plan.quickAddPresets.amounts.includes(25)?25:plan.quickAddPresets.amounts[0];
  
 }
}
function reason(r){return r.key==='spikes_1h'?'Trading pace over the last hour':r.key==='lol_rewards'?'Fee rebates from your orders':r.sort==='mcap_desc'?'By market cap · Dec 23':r.sort==='pool_desc'?'By pool size · Dec 23':'By swaps in 24H · Dec 23'}
function order(base){
 if(!active())return;
 const ids=['popular','ptoks','trios','keep',...shelves.map(s=>s.id).filter(id=>!['popular','keep'].includes(id))];
 if(!ids.includes('trios'))ids.splice(4,0,'trios');
 if(!S.restricted&&!ids.includes('ptoks'))ids.splice(5,0,'ptoks');
 const all=[...new Set([...ids,...base.on,...base.more])],n=innerWidth<720?7+Number(!!S.recent?.length):Math.max(ids.length,base.on.length);
 const on=all.filter(x=>!x.startsWith('pw_')||byKey[x]&&(byKey[x].filter.lol||enough(byKey[x]))).filter(x=>x!=='keep'||S.recent?.length).filter(x=>x!=='ptoks'||!S.restricted).slice(0,n);
 if(!on.includes('keep'))on.push('keep');
 return {on,more:all.filter(i=>!on.includes(i))}
}
const buckets=new Map();
function bucket(r){
 if(buckets.has(r.id))return buckets.get(r.id);
 const list=buildBucket(r);buckets.set(r.id,list);return list;
}
function enough(r){
 if(buckets.has(r.id))return buckets.get(r.id).length>=3;
 let n=0;
 for(const c of pool16)if(matchRule(c,r)&&++n===3)return true;
 return false
}
function matchRule(c,r){
 const f=r.filter;
 return !S.declines[c.id]&&!held.has(canonical(c.sym))&&(!f.meme||c.meme)&&(!f.blueChip||c.cats.includes('blue-chips'))&&(!f.defi||c.cats.includes('defi'))&&(!f.rwa||c.cats.includes('rwa'))&&(!f.ai||c.cats.includes('ai'))&&(!f.chain||c.home===f.chain)&&(!f.poolMinUsd||c.pool>=f.poolMinUsd)&&(!f.payableFromFundedChains||P.plan.checkoutHints.fundedChains.includes(c.home))&&(!f.paceUp||c.x7>1)&&(r.sort!=='pace_1h_desc'||byId[c.id].pace_h1>=1.5&&byId[c.id].usd_h1>=10000)
}
function buildBucket(r){
 let l=pool16.filter(c=>matchRule(c,r)&&!owns(c));
 const by=({mcap_desc:'mcap',pool_desc:'pool',dexVol24h_desc:'dex',pace_desc:'x7',pace_1h_desc:'pace_h1',formula_meme_score:'d1'})[r.sort]||'swaps24h';

 const score=c=>byId[c.id][by]??c[by]??0;
 return [...new Map(l.sort((a,b)=>score(b)-score(a)||b.pool-a.pool||a.id.localeCompare(b.id)).map(c=>[c.sym,c.id])).values()].map(id=>byId[id]).slice(0,12)
}
function strip(list,span){
 const opts=W.deck(list,span);return W.track(list.map((c,i)=>W.tile(c,{span,...opts[i]})).join(''))
}
function personalRow(pg,r){
 const h=W.head(pg,r.id,null);
 if(r.filter.lol)return h+`<a class="persona-reward" href="#/lol">${W.lolPic(38)}${W.lolText(S.lol?.waiting||0)} LOL ready to collect ${ico('right')}</a>`;
 const l=bucket(r);if(l.length<3)return '';
 const span=r.key==='spikes_1h'?'h1':r.key==='faster_week'?'w':({ '7d':'w','30d':'m'})[P.plan.defaultTimeframe]||'d';
 return h+strip(l,span)
}
function eligible(c){
 return c&&viable(c)&&!c.backed&&!c.oddv&&c.dex>0&&c.buys+c.sells>0&&c.dex/(c.buys+c.sells)>=W.FORMULA.popular.trade_floor&&!S.declines[c.id]&&!owns(c)&&!S.cart.some(x=>x.id===c.id);
}
const themes={sol_meme_sniper:['Solana',c=>c.home==='solana'],base_social:['Base',c=>c.home==='base'],bnb_retail:['BNB Chain',c=>c.home==='bnb'],hyperevm_perps:['HyperEVM',c=>c.home==='hyperevm'],rwa_allocator:['Real assets',c=>c.cats.includes('rwa')],ai_gaming:['AI',c=>c.cats.includes('ai')],micro_degen:['Memes',c=>c.meme],btc_hodler:['Blue chips',c=>c.cats.includes('blue-chips')],eth_maxi:['Ethereum',c=>c.home==='ethereum']};
function subtitle(){
 const a=picks(),th=themes[S.who],n=th?a.filter(r=>th[1](byId[r.id])).length:0;
 return (n?th[0]+' · '+n+' of '+a.length+' · ':'')+a.slice(0,3).map(r=>byId[r.id].sym).join(', ')+' and more by trading activity'
}
function confirmation(){
 if(!active()||!globalThis.SH)return '';
 const first=picks().slice(0,3).map(r=>esc(byId[r.id].sym)).join(', ');
 return first?`<button type="button" class="picked16" ${go('why16')}>Picked for your wallet: <strong>${first}.</strong> <u>Why?</u></button>`:'';
}
W.ACT.why16=()=>W.open('why16');
W.OVER.why16=()=>W.sheet('Why these picks?',`<p>${esc(subtitle())}.</p><p>We start with your wallet’s interests and trading activity from Dec 23. We skip coins you hold, including wrapped versions, and check pool depth. You decide what to add.</p>`);
const highActivity=pool16.slice().sort((a,b)=>b.swaps24h-a.swaps24h);
function picks(fallback){
 if(!memo){
  const used=new Set();
  const all=[...P.plan.recommendedTokens,...(fallback||globalThis.SH?.popular().list||[]),...highActivity],th=themes[S.who];
  memo=(th?[...all.filter(x=>th[1](byId[x.id])),...all]:all).filter(r=>{
   const c=byId[r.id],key=canonical(c.sym);
   if(used.size>=W.FORMULA.popular.length||used.has(key)||!eligible(c))return false;
   used.add(key);return true
  }).slice(0,W.FORMULA.popular.length)
 }
 return memo.filter(r=>!S.declines[r.id]&&!owns(byId[r.id]));
}
function recs(fallback){
 const rows=picks(fallback);
 return strip(rows.map(r=>byId[r.id]),W.homeSpan())+
 `<details class="pw-reasons" data-k="pw-reasons"><summary>Why these picks?</summary>${rows.map(r=>`<a href="#/coin/${r.id}"><b>${esc(byId[r.id].sym)}</b> ${esc(r.why||'Frequently swapped in the Dec 23 snapshot')}</a>`).join('')}</details>`
}
// Keep the signed-off $102 ceiling, even if a suggested chain needs a gas reserve.
// Price the engine output first. Backfill an expensive recipe with a local trio.
function packs(simulate=SH.simulate,cap=W.FORMULA.packs.home_friction_cap*100){
 const key=JSON.stringify([P.version,S.land,S.declines,S.manualPay&&S.pay,S.batch]);
 if(key===packKey)return packsCached;
 const out=[],seen=new Set();
 function consider(name,leg){
  if(leg.some((c,i)=>!c||!viable(c)||owns(c)||S.declines[c.id]||W.maxOf(c)<(i?25:50)))return;
  const sig=leg.map(c=>c.sym).sort().join();
  if(seen.has(sig))return;
  const l=leg.map((c,i)=>({id:c.id,usd:W.FORMULA.packs.split[i],chain:W.landOf(c)}));
  if(simulate(l).total>cap)return;
  seen.add(sig);out.push({name,l});
 }
 for(const recipe of P.plan.recommendedPacks)consider(recipe.name,recipe.lines.map(x=>idx.get(x.symbol)));
 if(out.length<3){
  const order=[...new Set([...P.plan.checkoutHints.fundedChains,P.plan.profile.homeChain,'solana','base','bnb','hyperevm','ethereum'])];
  for(const k of order){
   const l=[...idx.values()].filter(c=>c.home===k&&c.bps!==100&&!owns(c)&&!S.declines[c.id]&&W.maxOf(c)>=50).sort((a,b)=>b.dex-a.dex);
   for(const [title,seq] of [['Volume',l],['DeFi',l.filter(c=>c.cats.includes('defi'))],['Deep pools',l.slice().sort((a,b)=>b.pool-a.pool)]]){
    if(seq.length>=3)consider(W.CHAIN[k]+' · '+title,seq.slice(0,3));
    if(out.length===3)break;
   }
   if(out.length===3)break;
  }
 }
 packKey=key;return packsCached=out;
}
function lead(l){
 if(!active())return l;
 const sym=P.plan.perpTokenUpsell.token;
 return l.filter(c=>!owns(c)).sort((a,b)=>+(b.sym===sym)- +(a.sym===sym))
}
function pitch(){
 const u=P.plan.perpTokenUpsell;
 if(!active()||S.restricted||!u.token||!u.show)return '';
 const c=W.ptoks.find(x=>x.sym===u.token);
 if(!c||owns(c))return '';
 const n=u.suggestedUsd;
 const add=u.token==='VOL'?hedgeSize(P.plan.profile.btcUsd,c.vaultSize,S.cart.find(x=>x.id===c.id)?.usd||0,W.maxOf(c)):0;
 const detail=add&&add!==n?'This amount fits the remaining order and vault limits.':u.why;
 return `<aside class="pw-idea"><a href="#/perps/tokens/${c.sym}">${u.mode==='btc_hedge'?'<b>Hedge your BTC for a day or two</b>':''}<strong>${esc(u.exposure)} · ${esc(c.sym)} ›</strong><span>${esc(detail)} ${esc(u.caveat||u.riskLine)}</span></a>${add>=10?`<button ${go('addUsd',c.id+':'+add)}>+ ${usd(add)}</button>`:''}</aside>`
}
function hints(q){
 if(!active()||!globalThis.SH)return '';
 const h=P.plan.checkoutHints;
 if(h.gasNote){
  const sources=q.by.map(b=>WP.payOf(b.key));
  const text=sources.some(p=>p.chain==='solana')?'Choose another balance or add SOL for network fees.':'This route uses '+sources.map(p=>p.sym+' on '+W.CHAIN[p.chain]).join(' and ')+'.';
  return `<p class="pw-hint">Not enough SOL for network fees on Solana. ${esc(text)}</p>`
 }
 return h.sliceSuggestion?`<p class="pw-hint">${esc(h.sliceSuggestion.text)}</p>`:''
}
function menu(tries){
 const p=P.plan.profile;
 const label=v=>esc(v.replaceAll('_',' '));
 const buttons=data.groups.map((g,i)=>`<section class="pw-group"><h3>${esc(g)}</h3>${[...data.personas].filter(r=>(r.id==='holder'?'Chain-Specific':r.group)===g).map(r=>{
 const examples=(tries[r.id]||[]).filter(([s,x])=>!S.restricted||!/perp token/i.test(s));
 return `<div class="pw-item ${S.who===r.id?'chosen':''}" data-k="person-${r.id}"><button ${go('who',r.id)} aria-pressed="${S.who===r.id}"><span><b>${esc(r.name)}</b><small>${esc(r.tagline)}</small></span><strong>${usd(Math.round(r.totalUsd))} ${ico(S.who===r.id?'check':'right')}</strong></button>${examples.length?`<details class="example-list"><summary>Explore examples</summary>${examples.map(([s,x])=>`<button ${go('demo.try',r.id+':'+x)}>${esc(t(s))} ${ico('right')}</button>`).join('')}</details>`:''}</div>`
 }).join('')}</section>`).join('');
 return `<details class="pw-why"><summary>Why this layout · ${label(p.traderStyle)}</summary><p>${label(p.sizeBand)} · ${label(p.chainProfile)} · ${label(p.concentrationRisk)}</p><p>${p.swaps30d} swaps in 30 days · ${P.plan.defaultTimeframe.toUpperCase()} · ${P.plan.defaultDisplayMode}</p><p>Quick add · ${P.plan.quickAddPresets.labels.join(' / ')}</p></details>${buttons}`
}
const tags=['Market','Welcome back','Multi-chain','Holdings','Low gas','BTC holder','ETH holder','SOL memes','Dry powder','Base social','BNB picks','HyperEVM','Real assets','Large caps','AI & gaming','Micro caps'];
const P=globalThis.P13={tag:()=>active()?(S.who==='holder'?new Set(S.wallet.money.filter(x=>x.n>0).map(x=>x.id)).size+' assets':tags[data.personas.findIndex(x=>x.id===S.who)]||'Connected'):'',bucket,confirmation,subtitle,active,apply,sync,owns,order,menu,views,recs,hints,pitch,packs,lead,version:0,people:data.personas,amounts:()=>active()?P.plan.quickAddPresets.amounts:null,sniper:()=>active()&&P.plan.defaultTimeframe==='1h'&&!S.lens};
apply(false);
