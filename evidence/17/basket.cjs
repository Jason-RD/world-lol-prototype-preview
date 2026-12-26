const {pathToFileURL}=require('node:url'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),{chromium}=require(require.resolve('playwright',{paths:[root+'/source']}));
const wallet=require('../../source/gen/intel16.json').wallets.find(x=>x.walletId==='multi-token-rotator');
(async()=>{
 const browser=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
 for(const [width,height] of [[390,664],[1440,900]])for(const theme of ['light','dark']){
 const mobile=width===390,key=width+'-'+theme;
 const p=await browser.newPage({viewport:{width,height},hasTouch:mobile,isMobile:mobile,colorScheme:theme,offline:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(6500);const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const tap=async s=>{const el=p.locator(s).first();if(mobile)await el.tap();else await el.click()};
 await p.goto(pathToFileURL(path.join(root,'pages/home/'+(mobile?'phone':'desktop')+'.html')).href);
 await p.waitForFunction(()=>window.SH&&window.P13);
 await tap('.wallet-choice');await tap('[data-act=who][data-a=buyer]');await p.waitForFunction(()=>W.S.who==='buyer'&&!W.S.over);
 await p.evaluate(r=>location.hash=r+'?from=ONDO',wallet.route);
 const btn='.ip-pack button';await p.locator(btn).waitFor();
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
 const offer=await p.locator('.ip-pack').innerText();const box=await p.locator(btn).boundingBox();
 assert(box.y>=0&&box.y+box.height<height-(mobile?59:0),JSON.stringify(box));
 assert(!/\b(CAP|SENT)\b/.test(offer));assert.match(offer,/LIT \$50 · ENA \$25 · SHIB \$25/);
 assert.match(offer,/with costs · \d+ signature/);
 await p.screenshot({path:path.join(__dirname,'shots/'+key+'-basket.png')});
 if(mobile)await tap('.ip-breakdown details summary');
 const plus=p.locator('.ip-related button');assert.equal(await plus.count(),10);
 for(const el of await plus.all()){
  await el.evaluate(x=>x.scrollIntoView({block:'center',behavior:'instant'}));
  await p.waitForFunction(x=>{const r=x.getBoundingClientRect();return x.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))},await el.elementHandle());
  assert.equal(await el.evaluate(n=>n.parentElement.querySelector('.w-coin').offsetWidth),32)
 }
 await tap(btn);await p.waitForFunction(()=>W.S.cart.length===3);
 const cart=()=>p.evaluate(()=>W.S.cart.map(x=>[W.byId[x.id].sym,x.usd]));
 assert.deepEqual(await cart(),[['LIT',50],['ENA',25],['SHIB',25]]);
 const before=await cart();await tap(btn);assert.deepEqual(await cart(),before);assert.match(await p.locator(btn).innerText(),/Already in your cart/);
 await p.evaluate(()=>location.hash='#/checkout');await p.locator('.tx-map').waitFor();
 const [amount,n]=await p.evaluate(()=>{const q=WP.order();return [W.cents(q.total),q.sigs.length]});
 assert(offer.includes(amount+' with costs · '+n+' signature'),offer);assert.deepEqual(errors,[]);
 console.log(key,'pack, tappable centers, 32px logos, duplicate guard and matching checkout',amount,n,'signatures, CTA bottom',box.y+box.height);
 await p.close()
 }
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
