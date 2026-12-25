const path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),root=path.resolve(__dirname,'..');
const {chromium}=require(require.resolve('playwright',{paths:[root+'/source']}));
(async()=>{
 const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
 for(const [width,height,theme]of [[390,664,'light'],[1440,900,'dark']]){
 const p=await b.newPage({viewport:{width,height},isMobile:width===390,hasTouch:width===390,reducedMotion:'reduce',colorScheme:theme,offline:true});
 await p.goto(pathToFileURL(root+'/pages/home/'+(width<600?'phone':'desktop')+'.html').href);
 await p.waitForFunction(()=>window.SH&&window.P13);
 for(const id of ['buyer','holder']){
  await p.locator('.wallet-choice').first().click();assert.doesNotMatch(await p.locator('#over').innerText(),/Pass 12|Draft from captured posts/);
  await p.locator('.pw-item [data-act=who][data-a="'+id+'"]').first().click();await p.waitForTimeout(550);
  await p.locator('[data-k="home:trios"]').first().evaluate(n=>n.scrollIntoView({block:"center"}),null,{timeout:2500});await p.waitForTimeout(420);
  const body=await p.locator('#main').innerText(),info=await p.evaluate(()=>({p:P13.plan.perpTokenUpsell?.why,packs:SH.homePacks().map(x=>x.name)}));
  console.log(width,id,info,body.match(/.{0,15}one order.{0,12}/gi)?.slice(0,2),body.includes('about twice'));
  assert.doesNotMatch(body,/Pass 12|Put Idle|Hedge half|one tap|Draft from captured posts|The 1-hour view is on/i);
  assert.match(body,/Three coins, one order/);if(id==="holder")assert.match(body,/about twice/);
  if(id==='holder')assert.match(info.p,/about twice/);
  if(id==='buyer')assert(info.packs.includes('Stablecoin Starter 3-Pack'));
 }
 await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
