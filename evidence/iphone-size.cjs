// Additional viewport smoke. Chromium touch emulation only.
const path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
const root=path.join(__dirname,'..'),{chromium}=require(require.resolve('playwright',{paths:[path.join(root,'source')]}));
(async()=>{
 const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
  for(let colorScheme of ['light','dark']){
   const p=await b.newPage({viewport:{width:393,height:852},hasTouch:true,isMobile:true,offline:true,colorScheme,reducedMotion:'reduce'}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000);
   const tap=async s=>{await p.locator(s).first().tap();await p.waitForTimeout(230)},width=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await p.goto(pathToFileURL(path.join(root,'pages/home/phone.html')).href);await p.waitForFunction(()=>window.SH&&window.P13);
   await width();assert.equal(await p.locator('.w-tabs a[href="#/cart"]').count(),1);
   await tap('.wallet-choice');await tap('[data-act=who][data-a=eth_maxi]');
   assert(await p.evaluate(()=>W.S.times.home===1&&P13.plan.perpTokenUpsell.token==='BEAR'));
   await width();await p.locator('#find').fill('ONDO');await p.waitForTimeout(360);await p.keyboard.press('Enter');
   await p.locator('.ip-stack').waitFor();await tap('[data-ip=people] h2 button');await width();
   const s='.ip-row[href*="b829e6"]';await p.locator(s).evaluate(x=>x.scrollIntoView({block:'center',behavior:'instant'}));await p.waitForTimeout(300);
   const y=await p.evaluate(()=>scrollY);await tap(s);await p.locator('.ip-wallet').waitFor();await width();
   await p.goBack();await p.locator(s).waitFor();await p.waitForTimeout(450);
   assert.equal(await p.evaluate(()=>scrollY),y);assert.deepEqual(errors,[]);
   console.log(colorScheme,'393x852 touch · 7D ETH profile · search ONDO · wallet · browser Back',y,'px · pass');await p.close();
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
