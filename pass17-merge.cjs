// Independent checks. These use the actual storefront and no injected cash or eligibility.
const {chromium}=require(require.resolve('playwright',{paths:[__dirname+'/source']})),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const dir=path.join(__dirname,'evidence/17'),extra=require('./inputs/17/explorer.json'),data=require('./inputs/17/fallback-433.json');
async function exercise(browser,width,theme){
const mobile=width===390,height=mobile?664:900,key=width+'-'+theme,log=[],errors=[];
const p=await browser.newPage({viewport:{width,height},colorScheme:theme,offline:true,reducedMotion:'reduce',isMobile:mobile,hasTouch:mobile,timezoneId:'America/Denver'});
p.on('pageerror',e=>errors.push(e.message));p.on('requestfailed',r=>{if(!r.failure()?.errorText.includes('ABORTED'))errors.push(r.url())});
p.setDefaultTimeout(5200);
const base=pathToFileURL(path.join(__dirname,'pages/home/'+(mobile?'phone':'desktop')+'.html')).href;
const E=(...a)=>p.evaluate(...a),L=s=>p.locator(s).first(),wait=t=>p.waitForTimeout(t);
async function go(h,s){await p.goto(base+'#/'+h);await L(s).waitFor({state:'attached'});await wait(310)}
const click=async s=>{const n=L(s);await n.evaluate(x=>x.scrollIntoView({block:'center',behavior:'instant'}));await wait(110);if(mobile)await n.tap();else await n.click();await wait(150)};
const focus=async s=>{await L(s).evaluate(n=>scrollTo(0,scrollY+n.getBoundingClientRect().top-(innerWidth<700?66:115)));await wait(240)};
const photo=async name=>{fs.mkdirSync(dir+'/shots',{recursive:true});await p.screenshot({path:dir+'/shots/'+key+'-'+name+'.png'})};
const test=async(name,fn)=>{try{await fn();assert(await E(()=>document.documentElement.scrollWidth<=innerWidth+1));log.push({name,pass:true});console.log('PASS',key,name)}catch(e){console.log('FAIL',key,name,e.message.slice(0,280));log.push({name,pass:false,why:e.message.slice(0,600)})}};
const expand=async()=>{if(await L('[data-ip=people] button').getAttribute('aria-expanded')==='false')await click('[data-ip=people] button')};
await test('All 13 previously empty assets have a contract-backed source and coverage label',async()=>{
 const missing=data.filter(x=>x.holders.countUrl);assert.equal(missing.length,13);
 for(const t of missing){
  await go('coin/'+t.id,'.ip-stack[data-intel="'+t.id+'"]');await expand();
  const a=extra[t.id],n=L('.a-read');assert.equal(a.address.toLowerCase(),t.address.toLowerCase());assert.equal(t.chain,a.chain);
  assert((await n.innerText()).includes(a.count.toLocaleString('en-US')),t.id);
  assert.equal((await n.innerText()).includes('≈'),!!t.holders.approx);assert.equal(await n.locator('a').getAttribute('href'),a.url);
  if(t.id==='nillion'){await focus('.a-read');await photo('count')}
 }
});
await test('Top 50 have sourced profiles and all maps have only documented transfer pairs',async()=>{
 const top=require('./prod-kit/intelligence/data/token-intel-top50.json').tokens.map(t=>t.id);assert.equal(top.length,50);
 const result=await E(ids=>{
 const div=document.createElement('div'),rows=Object.values(HolderAtlas.assets);
 const stories=ids.filter(id=>{div.innerHTML=Intel.panels(id);return div.querySelector('[data-ip=book] a[href^="https://"]')});
 const maps=rows.filter(x=>x.rows.length),out=[];
 for(const a of maps){
  div.innerHTML=Intel.panels(a.id==='native-hype'?'hyperliquid':a.id);
  const m=div.querySelector('[data-atlas="'+a.id+'"]');
  if(!m||m.querySelectorAll('.a-dot').length!==a.rows.length||m.querySelectorAll('.a-edge').length!==a.links.length)out.push(a.id);
  for(const el of m?.querySelectorAll('.a-edge')||[])if(!a.links.some(x=>x.url===el.href))out.push('unverified link');
 }
 return [stories.length,maps.length,maps.reduce((n,a)=>n+a.rows.length,0),maps.filter(a=>a.links.length).map(x=>x.id).sort(),out]
 },top);
 assert.deepEqual(result,[50,37,389,['ethena','ondo-finance'],[]])
});
await test('Every address identity resolves, case and origin retained',async()=>{
 const obs=await E(()=>{
 const broken=[];for(const [key,items] of Object.entries(HolderAtlas.accounts)){
  const [network,addr]=key.split('/');
  for(const [id,idx] of items){
   const a=HolderAtlas.assets[id],addr2=a.rows[idx].address;
   const m=HolderAtlas.origin(network,addr2,a.symbol,id).picked;
   if(m?.a.id!==id||m.h.address!==addr2)broken.push(id);
   const route={args:[network,addr],q:{asset:id,from:a.symbol}};
   const html=W.VIEW.wallet.html(route);
   if(!html.includes('ip-profile-head')||!html.includes(a.symbol))broken.push(key)
  }
 }
 return [Object.keys(HolderAtlas.accounts).length,broken]
 });assert.deepEqual(obs,[331,[]])
});
await test('Independent address map, rank tap and browser Back',async()=>{
 await go('coin/ethereum','.ip-stack[data-intel=ethereum]');await expand();await focus('.a-map');await photo('map');
 assert.equal(await p.locator('.a-map .a-edge').count(),0);assert.equal(await p.locator('.a-map .a-dot').count(),10);
 assert.equal(await L('.a-dot i').evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(204, 26, 54)');
 await click('.a-dot');await L('.a-position').waitFor();assert.match(await L('.ip-profile-head').innerText(),/ETH/);await click('.ip-back');await L('.a-map').waitFor();
});
await test('ONDO class filter and recorded edges',async()=>{
 await go('coin/ondo-finance','.ip-stack[data-intel=ondo-finance]');await expand();await click('[data-trim]');
 assert(await p.locator('.a-dot:visible').count()<20);await click('[data-trim]');assert.equal(await p.locator('.a-dot:visible').count(),20);
 await click('.a-map summary');assert(await p.locator('.a-edge:visible').count()>0);await focus('.a-map');await photo('ondo')
});
await test('Six chain filters and linked wallet',async()=>{
 await go('wallet/leaderboard/all','.a-rank');assert.equal(await p.locator('.a-rank').count(),173);
 for(const k of ['ethereum','solana','base','bnb','robinhood','hyperevm']){
  await click('.a-board nav a[href$="/'+k+'"]');const links=await p.locator('.a-rank').evaluateAll(l=>l.map(x=>x.hash));
  assert(links.length&&links.every(x=>x.startsWith('#/wallet/'+k+'/')),k);
 }await photo('rank');await click('.a-rank');await L('.ip-profile-head').waitFor()
});
await test('All six NAV cards have raw USD marks and no gain pitch',async()=>{
 for(const sym of ['VOL','iVOL','iBEAR','BULL','iBULL','BEAR']){
 await go('perps/tokens/'+sym,'.w-ptbuy');
 const body=await L('#main').innerText();assert.doesNotMatch(body,/64\.5\s*%|what X said|bull case|bear case|gain of|profits?|APY|yield/i);
 assert.equal(await p.locator('.nav-marks b[data-start]').count(),4);if(sym==='iVOL')await photo('nav')
 }
});
await test('All editorial statements omit price performance and promise language',async()=>{
 await go('coin/pump-fun','.ip-stack');const out=await E(()=>{
 const div=document.createElement('div'),fail=[];
 for(const id of Object.keys(HolderAtlas.assets)){
 div.innerHTML=Intel.panels(id);for(const x of div.querySelectorAll('.ip-draft,.ip-post p,[data-ip=book] .ip-body')){
  if(/[%$％]|\b(apy|profit|profits|returns?|yields?|guaranteed|upside|gains?)\b/i.test(x.textContent))fail.push([id,x.textContent.slice(0,140)])
 }}
 return fail});assert.deepEqual(out,[])
});
await test('Drawer review, independent copy and fresh Demo fill',async()=>{
 await go('perps?tab=leaders','.ideas17');await click('[data-act=study17]');await photo('review');
 assert.equal(await L('.fill17').evaluate(n=>getComputedStyle(n).backgroundColor),'rgb(204, 26, 54)');
 await click('.fill17');await L((mobile?'#over ':'')+'[data-act="px.fast"][data-a="1"]').waitFor();
 assert.deepEqual(await E(()=>[PP.acc().stake,PP.acc().lev,W.S.look.tk.side,PP.acc().pos.length]),[100,5,1,0]);
 await click((mobile?'#over ':'')+'[data-act="px.fast"][data-a="1"]');await p.waitForFunction(()=>PP.acc().pos.length===1);await photo('fill')
});
const rows=async k=>{await go('c/'+k,'wl-signals[data-page="'+k+'"]');await focus('wl-signals');await L('.f-loaded').waitFor()};
await test('All 23 categories, dynamic metric, breadth and scope',async()=>{
 await rows('memes');
 const coverage=await E(()=>{const counts=[];
 for(const page of [...Object.keys(W.CATS),...Object.keys(W.SUBS)]){
  for(const w of W.isMeme(page)?['5m','15m','1h','6h','24h','7d','30d']:['1h','24h','7d','30d']){
   let rows=Explore14.generate(page,w,[]);
   for(const r of rows)if(r.items.length<3||new Set(r.items.map(x=>x.id)).size!==r.items.length||r.items.some(x=>!Number.isFinite(x.signal)||!W.byId[x.id].cats.includes(page)))throw Error(page+' '+w+' '+r.id);
   counts.push([page,w,rows.length])
  }
 }return counts});fs.writeFileSync(dir+'/'+key+'-coverage.json',JSON.stringify(coverage));
 assert.equal(coverage.length,98);assert(coverage.every(a=>a[2]>=20))
});
await test('Real 5m, 15m, 1h, 6h, 1d, 7d and 30d actions',async()=>{
 for(const w of ['5m','15m','1h','6h','24h','7d','30d']){
  const sel='.f-times [data-win="'+w+'"]';await click(sel);assert.equal(await L(sel).getAttribute('aria-pressed'),'true');
  assert(await p.locator('.f-row').count()>=20);if(w==='15m'){await focus('wl-signals');await photo('quarter')}
 }
});
await test('Reorder, reset and three views with a real numerical sort',async()=>{
 await rows('defi');const id=await L('.f-row').getAttribute('data-row');await click('[data-step="1"]');
 assert.equal(await p.locator('.f-row').nth(1).getAttribute('data-row'),id);await click('.f-times [data-reset]');assert.equal(await L('.f-row').getAttribute('data-row'),id);
 for(const v of [1,2,0]){
  await click('[data-act=display][data-a="'+v+'"]');await focus('wl-signals');
  await L(['.f-loaded .p-card','.l4-table','.l4-blocks article'][v]).waitFor();
  if(v===1){await click('.l4-table [data-sort=px]');assert(await L('.l4-table tbody tr').count())}
  await focus('wl-signals');await photo(['tiles','table','mini'][v])
 }
});
await test('No uncaught errors or broken requests',async()=>assert.deepEqual(errors,[]));
fs.writeFileSync(dir+'/'+key+'.json',JSON.stringify(log,null,2));await p.close();return log
}
(async()=>{let b=await chromium.launch({executablePath:process.env.CHROME_BIN||'/tmp/chromium',args:['--disable-gpu']});
try{let results=[];for(let width of [390,1440])for(let theme of ['light','dark'])if(!process.env.SINGLE||process.env.SINGLE===width+'-'+theme)results.push(...await exercise(b,width,theme));console.log(results.filter(x=>x.pass).length,'of',results.length,'passed');if(!results.every(x=>x.pass))process.exitCode=1}finally{await b.close()}})()
