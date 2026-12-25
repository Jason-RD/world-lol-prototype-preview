// From source/tests. Tests the offline wrappers. The reference ranker below uses raw
// catalogue values only and never calls the app's sorting or selection functions.
import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const width=+(process.argv[2]||390),theme=process.argv[3]||'light',phone=width<720,height=phone?844:900;
const name=width+'-'+theme, folder='../../screenshots/'+name, checks=[],errors=[],pages=[];
const url=pathToFileURL(path.resolve('../../pages/home',phone?'phone.html':'desktop.html')).href;
const check=(label,pass,sample)=>{checks.push({label,pass:!!pass,sample});if(!pass)console.log('FAIL',label,JSON.stringify(sample)?.slice(0,240))};
const browser=await chromium.launch(),ctx=await browser.newContext({viewport:{width,height},colorScheme:theme,reducedMotion:'reduce',hasTouch:phone,isMobile:phone}),p=await ctx.newPage();
p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,160))});p.on('pageerror',e=>errors.push(String(e)));p.on('requestfailed',r=>errors.push(r.url().split('/').slice(-2).join('/')));
p.setDefaultTimeout(9500);fs.mkdirSync(folder,{recursive:true});
const ev=(f,a)=>p.evaluate(f,a),wait=n=>p.waitForTimeout(n),locator=s=>p.locator(s).filter({visible:true}).first(),click=async s=>{await locator(s).click();await wait(40)};
const tap=(a,v)=>click('[data-act="'+a+'"]'+(v==null?'':'[data-a="'+v+'"]'));
const visit=async h=>{await p.goto(url+'#/'+h);await p.waitForFunction(h=>window.W&&document.documentElement.dataset.ready&&W.S.route.name===(h.split('/')[0]||'home')&&(!h.includes('/')||W.S.route.args[0]===h.split('/')[1]),h);await wait(80)};
const snapshot=async n=>{
 await ev(async()=>{await document.fonts.ready;await Promise.race([new Promise(done=>setTimeout(done,400)),Promise.all([...document.images].filter(i=>i.getBoundingClientRect().top<innerHeight&&i.getBoundingClientRect().bottom>0&&i.offsetWidth&&i.getBoundingClientRect().left<innerWidth).map(i=>i.decode().catch(()=>{})))])});
 console.log(n);await p.screenshot({path:folder+'/'+n+'.png'});
};
const list=async()=>{await locator('#find').click();await p.locator('#find').fill('sol 100, eth, wif 25');await tap('find.list');await p.waitForFunction(()=>W.S.cart.length===3)};
const as=async w=>{await tap('demo.people');await tap('who',w);await p.waitForFunction(w=>W.S.who===w,w)};
const symbols=a=>a.map(x=>x.sym.toUpperCase()),unique=a=>new Set(a).size===a.length;
const stable=c=>c.aisle==='stable'||c.pegged||c.cats.includes('stablecoins');
const weight=c=>(c.pool||0)+.05*(c.vol||0);
const canonical=records=>records.filter(c=>!records.some(b=>b.sym.toUpperCase()===c.sym.toUpperCase()&&(weight(b)>weight(c)||weight(b)===weight(c)&&b.id<c.id)));
const niche='lending ai-agents perp-dexs hyperevm robinhood layer-2'.split(' '),depth=k=>['home','stablecoins'].includes(k)?1e6:niche.includes(k)?25e4:5e5;
// Independent equivalence sets for the issuers found in this catalogue.
const groups=['RSOXL SOXLB','RSOXS SOXSB','NVDAB RNVDA NVDAC NVDA NVDAX NVDAON','ANTB ANTC ANT ANTX','SNDKB SNDKC RSNDK','SPCX SPCXB SPCXC SPCXX RSPCX','RQQQ QQQB QQQX QQQON','TQQQB RTQQQ','SPY SPYX SPYON','MSTRB MSTRC RMSTR MSTRX','AMZNC AMZNX','MUB MUC MU','GOOGLC GOOGLB GOOGLON GOOGL GOOGLX','CRCLB CRCLX CRCLON','RAAPL AAPLX AAPLC','TSLAC TSLAB TSLAX','HOODC HOODX','STRCX STRCON'].map(g=>g.split(' '));
const company=t=>groups.find(a=>a.includes(t))?.[0]||t;
const single=a=>a.filter((c,i)=>!c.stock||a.findIndex(x=>x.stock&&company(x.sym)===company(c.sym))===i);
async function health(label){
 const state=await ev(async()=>{
  const seen=[...document.images].filter(i=>{const r=i.getBoundingClientRect();return r.width&&r.bottom>=0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth});
  await Promise.all(seen.map(i=>i.decode().catch(()=>{})));
  return {overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),broken:[...document.images].filter(i=>(i.complete||seen.includes(i))&&i.getAttribute('src')&&!i.naturalWidth).length,images:seen.length};
 });
 check('Health · '+label,!state.overflow&&!state.broken,state);
}
function reference(k,coins){
 const usd=k==='stablecoins',meme=k.endsWith('memes'),home=k==='home';
 const base=coins.filter(c=>c.id!=='test-3'&&c.px!=null&&!c.hp&&!c.fails&&(c.stock?['stocks','rwa'].includes(k):c.sale)&&(c.line||c.days>=7)&&c.aisle!=='wrapped'&&/^[ -~]+$/.test(c.sym)&&!!stable(c)===usd&&c.pool>=depth(k)&&c.vol>0&&(usd?Math.abs(c.px-1)<=.02&&c.vol>=1e6:c.d1>=(home?1:.5)));
 const byVolume=(a,b)=>b.vol-a.vol||b.pool-a.pool||a.id.localeCompare(b.id);
 const candidates=canonical(base.filter(c=>home||c.cats.includes(k)&&(k!=='gaming'||(c.id!=='ethereum-name-service'&&c.aisle!=='meme')))).sort(byVolume);
 const strict=c=>usd||c.d1>=1&&c.vol>=(home?10e6:niche.includes(k)||meme?2e6:3e6)&&(meme||c.x1>=1.05||c.x7>=1.15);
 const score=c=>usd?c.vol:(meme?1:Math.min(2,Math.max(1,c.x1||0,c.x7||0)))*Math.log10(Math.max(1.5,c.vol/1e6))*(1+Math.min(15,Math.max(0,c.d1||0))*(meme ? .1 : .25));
 if(aisles[k]){
  const network={solana:'solana',ethereum:'ethereum',bnb:'binancecoin',hyperevm:'hyperliquid'}[k];
  const available=base.filter(c=>c.chains.includes(k)&&c.cats.includes(k));
  const local=canonical(available.filter(c=>c.home===k&&!['starknet','bitcoin','whitebit'].includes(c.id)&&(!['solana','ethereum','binancecoin','hyperliquid'].includes(c.id)||c.id===network)));
  const other=canonical(available.filter(c=>c.home&&c.home!==k&&c.chains.length>1));
  const tier=c=>c.id===network&&c.d1>=1&&c.vol>=(niche.includes(k)?2e6:3e6)?0:strict(c)?1:c.d1>=1?2:3;
  const cmp=(a,b)=>tier(a)-tier(b)||(tier(a)===1?score(b)-score(a):0)||byVolume(a,b);
  const top=[...local.sort(cmp),...other.sort(cmp)].filter((c,i,l)=>l.findIndex(z=>z.sym.toUpperCase()===c.sym.toUpperCase())===i).slice(0,5);
  const kinds=top.map(c=>tier(c)===0?'network':(local.includes(c)?'home ':'multichain ')+['','breakout','volume','coverage'][tier(c)]);
  return {top,kinds,hits:kinds.filter(a=>a.endsWith('breakout')).length,score,local:local.length};
 }
 const ranked=single(candidates.filter(strict)).sort((a,b)=>score(b)-score(a)||byVolume(a,b));
 const top=single(ranked.concat(home?[]:candidates.filter(c=>!strict(c)).sort((a,b)=>Number(b.d1>=1)-Number(a.d1>=1)||byVolume(a,b)))).slice(0,5);
 return {top,exact:ranked.slice(0,5).map(c=>c.sym),hits:ranked.length,score};
}
const aisles={solana:'SOL,JTO,PUMP,USELESS,RENDER',ethereum:'ETH,ENA,ONDO,LINK,LDO',bnb:'BROCCOLI,CAKE,FLOKI,B2,ASTER',base:'VIRTUAL,VVV,MORPHO,BIO,ZEN',hyperevm:'HYPE,PURR,LINK,DRV,PENGU',robinhood:'PONS,PNUT,AI,VIRTUAL,LINK'};
async function badges(k,label,sel){
 const group=await ev(s=>Array.from(document.querySelectorAll(s)).slice(0,5).map(e=>e.querySelector('.w-coin__on')?.src.split('/').pop().split('.')[0]),sel);
 check(k+' · badges · '+label,group.length===5&&group.every(i=>i===k),group);
 return group;
}
const ids=sel=>ev(s=>[...document.querySelectorAll(s)].map(x=>x.dataset.coin),sel);
const head='.p-picks [data-testid="coin-card"]', hIds=()=>ids(head);
const modes=['.p-picks','.m-table','.m-blocks'];
async function mode(n){await tap('display',n);await locator(modes[n]).waitFor()}
const fold=async who=>{
 if(!phone)return;
 const r=await ev(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),a=q('.w-youb .w-btn--main'),nav=q('.w-tabs').top;
 return {y:scrollY,top:a.top,bottom:a.bottom,nav,redVisible:Math.max(0,Math.min(nav,a.bottom)-a.top),text:document.querySelector('.w-youb .w-btn--main').innerText}});
 check('Fund button at y=0 · '+who,r.y===0&&r.text.includes('Fund this bucket')&&(r.top>=r.nav||r.bottom<=r.nav),r);
 await ev(()=>document.querySelector('.w-youb .w-btn--main').scrollIntoView({block:'center'}));await wait(150);
 const visible=await ev(()=>{const btn=document.querySelector('.w-youb .w-btn--main'),r=btn.getBoundingClientRect();return r.bottom<document.querySelector('.w-tabs').getBoundingClientRect().top&&r.top>document.querySelector('.w-head').getBoundingClientRect().bottom&&btn.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))});
 check('Fund button reached by scrolling · '+who,visible);
 await ev(()=>scrollTo(0,0));await wait(140);
};
try{
 await visit('');await locator(head).waitFor();
 const cold=await hIds();check('Initial Home · five ranked cards',cold.length===5,cold);
 check('Cold tiles omit history',!await p.locator('[data-k="home:keep"]').count()&&!/Keep shopping|The coins you look at wait here/.test(await p.locator('#main').innerText()));
 check('Shopper copy without override',await locator('.p-copy p').textContent()==='24h breakouts · ranked by volume & pace'&&!/Store picks|By score/.test(await p.locator('#main').innerText()));
 check('First visible tile matches score leader',await ev(()=>Math.abs(document.querySelector('.p-picks').getBoundingClientRect().left-document.querySelector('.p-picks article').getBoundingClientRect().left)<2));
 if(phone){
  const geom=await ev(()=>{const el=document.querySelector('.p-picks'),cards=[...el.children].map(e=>e.getBoundingClientRect());return {peek:innerWidth-cards[2].left,secondRight:cards[1].right,w:cards[0].width,addFits:[...el.querySelectorAll('.w-add')].every(b=>b.scrollWidth<=b.clientWidth&&b.offsetHeight>=44)}});
  check('Home third-card cue and add buttons',geom.peek>=28&&geom.peek<=36&&geom.secondRight<width&&geom.addFits,geom);
  await ev(()=>{const rail=document.querySelector('.p-picks');rail.scrollTo({left:rail.scrollWidth,behavior:'instant'})});await wait(100);
  check('Home can reach the fifth full tile',await ev(()=>document.querySelector('.p-picks article:last-child').getBoundingClientRect().right<=innerWidth));
  await ev(()=>document.querySelector('.p-picks').scrollTo({left:0,behavior:'instant'}));await wait(100);
 }
 await snapshot('01-home');await health('initial Home');
 for(const [q,method] of [['eth','Escape'],['xrp','erase'],['eth','clear']]){
  await p.locator('#find').click();await p.locator('#find').fill(q);
  await locator('#find-box .w-find__row').waitFor();
  check(q+' first',await locator('#find-box .w-find__row').getAttribute('data-coin')===(q==='eth'?'ethereum':'ripple'));
  if(method==='Escape')await p.keyboard.press('Escape');else if(method==='erase'){await p.locator('#find').press('ControlOrMeta+a');await p.keyboard.press('Backspace')}else await tap('find.clear');
  await wait(80);
  const free=await ev(()=>!W.S.find&&!W.S.over&&!document.querySelector('#over .w-over,#find-box')&&document.querySelector('#find').value===''&&document.querySelector('#find').getAttribute('aria-expanded')==='false'&&['.wallet-choice','.w-lolchip','.w-cartbtn'].every(s=>{let el=document.querySelector(s),r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}));
  check('Unblocked header after '+method,free);
  await tap('demo.people');await locator('.w-people').waitFor();await p.keyboard.press('Escape');
 }
 await mode(1);await snapshot('22-first-table');await mode(2);await snapshot('23-first-blocks');await mode(0);
 const coins=await ev(()=>W.coins.slice(0,732)),byId=Object.fromEntries(coins.map(c=>[c.id,c])),keys=await ev(()=>['home',...Object.keys(WMarket.rules)]);
 check('Catalogue and page counts',coins.length===732&&keys.length===24,[coins.length,keys.length]);
 check('No discarded matches in score view',cold.map(id=>byId[id].sym).join()===reference('home',coins).exact.join(),cold);
 const sell=await ev(()=>W.rowOf('home','down').list.map(c=>c.id));
 check('Pullback rule',sell.slice().sort().join()===canonical(coins.filter(c=>c.d1<=-3&&c.vol>=5000000&&c.x1>=1.5)).map(c=>c.id).sort().join(),sell);
 await locator('[data-k="home:down"]').scrollIntoViewIfNeeded();await locator('[data-k="home:down"] [data-testid="coin-card"]').waitFor();
 await ev(()=>document.querySelector('[data-k="home:down"]').scrollIntoView({block:'center'}));await wait(120);await snapshot('24-pullbacks');
 await ev(()=>scrollTo(0,0));
 for(const k of keys){
  if(k!=='home')await visit('c/'+k);
  await locator(head).waitFor();
  const picks=await hIds(),top=picks.map(id=>byId[id]),expected=reference(k,coins),s=symbols(top);
  const first=await ev(()=>[...document.querySelectorAll('.w-rows > .w-row:first-child [data-testid=coin-card]')].map(x=>x.dataset.coin));
  const r={k,strict:expected.hits,symbols:s,lead:first.slice(0,5),minPool:Math.min(...top.map(c=>c.pool)),details:top.map((c,i)=>({id:c.id,d1:c.d1,vol:c.vol,pool:c.pool,x1:c.x1,x7:c.x7,home:c.home,kind:expected.kinds?.[i]||null,score:(expected.kinds?expected.kinds[i].endsWith('breakout'):i<expected.hits)?expected.score(c):null}))};pages.push(r);
  check(k+' · scoped stable exclusion',top.every(c=>!!stable(c)===(k==='stablecoins')),s);
  check(k+' · positive momentum or USD parity',top.every(c=>k==='stablecoins'?Math.abs(c.px-1)<=.02:c.d1>=(k==='home'?1:.5)),s);
  check(k+' · unique symbols',unique(s),s);
  const count=k==='depin'?4:5;
  check(k+' · hero matches first market shelf',picks.length===count&&(k==='home'||first.length>=count&&first.slice(0,count).join()===picks.join()),[picks,first.slice(0,5)]);
  await health(k+' tiles');check(k+' · headline matches first card', (await locator('.p-copy h1').innerText()).toUpperCase().startsWith(s[0]+' '),s);
  if(['ai','infrastructure','ethereum'].includes(k))check(k+' · no NIL lead',s[0]!=='NIL',s);
  check(k+' · liquidity',r.minPool>=depth(k),r.minPool);
  check(k+' · independent selection and order',picks.join()===expected.top.map(c=>c.id).join(),s);
  check(k+' · viewport',await ev(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('.p-picks').getBoundingClientRect().top<innerHeight));
  if(k!=='stablecoins')check(k+' · unrounded 1% floor for all strict results',await ev(k=>{const {list,hits,kinds}=WMarket.breakout(k);return list.every((c,i)=>!(kinds?kinds[i].endsWith('breakout'):i<hits)||c.d1>=1)},k));
  if(k==='home')check('Unaffected Home leaders',s.join()==='ENA,BTC,SOL,ONDO,PUMP',s);
  if(aisles[k]){
   check(k+' · chain leaders',s.join()===aisles[k],s);
   r.local=expected.local;
   check(k+' · no early backfill',top.every((c,i)=>c.chains.includes(k)&&(i<expected.local?c.home===k:c.home!==k&&c.chains.length>1)),r.local);
   check(k+' · classification',JSON.stringify(expected.kinds)===JSON.stringify(await ev(k=>WMarket.breakout(k).kinds.slice(0,5),k)),expected.kinds);
   r.badges=await badges(k,'hero',head);
   await badges(k,'first shelf','.w-rows > .w-row:first-child [data-testid=coin-card]');
  }
  if(k==='gaming'){
   check('Gaming · relevant opening',s.slice(0,3).join()==='RENDER,DOOD,GMT'&&top.every(c=>c.aisle!=='meme'),s);
   check('ENS stays in search outside Gaming',await ev(()=>!W.scope('gaming').some(c=>c.sym==='ENS')&&W.find('ens').some(c=>c.id==='ethereum-name-service')));
  }
  if(k==='ai')check('AI · top three by score',s.slice(0,3).join()==='VIRTUAL,VVV,RENDER',s);
  if(k==='stocks')check('Fifth stock distinct and over 1%',s[4]==='MSTRC'&&top.every(c=>c.d1>=1)&&!s.includes('TSLAC'),s);
  if(k==='depin'&&!phone){
   const a=await ev(()=>['.p-picks','.w-rows > .w-row:first-child .w-row__track'].map(s=>{
    const all=[...document.querySelectorAll(s+' article')].map(e=>e.getBoundingClientRect()),box=document.querySelector('.p-picks').getBoundingClientRect();
    return {n:all.length,span:all.at(-1).right-all[0].left,container:box.width,widths:all.map(e=>e.width),balance:Math.abs(innerWidth-all.at(-1).right-all[0].left)}
   }));
   check('DePIN · four equal columns across both shelves',a.every(r=>r.n===4&&Math.abs(r.span-r.container)<=1&&Math.max(...r.widths)-Math.min(...r.widths)<=1&&r.balance<=1),a);
  }
  if(k==='stocks')check('Stock aisle · view only',!await locator('.p-picks [data-act=add]').count()&&s.includes('SPCXC')&&unique(s.map(company)),s);
  if(k==='stablecoins')check('Liquid USD lead',await locator('.p-copy small').textContent()==='Most liquid USD stables'&&s.join()==='USDT,USDC,USD1,RLUSD,U',s);
  if(k==='depin')check('DePIN membership',top.every(c=>c.cats.includes('depin'))&&!/Related|STRK/i.test(await locator('.p-picks').innerText()),s);
  if(k.endsWith('memes'))check(k+' · day default and launch link',s.slice(0,2).join()==='TRUMP,WIF'&&await locator('.p-time [aria-pressed=true]').textContent()==='24h'&&await locator('.p-line a[href="#/launch"]').count()&&!/matched/i.test(await locator('.p-copy').innerText()),s);
  if(k!=='home')await snapshot('30-'+k);
  if(k.endsWith('memes')){
   for(const [i,period]of ['5m','1h','6h','24h'].entries()){
    await tap('pulse',k+':'+i);await wait(80);
    const now=await hIds();check(k+' · switch '+period,await locator('.p-time [aria-pressed=true]').textContent()===period&&now.length===5&&(i===3?now.join()===picks.join():now.join()!==picks.join()),now);
   }
  }
  if(k==='layer-1'){
   const el=p.locator('.w-row article[data-coin="chain-2"] .w-tile__sig').filter({hasText:'sources differ'}).first();
   await el.evaluate(e=>e.scrollIntoView({block:'center',inline:'center'}));await wait(240);
   const x=await el.evaluate(e=>{const a=e.querySelector('.w-pill'),b=e.querySelector('.w-odd');return {text:e.textContent,space:b.getBoundingClientRect().left-a.getBoundingClientRect().right,clipped:b.scrollWidth>b.clientWidth+1||b.scrollHeight>b.clientHeight+1}});
   check('XCN 24H · separated and legible',x.text.includes('24H sources differ')&&x.space>=3&&!x.clipped,x);
   await snapshot('31-layer-1-xcn');await ev(()=>scrollTo(0,0));await wait(100);
  }
  if(['lending','stablecoins','stocks','depin'].includes(k)){
   await ev(()=>document.querySelector('.w-rows > .w-row').scrollIntoView({block:'center'}));await wait(120);await snapshot('26-row-'+k);await ev(()=>scrollTo(0,0));
  }
  const programs=await ev(k=>W.layout(k).order.filter(id=>W.RULES[id]).map(id=>({id,syms:W.rowOf(k,id).list.map(c=>c.sym.toUpperCase())})),k);
  if(k!=='home'){
   const counts=await ev(k=>W.layout(k).show.map(id=>W.rowOf(k,id).list.length),k);
   r.defaultRows=counts.length;r.shortestRow=Math.min(...counts);
   check(k+' · 22 complete default rows',counts.length===22&&counts.every((n,i)=>n>=(k==='depin'&&!i?4:5)),counts);
  }
  r.totalRules=programs.length;r.programmedPositions=programs.reduce((n,row)=>n+row.syms.length,0);
  check(k+' · no repeated tickers in entire shelf lists',programs.every(x=>unique(x.syms)),programs.filter(x=>!unique(x.syms)).map(x=>x.id));
  if(k==='stocks')check('Stocks · distinct companies across all shelf programs',programs.every(x=>unique(x.syms.map(company))),programs.filter(x=>!unique(x.syms.map(company))).map(x=>x.id));
  for(const [n,sel] of [[1,'.m-table tbody tr[data-coin]'],[2,'.m-block[data-coin]']]){
   await mode(n);const list=await ids(sel);
   if(aisles[k])await badges(k,'view '+n,sel);
   await health(k+' mode '+n);
   check(k+' · mode '+n+' opens on same assets',list.slice(0,count).join()===picks.join(),list.slice(0,count));
   if(k==='stocks')check('Stocks · distinct companies in view '+n,unique(symbols(list.map(id=>byId[id])).map(company)));
   if(k==='home')check('Cold visit · without heading in mode '+n,!await p.locator('[data-k="home:keep"]').count()&&await locator('.m-controls').count());
   const full=await ev(k=>{const prev=W.S.market;W.S.market={...prev,[k]:{n:2000}};
    try {const temp=document.createElement('template');temp.innerHTML=WMarket.board(k,W.scope(k));return [...temp.content.querySelectorAll('.m-block[data-coin],tr[data-coin]')].map(x=>x.dataset.coin)}
    finally{W.S.market=prev}},k);
   check(k+' · mode '+n+' unique through last item',unique(symbols(full.map(id=>byId[id])))&&full.length>=list.length,full.length);
   r['rowsMode'+n]=full.length;
  }
  await mode(0);await p.mouse.move(1,1);
 }
 await locator('#find').fill('spacex');await locator('#find-box .w-find__row').waitFor();
 const found=await ids('#find-box .w-find__row');
 const listings=coins.filter(c=>c.stock&&/^spacex/i.test(c.name)).map(c=>c.id);
 check('Search retains all SpaceX wrappers',listings.length===6&&listings.every(id=>found.includes(id)),found);
 await snapshot('25-issuers');await p.keyboard.press('Escape');
 await visit('coin/bitcoin');await visit('');await p.reload();await locator('[data-k="home:keep"]').waitFor();
 await ev(()=>document.querySelector('[data-k="home:keep"]').scrollIntoView({block:'center'}));await wait(180);
 check('Returning visitor · BTC in tiles after reload',!!await p.locator('[data-k="home:keep"] [data-coin=bitcoin]').count());await snapshot('21-returning');await mode(1);
 check('Previously seen BTC persists in table',await p.locator('[data-k="home:keep"]').count()===1&&await ev(()=>W.S.recent.includes('bitcoin')));
 await mode(0);await as('buyer');await list();check('Add toast present before routing',!!await locator('.w-tray__new').count());await visit('checkout');await locator('.w-cobar [data-testid="pay"],.w-slip [data-testid="pay"]').waitFor();
 const bar=await ev(()=>{const q=s=>document.querySelector(s),b=q('.w-cobar').getBoundingClientRect(),t=q('.w-tray--note')?.getBoundingClientRect();return {focusInset:getComputedStyle(q('.wl')).scrollPaddingBottom,gap:t?b.top-t.bottom:null,h:b.height,label:q('.w-cobar [data-testid=pay]').textContent.trim(),matching:q('.w-slip [data-testid=pay]').textContent.trim(),reward:q('.w-cobar small').textContent.trim(),padding:getComputedStyle(q('#main')).paddingBottom}});
 check('Live buyer total and fractional rebate',bar.label===bar.matching&&bar.label==='Check & Buy · $153.75'&&bar.reward.includes('56.25'),bar);
 check('Entry cleared add toast',bar.gap===null&&await ev(()=>!document.querySelector('.w-tray')&&!W.S.fresh));
 if(phone)check('Sticky button & scroll padding',bar.h>0&&bar.padding==='156px'&&bar.focusInset==='156px',bar);
 await health('Checkout');
 await snapshot('27-checkout');
 await ev(()=>document.querySelector('#sellgate').scrollIntoView({block:'center'}));await wait(80);
 if(phone){
  const g=await ev(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),bar=q('.w-cobar').top;return {disclosure:bar-q('#sellgate b').bottom,header:q('#sellgate b').top-q('.w-head').bottom,scrollport:bar-q('.wl').bottom}});
  check('All disclosures clear fixed chrome',Object.values(g).every(n=>n>0),g);
 }
 await snapshot('27-checkout-check');
 if(phone){
  await ev(()=>document.querySelector('#ck-1').closest('section').querySelector('.m-more summary').scrollIntoView({block:'center'}));await wait(100);
  const positions=await ev(()=>{const e=document.querySelector('#ck-1').closest('section').querySelector('.m-more summary'),r=e.getBoundingClientRect(),q=s=>document.querySelector(s).getBoundingClientRect();return {visible:e.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)),text:e.textContent,gap:q('.w-cobar').top-r.bottom,header:r.top-q('.w-head').bottom}});
  check('Funding selector remains clickable',positions.text.startsWith('Pay from a single balance')&&positions.visible&&positions.gap>0&&positions.header>0,positions);
  await ev(()=>document.querySelector('.w-slip__paper').scrollIntoView({block:'end'}));await wait(120);
  const lastBill=await ev(()=>{const q=s=>document.querySelector(s).getBoundingClientRect();return {above:q('.w-cobar').top-q('.w-slip__paper').bottom,visible:q('.w-slip__paper').bottom-q('.w-head').bottom}});
  check('Last line of bill is visible above sticky Buy',lastBill.above>0&&lastBill.visible>0,lastBill);
  await snapshot('27-checkout-bill');
  await ev(()=>{const pane=document.querySelector('.wl');pane.scrollTop=pane.scrollHeight});await wait(120);
  const max=await ev(()=>{const pane=document.querySelector('.wl'),q=s=>document.querySelector(s).getBoundingClientRect();return {toEnd:pane.scrollHeight-pane.clientHeight-pane.scrollTop,scrollport:q('.w-cobar').top-q('.wl').bottom,bill:q('.w-cobar').top-q('.w-slip__paper').bottom}});
  check('Bottom of bill clears sticky bar at max scroll',Math.abs(max.toEnd)<=1&&max.scrollport>0&&max.bill>0,max);
  await snapshot('27-checkout-end');
 }
 const src=locator('.m-source:nth-of-type(2) select');await src.selectOption('usdc-base');await wait(260);
 const changed=await ev(()=>[...document.querySelectorAll('[data-testid=pay]')].map(c=>c.textContent.trim()));
 check('Funding change reprices both buttons',changed.length===2&&changed[0]===changed[1]&&changed[0]!==bar.label&&changed[0].includes('Check & Buy'),changed);
 await visit('portfolio');await locator('.w-lolbox').waitFor();await wait(220);await fold('buyer');await snapshot('28-portfolio-buyer');
 await visit('');await as('holder');if(!await ev(()=>W.S.cart.length))await list();await visit('portfolio');await locator('.w-lolbox').waitFor();await wait(180);
 await p.locator('.w-tray__new').waitFor({state:'hidden',timeout:8500});
 const dock=await ev(()=>{const q=s=>document.querySelector(s).getBoundingClientRect();return {tray:document.querySelector('.w-tray')?q('.w-tray').top:null,nav:q('.w-tabs').top,card:q('.w-lolbox').bottom,pane:q('.wl').bottom,padding:getComputedStyle(document.querySelector('#main')).paddingBottom}});
 check('Portfolio keeps original three allocations',await ev(()=>W.S.cart.map(c=>c.usd).join()==='100,25,25'));
 await health('Portfolio');
 if(phone)check('Tray suppressed, full allocation visible and header badge retained',dock.tray===null&&dock.card<=dock.nav&&/3/.test(await locator('.w-cartbtn').innerText()),dock);
 else check('Portfolio padding and intact LOL card',dock.padding==='96px'&&dock.tray>dock.pane&&dock.pane>=dock.card,dock);
 await fold('holder');await snapshot('28-portfolio-cart');await ev(()=>[...document.querySelectorAll('.w-tree')].find(el=>el.offsetHeight).scrollIntoView({block:'center'}));await wait(130);
 const tree=await ev(()=>[...document.querySelectorAll('.w-tree')].find(el=>el.offsetHeight).getBoundingClientRect().bottom);
 check('Treemap clears bottom controls',tree<(phone?dock.nav:dock.tray),{tree,...dock});await snapshot('29-treemap-cart');
 await click(phone?'.w-cartbtn':'.w-tray__open');check('Portfolio cart shortcut works',await ev(()=>!!W.S.over||W.S.route.name==='cart'));
 await p.keyboard.press('Escape');await visit('');await as('trouble');await visit('checkout');await wait(220);await health('Trouble checkout');
 check('Limited wallet recovery',/See what is missing/.test(await locator(phone?'.w-cobar':'.w-slip').innerText()),await locator(phone?'.w-cobar':'.w-slip').innerText());
 const entry=async()=>ev(()=>document.body.hasAttribute('data-docked')?document.querySelector('.wl').scrollTop:scrollY);
 check('Wallet change starts checkout at the top',await entry()===0,await entry());
 await snapshot('29-trouble');
 await ev(()=>document.querySelector('.w-foot').scrollIntoView({block:'end'}));await wait(100);
 await visit('');await as('buyer');
 await locator('#find').click();await locator('#find').fill('sol 100, eth, wif 25, link 25');await tap('find.list');
 await p.waitForFunction(()=>W.S.cart.length===4);await visit('checkout');await locator('.w-cobar [data-testid="pay"],.w-slip [data-testid="pay"]').waitFor();await wait(160);
 const bill=await locator(phone?'.w-cobar':'.w-slip').innerText();
 check('Changed order starts at the top with the four-coin total',await entry()===0&&bill.includes('181.64')&&bill.includes('62.5 LOL'),{bill,y:await entry()});
 await health('Four-coin checkout');await snapshot('32-checkout-four');
 console.log('Basket',await locator(phone?'.w-cobar':'.w-slip').innerText());
}catch(e){errors.push(e.stack.slice(0,720))}
await browser.close();
const fail=checks.filter(c=>!c.pass);console.log(name,checks.length,'checks',fail.length,'failed',errors);
fs.writeFileSync('../../evidence/checks/pass7-'+name+'.json',JSON.stringify({width,height,theme,checks,errors,pages},null,1));
if(errors.length||fail.length)process.exitCode=1;
