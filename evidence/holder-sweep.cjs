const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),{chromium}=require(require.resolve('playwright',{paths:[root+'/source']}));
const packet=require('../source/gen/intel16.json'),list=packet.tokens.flatMap(t=>(t.holders.topHolders||[]).map(h=>({sym:t.symbol,route:h.walletPage}))).filter(x=>x.route&&!/^(i?BULL|i?BEAR|i?VOL)$/i.test(x.sym));
const wallet=packet.wallets.find(x=>x.walletId==='multi-token-rotator');
(async()=>{
 const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
 for(const [width,height] of [[390,664],[1440,900]])for(const theme of ['light','dark']){
  const phone=width<700,p=await b.newPage({viewport:{width,height},isMobile:phone,hasTouch:phone,colorScheme:theme,reducedMotion:'reduce',offline:true});
  p.setDefaultTimeout(7000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const base=pathToFileURL(path.join(root,'pages/home/'+(phone?'phone':'desktop')+'.html')).href;
  for (const {sym,route} of [...list,{sym:'',route:wallet.route}]){
   await p.goto(base+route+(sym?'?from='+sym:''));
   await p.locator('.ip-profile-head').waitFor();await p.waitForTimeout(140);
   const facts=await p.evaluate(()=>{const scope=document.querySelector('.ip-wallet');return {head:scope.querySelector('.ip-profile-head').innerText,count:scope.querySelectorAll('.ip-asset').length,empty:[...scope.querySelectorAll('section')].filter(x=>!x.innerText.trim()).length,unknown:(scope.innerText.match(/not checked/ig)||[]).length,width:document.documentElement.scrollWidth,images:[...scope.querySelectorAll('img')].map(x=>[x.width,x.getAttribute('src')])}});
   assert(facts.head.includes(sym),JSON.stringify([sym,route,facts.head]));
   assert(facts.count>0&&facts.empty===0&&facts.unknown<=1&&facts.width<=width+1,JSON.stringify(facts));
   assert(facts.images.every(([w,src])=>w!==34&&src&&!src.includes('/34/')));
  }
  const buttons=p.locator('.ip-related button');assert.equal(await buttons.count(),10);
  const clicked=[];
  for(const n of await buttons.all()){
   const id=await n.getAttribute('data-a');
   await n.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));await p.waitForTimeout(100);
   if(phone)await n.tap();else await n.click();
   await p.waitForFunction(id=>W.S.cart.some(x=>x.id===id),id);clicked.push(id);
  }
  assert.equal(new Set(clicked).size,10);
  console.log(width,theme,'holder origins',list.length,'unique',new Set(list.map(x=>x.route)).size,'cart additions',clicked.join(','));assert.deepEqual(errors,[]);await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
