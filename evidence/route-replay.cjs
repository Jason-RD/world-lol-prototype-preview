// Independent audit aid. Preload deterministic carts, then use Change in the rendered checkout.
const path=require('node:path'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const {chromium}=require(require.resolve('playwright',{paths:[path.resolve(__dirname,'../source')]}));
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true,viewport:{width:390,height:664},offline:true});
 const out={};p.setDefaultTimeout(9000);
 const tap=async sel=>{await p.locator(sel).first().tap();await p.waitForTimeout(180)};
 const read=async key=>{
  await p.locator('.tx-map summary').first().waitFor();
  if(!await p.locator('.tx-map').first().evaluate(e=>e.open))await tap('.tx-map summary');
  out[key]=await p.evaluate(()=>{
   const q=WP.order(),panel=document.querySelector('.tx-map');
   return {source: q.by.map(x=>[x.key,x.cents]),principal:q.coins,storeFee:q.fee,network:q.netSum,bridge:q.bridge,total:q.total,LOL:q.lol,signatures:q.sigs.length,steps:panel.innerText};
  });
  assert.equal(out[key].signatures,await p.locator('.tx-map [data-sign]').count())
 };
 for(const [name,cart] of Object.entries({typed:[['solana',100],['ethereum',25],['dogwifcoin',25]],local:[['ethena',25]],split:[['ethena',2500]]})){
  await p.goto(pathToFileURL(path.resolve(__dirname,'../pages/home/phone.html')).href+'#/');
  await p.waitForFunction(()=>window.SH);
  await p.evaluate(async cart=>{await W.run('who','buyer');Object.assign(W.S,{cart:cart.map(([id,usd])=>({id,usd})),land:{},mode:'now',manualPay:false,payPlan:{},batch:false,fresh:null,over:null});W.draw(true);location.hash='#/checkout'},cart);
  await p.waitForTimeout(640);await read(name);
  if(name!=='split'){
   await tap('.change-pay summary');await tap('[data-act="co.pay"][data-a="usdc-solana"]');
   await read(name+'-override');
   await p.reload();
  }
 }
 assert.deepEqual([out.typed.LOL,out.typed.signatures,out['typed-override'].signatures,out.local.signatures,out.split.source.length],[56.25,3,1,2,2]);
 console.log(JSON.stringify({units:'USD cents except LOL and signatures. The Demo fee includes fractional cents before display rounding.',examples:out},null,2));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
