import navBase from '../../gen/navBaseline.json';
import {hedgeSize} from '../../../prod-kit/personalization-engine.js';
// Dec 25 snapshot. Load after the storefront, sharing checkout's quote and cart state.
const W=globalThis.W,Q=globalThis.WP,{ACT,OVER,S,byId,ptoks,href,go,esc,ico,pic,usd,cents,open,close,draw,sheet,fresh,landOf}=W;
const F=W.FORMULA,C=F.packs,R=C.companions;
const pt=s=>ptoks.find(c=>c.sym===s),held=c=>W.holdingOf(c.id)?.usd||0,inCart=c=>S.cart.some(x=>x.id===c.id);
const ok=c=>c?.sale&&!c.stock&&!c.counsel&&!c.pt&&!c.fund&&!S.declines[c.id]&&!globalThis.WRank9.blocked(c);
const symbol=s=>W.coins.find(c=>c.sym===s&&c.sale&&!c.stock);
const button=(a,k,label,cls='')=>`<button type="button" class="s-btn ${cls}" ${go(a,k)}>${label}</button>`;
const fmt=n=>(n>0?'+':'−')+Math.abs(n).toFixed(1)+'%';

const small=(c,n,where)=>{
 const {target,trigger}=F.small_order_note;
 if(!ok(c)||n<5||n>=target||W.maxOf(c)<target)return '';
 const quote=v=>simulate(where==='line'?S.cart.map(x=>({...x,usd:x.id===c.id?v:x.usd})):[{id:c.id,usd:v}]);
 const q=quote(n),big=quote(target);
 if(q.netSum<=100*trigger*n||q.netSum!==big.netSum||q.by[0]?.key!==big.by[0]?.key||!q.legs.length||!big.legs.length)return '';
 return `<div class="s-small"><span>Network cost is the same at ${usd(n)} or ${usd(target)}.${q.bridge!==big.bridge?' Bridge quoted separately.':''}</span>${button('hundred',where+':'+c.id,'Make it '+usd(target))}</div>`
};
ACT.hundred=a=>{
 const [k,id]=a.split(':'),target=F.small_order_note.target;
 if(!ok(byId[id])||W.maxOf(byId[id])<target)return ACT.whynot(id);
 if(k==='line'){const back=S.cart;S.cart=back.map(x=>x.id===id?{...x,usd:target}:x);fresh({note:byId[id].sym+' set to '+usd(target),back})}
 else ACT['coin.amt'](id+':'+target);
 draw(true)
};
// Scope the real estimator to prospective lines. Never commit its trial funding or destinations.
function simulate(l,key){
 const orig={cart:S.cart,land:S.land,mode:S.mode,payPlan:S.payPlan,pay:S.pay,gasless:S.gasless,manualPay:S.manualPay};
 try{S.cart=l;S.land={...S.land};S.mode='now';if(!S.manualPay)S.payPlan={};
 for(const x of l)if(x.chain)S.land[x.id]=x.chain;
 return Q.order(key||(S.manualPay&&S.wallet?S.pay:Q.payPick()),{mode:'now'})
 }finally{Object.assign(S,orig)}
}
function make(s,n,chain){let c=typeof s==='string'?symbol(s):s;return c?{id:c.id,usd:n,chain:chain||landOf(c)}:null}
const cap=C.home_friction_cap*100;
function homePacks(){
 if(P13.active())return P13.packs(simulate,cap);
 return C.home_packs.map(([name,r])=>({name,l:r.split(' ').map((s,i)=>make(s,C.default_notional*C.split[i]/100))})).filter(p=>p.l.every(x=>x&&ok(byId[x.id])&&x.usd<=W.maxOf(byId[x.id]))&&simulate(p.l).total<=cap)
}
function rule(c){
 if(!ok(c)||c.pegged||c.cats.includes('stablecoins'))return '';
 const fixed=R;
 if(Object.hasOwn(fixed,c.sym))return fixed[c.sym];
 const is=(str)=>str.split(' ').includes(c.sym);
 if(is('WIF PENGU BONK')||c.meme||c.bps===100)return R.meme;
 if(is(R.ai)||c.cats.some(x=>['ai','ai-agents','depin'].includes(x))||W.scope('depin').includes(c))return R.ai;
 if(is('JUP RAY JTO')||c.home==='solana')return R.solana;
 if(is('MORPHO BIO ZEN')||c.home==='base')return R.base;
 if(is('ASTER CAKE TWT')||c.home==='bnb')return R.bnb;
 return R.fallback
}
function mates(c,span='d',forCart=false){
 const order=rule(c);if(!order)return [];
 const out=[];
 for(const group of [order,R.fallback]){
 const set=[];
 for(const sym of group.split(' ')){
 const d=symbol(sym);if(!ok(d)||P13.owns(d)||d.id===c.id||inCart(d)||out.some(x=>x.id===d.id)||!W.hasLine(d,span))continue;
 const chain=landOf(d);
 if(!d.chains.includes(chain)||Q.NET[chain]?.gas>.25||W.roomOn(d,chain)<25)continue;
 set.push(make(d,25,chain))
 }
 out.push(...set.sort((a,b)=>forCart&&c.id==='ethena'&&(a.id==='solana'||b.id==='solana')?Number(b.id==='solana')-Number(a.id==='solana'):Number(held(byId[a.id])>0)-Number(held(byId[b.id])>0)));
 if(out.length>=2)break
 }
 return out.slice(0,2)
}
function pack(c,span='d'){
 if(P13.owns(c))return null;
 if(c.sym==='BTC')return homePacks().find(x=>x.l[0].id===c.id)||null;
 const a=mates(c,span);if(a.length<2||W.maxOf(c)<C.split[0])return null;
 return {l:[make(c,C.split[0]),...a.map((x,i)=>({...x,usd:C.split[i+1]}))]}
}
function merged(l){
 const out=S.cart.map(x=>({...x,chain:landOf(byId[x.id])}));
 for(const x of l){const y=out.find(v=>v.id===x.id);if(y)y.usd+=x.usd;else out.push({...x})}
 return out
}
function items(l,remove=false){
 return `<div class="s-items">${l.map(({id,usd:n,chain},i)=>`<span>${pic(byId[id],32,{on:chain})}<strong>${esc(byId[id].sym)}</strong> ${usd(n)}${remove?button('trim',i,'Remove'):''}</span>`).join('')}</div>`
}
function summary(l){
 const q=simulate(l),extra=l.some(x=>S.cart.some(y=>x.id===y.id))?simulate(merged(l)).total-simulate(S.cart).total:null;
 return `<p class="s-signs">${l.length} coins · ${q.sigs.length} signature${q.sigs.length===1?"":"s"}</p><p class="s-total">${cents(q.total)} with costs <span>· +${W.lolText(q.lol)} LOL</span>${extra===null?'':`<small>${cents(extra)} extra in your cart</small>`}</p>`
}
function box(p){
 if(!p)return '';
 const key=JSON.stringify(p.l);
 return `<section class="s-box" data-recipe="${p.name||'custom'}"><h3>${p.name||'Buy 3 as a pack'}</h3>${items(p.l)}${summary(p.l)}<div class="s-actions">${button('trio',key,'Add all 3 · $100','main')}${button('adjust',key,'Edit')}</div></section>`
}
function addAll(l){
 const sum=merged(l),fail=msg=>{close();fresh({note:msg});S.live=msg;draw(true)};
 if(!l.length||sum.length>20)return fail((byId[l.at(-1)?.id]?.sym||'Pack')+' needs room. A cart holds 20 coins.');
 for(const x of l){
 const c=byId[x.id],y=sum.find(z=>z.id===x.id);
 if(!ok(c)||!Number.isInteger(x.usd)||x.usd<5||!c.chains.includes(y.chain)||y.usd>(c.pt?W.maxOf(c):W.roomOn(c,y.chain)??c.room))return fail((c?.sym||'This coin')+" can't be bought right now. Nothing was added.")
 }
 simulate(sum);const back=S.cart,land=S.land;S.land={...land};S.cart=sum.map(({id,usd,chain})=>{S.land[id]=chain;return {id,usd}});
 close();fresh({pack:true,n:l.length,id:l[0].id,usd:l.reduce((z,x)=>z+x.usd,0),back,land});draw(true)
}
let draft;
const resize=n=>{
 let left=n;
 const weighted=!draft.equal&&draft.l.length>1&&draft.l.some(x=>x.id===draft.first);
 for(const x of draft.l){
   const fraction=weighted?(x.id===draft.first?0.5:0.5/(draft.l.length-1)):1/draft.l.length;
   x.usd=Math.floor(n*fraction);left-=x.usd;
 }
 draft.l[0].usd+=left;draft.error=''
};
ACT.trio=a=>addAll(JSON.parse(a));
ACT.adjust=a=>{const l=JSON.parse(a);draft={l,first:l[0].id};return open('trio')};
ACT.resize=a=>{
 const n=a==='custom'?Number(document.getElementById('spend-pack').value):Number(a);
 if(n<20||n>100000||!Number.isInteger(n)){draft.error='Choose whole dollars from $20 to $100,000.';return}resize(n)
};
ACT.trim=i=>{if(draft.l.length===1)return close();draft.l.splice(+i,1)};
ACT.packEven=()=>{draft.equal=!draft.equal;resize(draft.l.reduce((s,x)=>s+x.usd,0))};
OVER.trio=()=>sheet('Edit your pack',`<div class="s-edit">${items(draft.l,true)}${summary(draft.l)}
<div class="s-actions">${[50,100,250].map(n=>button('resize',n,usd(n))).join('')}${button('packEven','',draft.equal?'Original split':'Equal split')}</div>
<label>Custom $ <input type="number" id="spend-pack" value="${draft.l.reduce((s,x)=>s+x.usd,0)}" min="20"></label> ${button('resize','custom','Apply')}
<p role="status">${draft.error||''}</p>${button('trio',JSON.stringify(draft.l),'Add '+draft.l.length+' to cart','main')}</div>`);
let cache;
function popular(){
 const stamp=JSON.stringify([S.who,S.wallet?.accounts,S.wallet?.money,S.declines,S.orders?.map(o=>o.status)]);
 if(cache?.stamp===stamp)return cache;
 const pool=W.breakout('home',W.coins,S.times.home===3?0:S.times.home??Math.max(0,['d','w','m'].indexOf(F.shelves.periods.home))).list.slice(5).filter(c=>ok(c)&&!inCart(c)&&!c.pegged&&!c.backed&&!c.oddv&&(c.line&8)&&!P13.owns(c)&&c.dex>0&&c.buys+c.sells>0);
 const score=x=>x.swaps*(F.popular.rank==="swaps_pace"?globalThis.WRank9.pace(byId[x.id]):1);
 const a=pool.map(c=>({id:c.id,sym:c.sym,swaps:c.buys+c.sells,dex:c.dex,avg:c.dex/(c.buys+c.sells),pool:c.pool})).sort((a,b)=>score(b)-score(a)||b.dex-a.dex||b.pool-a.pool||a.id.localeCompare(b.id));
 const floor=a.filter(x=>x.avg>=F.popular.trade_floor).length>=F.popular.min?F.popular.trade_floor:F.popular.fallback;
 return cache={stamp,floor,removed:a.filter(x=>x.avg<F.popular.trade_floor),list:a.filter(x=>x.avg>=floor).slice(0,F.popular.length)}
}
const subtitle=(name,raw)=>({'A faster week':F.copy.week,'Heavy buying':'More buys than sells in the pools we track','High turnover':'A lot of trading for their size','Volume spikes':'Trading well above their usual day','Fresh launches':'Trading pools opened recently','Deep liquidity':'The deepest pools, so big orders move the price less'}[name]||(/[÷≥]|ratio|baseline|bps/i.test(raw)?'Based on activity in the pools we track.':raw));
function row(page,id){
 if(id==='ptoks'&&S.restricted)return '';
 const head=W.head(page,id,null,id==='ptoks'?{all:['perps/tokens','all9|All Perp Tokens']}:{});if(id==='trios')return head+'<div class="s-home">'+homePacks().map(box).join('')+'</div>';
 if(id==='ptoks')return head+P13.pitch()+rail();
 if(id==='popular'&&P13.active())return head+P13.recs(popular().list);
 const week=id==='week',list=week?W.coins.filter(c=>ok(c)&&c.line&1&&c.x7>1).sort((a,b)=>b.x7-a.x7||b.vol-a.vol||b.pool-a.pool||a.id.localeCompare(b.id)).slice(0,F.popular.length):popular().list.map(v=>byId[v.id]),span=week?'w':W.homeSpan(),opts=W.deck(list,span);
 return head+W.track(list.map((c,i)=>W.tile(c,{span,...opts[i],tail:i>=3})).join(''))
}
function aisle(k,list,span){
 let first;
 for(const c of list){const p=pack(c,span);if(p&&simulate(p.l).total<=cap){first=p;break}}
 return (first?'<div class="s-aisle">'+box(first)+'</div>':'')+(!S.restricted&&['memes','solana-memes','hyperevm'].includes(k)?feature():'')
}
// Per-share prices come from the same snapshot as the product facts.
const flag="Perp Tokens aren't available in your region.";
const approvedSet=new Set,identity=id=>JSON.stringify([S.who,S.wallet?.name,S.wallet?.accounts,id]),approved=c=>approvedSet.has(identity(c.id));
const resetConsent=()=>{approvedSet.clear();S.seenPT=false};
async function listConsent(list,commit){
 if(S.restricted)return;
 const item=list.find(x=>byId[x.id].pt&&!approved(byId[x.id]));
 if(!item)return commit();
 await open('loss',{id:item.id,n:item.usd,action:'list',list,commit})
}
const routes={BTC:['BTC','iVOL','VOL'],ETH:['BTC, ETH and SOL','iBEAR','BEAR'],HYPE:['BTC and HYPE','BULL','iBULL']};routes.SOL=routes.ETH;
const basket=c=>routes[c.lev===6?'BTC':c.lev===2?'ETH':'HYPE'][0];
const plus=(c,n=S.amt)=>{
 if(!c.sale||S.restricted)return '';
 const u=Math.min(Math.max(10,n),globalThis.WLVol.remaining(c)),inBag=S.cart.find(x=>x.id===c.id);
 if(u<10)return inBag?'<a href="#/cart" class="w-add p-plus" aria-label="Review cart">✓</a>':'';
 return `<button class="w-add p-plus ${inBag?'in-bag':''}" aria-label="${c.name} · Add ${usd(u)}" ${go('addUsd',c.id+':'+u)}><span>${ico('plus')}</span>${inBag?'<b>'+usd(inBag.usd)+'</b>':''}</button>`
};
const periods={d:['24H',24,'d1'],w:['7D',168,'d7'],m:['30D',720,'d30'],y:['Since Sep 30',Infinity,'since']};
const tabs=()=>`<div class="p-time nav-period">${Object.entries(periods).map(([s,[label]])=>`<button ${go('ptSpan',s)} aria-pressed="${(S.ptSpan||'d')===s}">${label}</button>`).join('')}</div>`;
ACT.ptSpan=k=>{S.ptSpan=k;draw(true)};
ACT.ptFilter=k=>{S.ptFilter=k;draw(true)};
function navPrice(c,period,detail){
 const h=globalThis.WD.ptok?.t?.[c.sym]?.h||[],[label,hours]=periods[period];
 const end=Math.floor((globalThis.WD.ptok?.at||0)/36e5)*36e5;
 const points=h.filter(([at,y])=>at>=end-hours*36e5&&at<=end&&Number.isFinite(y));
 const blank='<div class="nav-blank">Hourly NAV unavailable</div>';
 if(points.length<2||points.at(-1)[0]<end-36e5)return blank;
 const start=hours===Infinity?points[0][0]:end-hours*36e5;
 let path='',last=0;
 const lo=Math.min(...points.map(p=>p[1])),hi=Math.max(...points.map(p=>p[1]));
 for(const [at,v] of points){
  const x=300*(at-start)/(end-start),y=detail?(lo===hi?50:72-47*(v-lo)/(hi-lo)):(lo===hi?46:58-23*(v-lo)/(hi-lo));
  path+=(at-last===36e5?'L':'M')+x.toFixed(2)+' '+y.toFixed(2);last=at
 }
 if(!path.includes('L'))return blank;
 return `<svg class="nav-tape w-spark" data-points="${points.length}" role="img" aria-label="${c.sym} hourly NAV · ${label} · Dec 25" viewBox="0 0 300 100" preserveAspectRatio="none"><path class="w-spark__l" vector-effect="non-scaling-stroke" d="${path}"/></svg>`
}
function token(c,detail=false){
 if(S.restricted)return '';
 if(!c.sale)return `<div class="offline-pt">${pic(c,32)} <b>${c.sym}</b> View only</div>`;
 const basket=c.exposure.split(/long |short /)[1],s=S.ptSpan||'d';
 const gains=Object.entries(periods).map(([k,[name]],i)=>`<span class="nav-mark ${s===k?'selected':''}" data-period="${k}">${name}<b data-start="${navBase[c.sym]?.[i]}">${navBase[c.sym]?.[i]?'$'+Number(navBase[c.sym][i].toPrecision(3)):'—'}</b></span>`).join('');
 return `<article class="w-tile p-card s-token w-paint--${c.paint}" data-coin="${c.id}">
 ${detail?'':`<a class="w-tile__look" href="${href('perps/tokens/'+c.sym)}" aria-label="${c.name}"></a>`}
 <div class="s-id"><strong>${c.lev}× ${c.side===1?'long':'short'}</strong><span>${basket}</span></div>
 <div class="s-symbol">${pic(c,24)} ${c.sym}</div><div class="p-buy">${detail?'':plus(c)}</div>
 <div class="s-nav">NAV $${detail?c.px:c.px.toPrecision(5)} · ${periods[s][0]}</div>
 ${navPrice(c,s,detail)}
 <div class="nav-marks" aria-label="Starting NAV for each period">${gains}</div>
 <div class="pt-size">Start NAV above · Vault $${(c.vaultSize/1000).toFixed(1)}K · Dec 25</div></article>`
}
function rail(all=false){
 const l=P13.lead(ptoks.filter(c=>c.sale));if(all)l.push(...ptoks.filter(c=>c.sale&&!l.includes(c)));
 return `<div class="s-rail">${W.track(l.map(c=>token(c)).join(''))}</div>`
}
function feature(){
 return S.restricted?'':`<section class="s-feature"><header><h2>Perp Tokens</h2><a href="${href('perps/tokens')}">All Perp Tokens ›</a></header>${rail(true)}</section>`
}
function ptPage(){
 if(S.restricted)return '<p class="w-none">'+flag+'</p>';
 const k=S.ptFilter||'All',l=ptoks.filter(c=>k==='All'||c.sale&&({'Long':c.side===1,'Short':c.side===-1,'BTC':c.lev===6,'Multi-asset':c.of.length>1,'HYPE':c.lev===3}[k]));
 return `<section class="s-cat"><header><h1>Perp Tokens</h1>${tabs()}</header><p>Leveraged tokens by Ensemble on HyperEVM.</p>
 <div class="s-filter">${['All','Long','Short','BTC','Multi-asset','HYPE'].map(s=>`<button aria-pressed="${s===k}" ${go('ptFilter',s)}>${s}</button>`).join('')}</div>
 
 <div class="p-picks s-grid">${l.filter(c=>c.sale).map(c=>token(c)).join('')}</div>
 <p>Made for days, not weeks. Any of these can go to zero. Ensemble marks · Dec 25.</p>
 ${k==='All'?`<details class="view-pt"><summary>View-only tokens (3)</summary>${l.filter(c=>!c.sale).map(c=>token(c)).join('')}</details>`:''}</section>${globalThis.Sim14?.panel()||''}<wl-signals data-page="ptoks"></wl-signals>`
}
function ask(action,arg){
 const [id,u]=arg.split(':'),c=byId[id],n=Math.min(WLVol.remaining(c),Math.max(10,+(u||S.amt)));
 if(n<10){W.fresh({note:'No room for another $10. Review your cart.'});return true}
 if(u)arg=id+':'+n;
 if(!c.sale||S.restricted)return true;
 if(S.mode!=='now'&&action!=='pt.buy'){open('separate',{action,arg});return true}
 if(approved(c))return false;
 open('loss',{id,n,action,arg});return true
}
OVER.separate=({action,arg})=>sheet('Use a separate order',`<p>Turtle and Fox only support spot coins. Keep those coins for later and start an instant order for this token.</p>${button('separate',JSON.stringify([action,arg]),'Separate order','main')}${button('close','','Go back')}`);
ACT.separate=a=>{let [action,arg]=JSON.parse(a);close();return open('loss',{id:arg.split(':')[0],n:+arg.split(':')[1]||S.amt,action,arg,separate:true})};
OVER.loss=({id,n,action})=>{
 const c=byId[id],d=c.side===1?'up':'down',other=d==='up'?'down':'up',b=basket(c);
 return sheet(c.name,`<div class="s-edit"><p>${c.sym} targets ${c.lev}× ${c.side===1?'long':'short'} exposure to ${b}. Rebalancing can make the result differ from the target.</p><strong>Made for days, not weeks. It can go to zero.</strong>
 <div class="s-actions">${button('agreePT',id,(action==='pt.buy'?'Buy ':'Add ')+usd(n),'main')}${button('detailsPT',c.sym,'See details')}</div><small>Demo · No real funds</small></div>`)
};
ACT.detailsPT=s=>{close();W.visit('perps/tokens/'+s)};
ACT.agreePT=async id=>{
 const {action,arg,separate,list,commit}=S.over;
 if(separate){S.savedMode=S.mode;S.mode='now';S.heldCart=S.cart;S.cart=[]}
 approvedSet.add(identity(id));if(list){if(!list.some(x=>byId[x.id].pt&&!approved(byId[x.id])))close();await listConsent(list,commit)}else {close();await W.run(action,arg)}draw(true)
};
function hedge(){
 const v=Math.max(held(byId.bitcoin),P13.active()?P13.plan.profile.btcUsd:0);if(v<120||S.restricted)return '';
 const n=globalThis.WLVol.suggest(v);
 if(!n||P13.owns(pt('VOL')))return '';
 return `<section class="s-hedge"><h3>Hedge your BTC for a day or two</h3><p>${usd(n)} of VOL targets short exposure against part of your BTC. It can drift and lose value even when BTC falls.</p>${button('addUsd','pt-vol:'+n,'Add '+usd(n)+' of VOL')}</section>`
}
function direction(c){
 const b=basket(c),k=c.lev;
 return `<div class="s-bet"><a href="${href('perps/tokens/'+c.sym)}"><b>${k}× ${c.side===1?'long':'short'}</b> · ${c.side===1?'$10 moves like $'+10*k+' of '+b+', up or down':'gains when '+b+(k===6?' falls, loses when it rises':' fall, loses when they rise')} <small>· ${c.sym}</small></a>${plus(c)}</div>`
}
// When the viewed coin is held, keep the pack action but switch the entire
// recipe. Prefer eligible peers on this network over a cross-chain fallback.
function related(c){
 if(!P13.active()||!P13.owns(c)||!rule(c))return null;
 const score=x=>x.l.reduce((n,l)=>n+(l.chain===c.home?2:0)+(byId[l.id].cats.some(t=>c.cats.includes(t))?1:0),0);
 return homePacks().slice().sort((x,y)=>score(y)-score(x))[0]||null;
}
function bundle(id,chosen){
 const c=byId[id],span=S.look.span?.[id]||S.look.defaultTab?.[id]||'d',p=pack(c,span==='k'?'d':span)||related(c),pair=routes[c.sym];
 return box(p)+(!S.restricted&&pair&&ok(c)?`<section class="s-pair"><h3>${c.sym==='BTC'?'Trade BTC with leverage':'Trade '+pair[0]+' at '+pt(pair[1]).lev+'×'}</h3>${direction(pt(pair[1]))}${(c.sym==='BTC'&&hedge())||direction(pt(pair[2]))}${c.sym==='BTC'?'<a class="s-link" href="#/perps/BTC">Trade BTC perp →</a>':''}<p>Made for days, not weeks.</p></section>`:'')
}
W.part('bundle',bundle);
function offer(){
 if(!S.cart.length||S.cart.length>=20||S.route.name!=='cart')return '';
 const wrap=s=>`<div class="s-offer">${s}</div>`;
 for(const {name,l} of homePacks()){
 const miss=l.filter(x=>!inCart(byId[x.id]));
 if(miss.length===1){let c=byId[miss[0].id];return wrap('Finish your '+name+' · '+button('addUsd',c.id+':25','Add '+c.sym+' $25'))}
 }
 if(S.seenPT&&inCart(byId.bitcoin)&&!S.restricted&&!inCart(pt('iVOL'))&&S.mode==='now')return wrap(direction(pt('iVOL')));
 const c=byId[[...S.cart].sort((a,b)=>b.usd-a.usd)[0].id],x=mates(c,'d',true)[0];
 return x?wrap('Add '+esc(byId[x.id].sym)+' to this order '+button('trio',JSON.stringify([x]),'+ $25')):''
}
const hideProduct=x=>!byId[x.id]?.pt;
let hidden;
function region(val){
 resetConsent();S.restricted=!!val;S.live=val?'Restricted region':'Open region';S.fresh=null;close();
 if(val){hidden={who:S.who,cart:S.cart.filter(x=>!hideProduct(x)),money:S.wallet?.money.filter(x=>!hideProduct(x))||[],orders:S.orders};S.cart=S.cart.filter(hideProduct);if(S.wallet)S.wallet.money=S.wallet.money.filter(hideProduct);S.orders=S.orders.filter(o=>!JSON.stringify(o).includes('pt-'));if(S.heldCart)S.heldCart=S.heldCart.filter(hideProduct);S.seenPT=false}
 else if(hidden&&hidden.who===S.who){S.cart.push(...hidden.cart.slice(0,20-S.cart.length));if(S.wallet)S.wallet.money.push(...hidden.money);S.orders=[...S.orders,...hidden.orders.filter(o=>!S.orders.some(y=>y.id===o.id))];hidden=null}
 P13.apply(false);W.save();draw(true)
}
ACT.region=v=>region(+v);
globalThis.SH={merged,addAll,listConsent,resetConsent,row,box,pack,homePacks,popular,offer,simulate,small,aisle,hedge,bundle,feature,token,tabs,ptPage,ask,approved,subtitle,flag,region};
ACT.splitPT=()=>{S.splitDraft=structuredClone({cart:S.cart,land:S.land,mode:S.beforeSplitMode||S.mode,dest:S.dest,pay:S.pay,payPlan:S.payPlan,heldCart:null});
 delete S.beforeSplitMode;S.heldCart=S.cart.filter(x=>byId[x.id].pt);S.cart=S.cart.filter(x=>!byId[x.id].pt);S.payPlan={};draw(true)};

// No extra data request until the shopper approaches the deeper shelves.
const io=new IntersectionObserver(events=>{
 for(const e of events)if(e.isIntersecting){
  const el=e.target;io.unobserve(el);
  W.need('js/discovery').then(()=>{if(el.isConnected){el.ready=true;Explore14.update(el)}},
   ()=>{el.innerHTML='<button>Retry loading more rows</button>';el.firstChild.onclick=()=>io.observe(el)})
 }
},{rootMargin:'450px'});
customElements.define('wl-signals',class extends HTMLElement{
 connectedCallback(){io.observe(this)}
 disconnectedCallback(){io.unobserve(this)}
});
W.AFTER.push(()=>{
 const el=document.querySelector('wl-signals');
 if(el?.ready)Explore14.update(el)
});
