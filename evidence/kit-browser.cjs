// Offline test of the separately copied Cross Communicator runtime and host controls.
const path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const base=path.join(__dirname,'..'),kit=path.join(base,'prod-kit');
const load=name=>require(require.resolve(name,{paths:[base+'/source']}));
const {chromium}=load('playwright'),esbuild=load('esbuild');
(async()=>{
 const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
 let count=0;
 for(const f of fs.readdirSync(kit+'/store',{recursive:true})){
  const file='store/'+f;
  if(!fs.statSync(kit+'/'+file).isFile())continue;
  assert(fs.readFileSync(kit+'/'+file).equals(fs.readFileSync(base+'/'+file)),file);count++
 }
 console.log('Runtime files identical',count);
 for(const [width,height,colorScheme] of [[390,664,'dark'],[1440,900,'light']]){
  const p=await b.newPage({offline:true,viewport:{width,height},colorScheme});
  p.setDefaultTimeout(9000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(pathToFileURL(kit+'/store/index.html').href);
  const at=s=>p.locator(s).first().waitFor();
  await at('.p-picks .w-spark');
  for(const [k,s] of [['perps','.hub15'],['perps?tab=leaders','.rank15'],['coin/bitcoin','.ip-stack'],['lol','.earn15']]){
    await p.evaluate(k=>location.hash='#/'+k,k);await at(s);
  }
  console.log('Standalone runtime',width,colorScheme,'Home, Perps, board, intel, calculator');
  await p.goto('about:blank');
  await p.setContent('<main></main><section></section>');
  const script=esbuild.buildSync({entryPoints:[kit+'/index.js'],bundle:true,format:'iife',globalName:'Kit',write:false}).outputFiles[0].text;
  await p.addScriptTag({content:script});
  await p.evaluate(()=>{
   window.fills=[];window.price={symbol:'BTC',allowed:true,mark:46000,cap:40,maintenance:.0125,venueRate:.00045,builderRate:.001,observedAt:10,validUntil:30};
   window.control=Kit.mountPaperTicket(document.querySelector('main'),{readMarket:()=>price,readCash:()=>10000,onPaperFill:x=>fills.push(x),clock:()=>20});
   const r=document.querySelector('section:not(.quick15)');r.innerHTML=Kit.flywheel();Kit.bindFlywheel(r)
  });
  await p.locator('[data-event="px.percent"]').first().click();await p.locator('input[type=range]').press('ArrowRight');
  await p.locator('.fire15 button').last().click();
  const r=await p.evaluate(()=>fills[0]);assert.equal(r.stake,500);assert.equal(r.lev,2);assert.equal(r.side,1);
  await p.evaluate(()=>price.observedAt=12);await p.locator('.fire15 button').first().click();assert.equal(await p.evaluate(()=>fills.length),1);
  await p.evaluate(()=>control.destroy());assert.equal(await p.locator('main button').count(),0);
  await p.locator('[data-amount15=other]').fill('0');assert.equal(await p.locator('[data-total15]').innerText(),'100 LOL');
  assert.deepEqual(errors,[]);console.log('Embeddable modules',width,'paper buy, changed quote, teardown and calculator passed');
  await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
