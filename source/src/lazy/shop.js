// Dec 25 snapshot. Load after the storefront, sharing checkout's quote and cart state.
const W=globalThis.W,Q=globalThis.WP,{ACT,OVER,S,byId,ptoks,href,go,esc,ico,pic,usd,cents,open,close,draw,sheet,fresh,landOf}=W;
const pt=s=>ptoks.find(c=>c.sym===s),held=c=>W.holdingOf(c.id)?.usd||0,inCart=c=>S.cart.some(x=>x.id===c.id);
const ok=c=>c?.sale&&!c.stock&&!c.counsel&&!c.pt&&!c.fund&&!S.declines[c.id]&&!globalThis.WRank9.blocked(c);
const symbol=s=>W.coins.find(c=>c.sym===s&&c.sale&&!c.stock);
const button=(a,k,label,cls='')=>`<button type="button" class="s-btn ${cls}" ${go(a,k)}>${label}</button>`;
const fmt=n=>(n>0?'+':'−')+Math.abs(n).toFixed(1)+'%';

const small=(c,n,where)=>{
 if(!ok(c)||n<5||n>=100||W.maxOf(c)<100)return '';
 const quote=v=>simulate([{id:c.id,usd:v}],where==='line'&&S.manualPay?S.pay:null);
 const q=quote(n),big=quote(100);
 if(q.netSum<=5*n||q.netSum!==big.netSum||q.by[0].key!==big.by[0].key)return '';
 return `<div class="s-small"><span>Network cost is ${cents(q.netSum)} whether you buy ${usd(n)} or $100.${q.bridge!==big.bridge?' Bridge quoted separately.':''}</span>${button('hundred',where+':'+c.id,'Make it $100')}</div>`
};
ACT.hundred=a=>{
 const [k,id]=a.split(':'); if(!ok(byId[id])||W.maxOf(byId[id])<100)return ACT.whynot(id);
 if(k==='line'){const back=S.cart;S.cart=back.map(x=>x.id===id?{...x,usd:100}:x);fresh({note:byId[id].sym+' set to $100',back})}
 else ACT['coin.amt'](id+':100');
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
const recipes=[['Solana starter','SOL JUP RAY'],['AI trio','VVV VIRTUAL RENDER'],['Meme trio','WIF BONK PENGU'],['Three majors','BTC ETH SOL']];
function homePacks(){
 return recipes.map(([name,r])=>({name,l:r.split(' ').map((s,i)=>make(s,i?25:50))})).filter(p=>p.l.every(x=>x&&ok(byId[x.id]))&&simulate(p.l).total<=10200)
}
function rule(c){
 if(!ok(c)||c.pegged||c.cats.includes('stablecoins'))return '';
 const fixed={SOL:'JUP RAY JTO',BTC:'SOL ETH HYPE JUP',ETH:'SOL HYPE VIRTUAL JUP',HYPE:'SOL JUP RAY'};
 if(fixed[c.sym])return fixed[c.sym];
 const is=(str)=>str.split(' ').includes(c.sym);
 if(is('WIF PENGU BONK')||c.meme||c.bps===100)return 'WIF BONK PENGU FARTCOIN';
 if(is('VVV VIRTUAL RENDER')||c.cats.some(x=>['ai','ai-agents','depin'].includes(x))||W.scope('depin').includes(c))return 'VVV VIRTUAL RENDER';
 if(is('JUP RAY JTO')||c.home==='solana')return 'SOL JUP RAY JTO';
 if(is('MORPHO BIO ZEN')||c.home==='base')return 'VIRTUAL VVV MORPHO';
 if(is('ASTER CAKE TWT')||c.home==='bnb')return 'CAKE ASTER TWT';
 return 'SOL JUP HYPE'
}
function mates(c,span='d'){
 const order=rule(c);if(!order)return [];
 const out=[];
 for(const group of [order,'SOL JUP HYPE']){
 const set=[];
 for(const sym of group.split(' ')){
 const d=symbol(sym);if(!ok(d)||d.id===c.id||inCart(d)||out.some(x=>x.id===d.id)||!W.hasLine(d,span))continue;
 const chain=sym==='ETH'&&c.sym==='BTC'?'base':landOf(d);
 if(!d.chains.includes(chain)||Q.NET[chain]?.gas>.25||W.roomOn(d,chain)<25)continue;
 set.push(make(d,25,chain))
 }
 out.push(...set.sort((a,b)=>Number(held(byId[a.id])>0)-Number(held(byId[b.id])>0)));
 if(out.length>=2)break
 }
 return out.slice(0,2)
}
function pack(c,span='d'){
 const a=mates(c,span);if(a.length<2||W.maxOf(c)<50)return null;
 return {l:[make(c,50),...a]}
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
 const q=simulate(l),extra=S.cart.length?simulate(merged(l)).total-simulate(S.cart).total:null;
 return `<p class="s-total">${cents(q.total)} total <span>· +${W.lolText(q.lol)} LOL</span>${extra===null?'':`<small>${cents(extra)} extra in your cart</small>`}</p>`
}
function box(p){
 if(!p)return '';
 const key=JSON.stringify(p.l);
 return `<section class="s-box" data-recipe="${p.name||'custom'}"><h3>${p.name||'Buy 3 as a pack'}</h3>${items(p.l)}${summary(p.l)}<div class="s-actions">${button('trio',key,'Add all 3','main')}${button('adjust',key,'Edit')}</div></section>`
}
function addAll(l){
 const sum=merged(l),fail=msg=>{close();fresh({note:msg});S.live=msg;draw(true)};
 if(!l.length||sum.length>20)return fail((byId[l.at(-1)?.id]?.sym||'Pack')+' needs room. A cart holds 20 coins.');
 for(const x of l){
 const c=byId[x.id],y=sum.find(z=>z.id===x.id);
 if(!ok(c)||!Number.isInteger(x.usd)||x.usd<5||!c.chains.includes(y.chain)||y.usd>(W.roomOn(c,y.chain)??c.room))return fail((c?.sym||'This coin')+' can’t be added. Your cart is unchanged.')
 }
 simulate(sum);const back=S.cart,land=S.land;S.land={...land};S.cart=sum.map(({id,usd,chain})=>{S.land[id]=chain;return {id,usd}});
 close();fresh({n:l.length,id:l[0].id,usd:l.reduce((z,x)=>z+x.usd,0),back,land});draw(true)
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
ACT.even=()=>{draft.equal=!draft.equal;resize(draft.l.reduce((s,x)=>s+x.usd,0))};
OVER.trio=()=>sheet('Edit your pack',`<div class="s-edit">${items(draft.l,true)}${summary(draft.l)}
<div class="s-actions">${[50,100,250].map(n=>button('resize',n,usd(n))).join('')}${button('even','',draft.equal?'Original split':'Equal split')}</div>
<label>Custom $ <input type="number" id="spend-pack" value="${draft.l.reduce((s,x)=>s+x.usd,0)}" min="20"></label> ${button('resize','custom','Apply')}
<p role="status">${draft.error||''}</p>${button('trio',JSON.stringify(draft.l),'Add '+draft.l.length+' to cart','main')}</div>`);
let cache;
function popular(){
 const stamp=JSON.stringify([S.who,S.wallet?.accounts,S.wallet?.money,S.declines,S.orders?.map(o=>o.status)]);
 if(cache?.stamp===stamp)return cache;
 const pool=W.breakout('home').list.slice(5).filter(c=>ok(c)&&!inCart(c)&&!c.pegged&&!c.backed&&!c.oddv&&(c.line&8)&&held(c)<1&&c.dex>0&&c.buys+c.sells>0);
 const a=pool.map(c=>({id:c.id,sym:c.sym,swaps:c.buys+c.sells,dex:c.dex,avg:c.dex/(c.buys+c.sells),pool:c.pool})).sort((a,b)=>b.swaps-a.swaps||b.dex-a.dex||b.pool-a.pool||a.id.localeCompare(b.id));
 const floor=a.filter(x=>x.avg>=50).length>=5?50:25;
 return cache={stamp,floor,removed:a.filter(x=>x.avg<50),list:a.filter(x=>x.avg>=floor).slice(0,12)}
}
const subtitle=(name,raw)=>({'A faster week':'Trading more this week than in the month before','Heavy buying':'More buys than sells in the pools we track','High turnover':'A lot of trading for their size','Volume spikes':'Trading well above their usual day','Fresh launches':'Trading pools opened recently','Deep liquidity':'The deepest pools, so big orders move the price less'}[name]||(/[÷≥]|ratio|baseline|bps/i.test(raw)?'Based on activity in the pools we track.':raw));
function row(page,id){
 if(id==='ptoks'&&S.restricted)return '';
 const head=W.head(page,id,null,id==='ptoks'?{all:['perps/tokens','all9|All 9 Perp Tokens']}:{});if(id==='trios')return head+'<div class="s-home">'+homePacks().map(box).join('')+'</div>';
 if(id==='ptoks')return head+rail();
 const week=id==='week',list=week?W.coins.filter(c=>ok(c)&&c.line&1&&c.x7>1).sort((a,b)=>b.x7-a.x7).slice(0,12):popular().list.map(v=>byId[v.id]),span=week?'w':'d',opts=W.deck(list,span);
 return head+W.track(list.map((c,i)=>W.tile(c,{span,...opts[i]})).join(''))
}
function aisle(k,list,span){
 let first;
 for(const c of list){const p=pack(c,span);if(p&&simulate(p.l).total<=10200){first=p;break}}
 return (first?'<div class="s-aisle">'+box(first)+'</div>':'')+(!S.restricted&&['memes','solana-memes','hyperevm'].includes(k)?feature():'')
}
// No NAV tape was supplied. A dated mark and a labeled BTC path are separate observations.
const flag="Perp Tokens aren't available in your region.";
const approvedSet=new Set,approved=c=>approvedSet.has(c.id);
const routes={BTC:['BTC','iVOL','VOL'],ETH:['BTC, ETH and SOL','iBEAR','BEAR'],HYPE:['BTC and HYPE','BULL','iBULL']};routes.SOL=routes.ETH;
const basket=c=>routes[c.lev===6?'BTC':c.lev===2?'ETH':'HYPE'][0];
const plus=(c,n=S.amt)=>{
 if(!c.sale||S.restricted)return '';
 const u=Math.max(10,n),inBag=S.cart.find(x=>x.id===c.id);
 return `<button class="w-add p-plus ${inBag?'in-bag':''}" aria-label="${c.name} · Add ${usd(u)}" ${go('addUsd',c.id+':'+u)}><span>${ico('plus')}</span>${inBag?'<b>'+usd(inBag.usd)+'</b>':''}</button>`
};
const tabs=()=>`<div class="p-time">${['d','w','m'].map((s,i)=>`<button ${go('ptSpan',s)} aria-pressed="${(S.ptSpan||'d')===s}">${['1D','7D','30D'][i]}</button>`).join('')}</div>`;
ACT.ptSpan=k=>{S.ptSpan=k;W.lines(k);draw(true)};
ACT.ptFilter=k=>{S.ptFilter=k;draw(true)};
function token(c,detail=false){
 if(S.restricted)return '';
 let s=S.ptSpan||'d',btc=byId.bitcoin;
 return `<article class="w-tile p-card s-token w-paint--${c.paint}" data-coin="${c.id}" data-span="${s}">
 ${c.sale?W.spark(btc,s,{top:43,bot:71,end:97}):'<p class="s-missing">Price history unavailable</p>'}
 ${detail||!c.sale?'':`<a class="w-tile__look" href="${href('perps/tokens/'+c.sym)}" aria-label="${c.name}"></a>`}
 <div class="s-id"><strong>${c.exposure}</strong><span>${pic(c,24)} ${c.sym}</span></div>
 <div class="p-buy">${detail?'':plus(c)}</div>
 ${c.sale?`<div class="s-nav">NAV ${cents(Math.round(c.px*100))} · Dec 25</div><div class="s-ref">BTC ${({d:'24H',w:'7D',m:'30D'})[s]}</div><dl class="p-stats"><div><dt>Vault</dt><dd>${c.sym==='iVOL'?'$30K':'—'}</dd></div><div><dt>30D</dt><dd>${fmt(c.d30)}</dd></div><div><dt>Min</dt><dd>$10</dd></div></dl>`:''}</article>`
}
function rail(){
 const l=ptoks.filter(c=>c.sale);
 return `<div class="s-rail">${tabs()}${W.track(l.map(c=>token(c)).join(''))}</div>`
}
function feature(){
 return S.restricted?'':`<section class="s-feature"><header><h2>Perp Tokens</h2><a href="${href('perps/tokens')}">All 9 Perp Tokens ›</a></header>${rail()}</section>`
}
function ptPage(){
 if(S.restricted)return '<p class="w-none">'+flag+'</p>';
 const k=S.ptFilter||'All',l=ptoks.filter(c=>k==='All'||c.sale&&({'Long':c.side===1,'Short':c.side===-1,'BTC':c.lev===6,'Multi-asset':c.of.length>1,'HYPE':c.lev===3}[k]));
 return `<section class="s-cat"><header><h1>Perp Tokens</h1>${tabs()}</header><p>Several times the move, up or down, in one token. By Ensemble on HyperEVM.</p>
 <div class="s-filter">${['All','Long','Short','BTC','Multi-asset','HYPE'].map(s=>`<button aria-pressed="${s===k}" ${go('ptFilter',s)}>${s}</button>`).join('')}</div>
 <div class="p-picks s-grid">${l.slice(0,5).map(c=>token(c)).join('')}</div><p>Made for days, not weeks. Any of these can go to zero.</p>
 ${l.length>5?'<div class="p-picks s-grid">'+l.slice(5).map(c=>token(c)).join('')+'</div>':''}
 <p>Charts show BTC, not token NAV. Dec 25 marks from Ensemble. A dash means the vault size wasn’t supplied.</p></section>`
}
function ask(action,arg){
 const [id,u]=arg.split(':'),c=byId[id],n=Math.max(10,+(u||S.amt));
 if(!c.sale||S.restricted)return true;
 if(S.mode!=='now'&&action!=='pt.buy'){open('separate',{action,arg});return true}
 if(approved(c))return false;
 open('loss',{id,n,action,arg});return true
}
OVER.separate=({action,arg})=>sheet('Use a separate order',`<p>Turtle and Fox only support spot coins. Keep those coins for later and start an instant order for this token.</p>${button('separate',JSON.stringify([action,arg]),'Separate order','main')}${button('close','','Go back')}`);
ACT.separate=a=>{let [action,arg]=JSON.parse(a);close();return open('loss',{id:arg.split(':')[0],n:+arg.split(':')[1]||S.amt,action,arg,separate:true})};
OVER.loss=({id,n,action})=>{
 const c=byId[id],d=c.side===1?'up':'down',other=d==='up'?'down':'up',b=basket(c);
 return sheet(c.name,`<div class="s-edit"><p>${b} ${d} 5% in a day: about +${c.lev*5}%. ${b} ${other} 5%: about −${c.lev*5}%.</p><p>Last 30 days: ${fmt(c.d30)}. Since Sep 30: ${fmt(c.since)}.</p><strong>Made for days, not weeks. It can go to zero.</strong>
 <div class="s-actions">${button('agreePT',id,(action==='pt.buy'?'Buy ':'Add ')+usd(n),'main')}${button('detailsPT',c.sym,'See details')}</div><small>Demo · No real funds</small></div>`)
};
ACT.detailsPT=s=>{close();W.visit('perps/tokens/'+s)};
ACT.agreePT=async id=>{
 const {action,arg,separate}=S.over;
 if(separate){S.savedMode=S.mode;S.mode='now';S.heldCart=S.cart;S.cart=[]}
 close();approvedSet.add(id);await W.run(action,arg);draw(true)
};
function hedge(){
 const v=held(byId.bitcoin);if(v<120||S.restricted)return '';
 const n=Math.round(v/60)*5;
 return `<section class="s-hedge"><h3>Hedge half your BTC today</h3><p>${usd(n)} of VOL offsets about half of your ${usd(Math.round(v))} in BTC right now.</p><p>It drifts after a day or two, and can lose even when BTC falls.</p>${button('addUsd','pt-vol:'+n,'Add '+usd(n)+' of VOL')}</section>`
}
function direction(c){
 const b=basket(c),k=c.lev;
 return `<div class="s-bet"><a href="${href('perps/tokens/'+c.sym)}"><b>${k}× ${c.side===1?'long':'short'}</b> · ${c.side===1?'$10 moves like $'+10*k+' of '+b+', up or down':'gains when '+b+(k===6?' falls, loses when it rises':' fall, loses when they rise')} <small>· ${c.sym}</small></a>${plus(c)}</div>`
}
function bundle(id,chosen){
 const c=byId[id],span=S.look.span?.[id]||S.look.defaultTab?.[id]||'d',p=pack(c,span==='k'?'d':span),pair=routes[c.sym];
 return box(p)+(!S.restricted&&pair&&ok(c)?`<section class="s-pair"><h3>Trade ${pair[0]} at ${pt(pair[1]).lev}×</h3>${direction(pt(pair[1]))}${(c.sym==='BTC'&&hedge())||direction(pt(pair[2]))}<p>Made for days, not weeks.</p></section>`:'')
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
 const c=byId[[...S.cart].sort((a,b)=>b.usd-a.usd)[0].id],x=mates(c)[0];
 return x?wrap('With '+esc(c.sym)+' · '+button('trio',JSON.stringify([x]),'Add '+esc(byId[x.id].sym)+' $25')):''
}
const hideProduct=x=>!byId[x.id]?.pt;
let hidden;
function region(val){
 S.restricted=!!val;S.live=val?'Restricted region':'Open region';S.fresh=null;close();
 if(val){hidden={who:S.who,cart:S.cart.filter(x=>!hideProduct(x)),money:S.wallet?.money.filter(x=>!hideProduct(x))||[],orders:S.orders};S.cart=S.cart.filter(hideProduct);if(S.wallet)S.wallet.money=S.wallet.money.filter(hideProduct);S.orders=S.orders.filter(o=>!JSON.stringify(o).includes('pt-'));if(S.heldCart)S.heldCart=S.heldCart.filter(hideProduct);S.seenPT=false}
 else if(hidden&&hidden.who===S.who){S.cart.push(...hidden.cart.slice(0,20-S.cart.length));if(S.wallet)S.wallet.money.push(...hidden.money);S.orders=[...S.orders,...hidden.orders.filter(o=>!S.orders.some(y=>y.id===o.id))];hidden=null}
 W.save();draw(true)
}
ACT.region=v=>region(+v);
globalThis.SH={row,box,pack,homePacks,popular,offer,simulate,small,aisle,hedge,bundle,feature,token,tabs,ptPage,ask,approved,subtitle,flag,region};
ACT.splitPT=()=>{S.heldCart=S.cart.filter(x=>byId[x.id].pt);S.cart=S.cart.filter(x=>!byId[x.id].pt);S.payPlan={};draw(true)};
