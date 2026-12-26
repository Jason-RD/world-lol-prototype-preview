const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--disable-gpu','--no-zygote','--single-process','--num-raster-threads=1','--disable-dev-shm-usage']});
try{
const p=await b.newPage({offline:true,viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[];
p.setDefaultTimeout(60000);p.on('pageerror',e=>errors.push(e.message));p.on('requestfailed',r=>{if(r.failure()?.errorText!=='net::ERR_ABORTED')errors.push(r.url().slice(-76))});
await p.goto('file://'+process.cwd()+'/store/index.html#/perps');
await p.waitForFunction(()=>window.WP&&window.W&&window.U16?.markets);
const evidence=await p.evaluate(async()=>{
 const pt=W.ptoks.filter(c=>c.sale),x=[],usdc={id:'usd-coin',chain:'hyperevm'};
 for(const token of pt){
  const t={id:token.id,chain:'hyperevm'};
  for(const on of [true,false]){
   const leg={k:'demo',from:on?usdc:t,to:on?t:usdc,usd:100,on,bps:token.bps}
   const q=WP.quote([leg]);x.push({sym:token.sym,on,fee:q.fee,lol:q.lol,ensemble:q.legs[0].vault})
  }
 }
 return {x,lev:U16.markets().map(m=>[m.m,m.lev])}
});
console.log(evidence.x);assert.equal(evidence.x.length,12);
for(const leg of evidence.x){assert.equal(leg.fee,25);assert.equal(leg.lol,leg.on?50:25);assert.equal(leg.ensemble,leg.on?10:30)}
const ceilings=JSON.parse(fs.readFileSync('qa/limits.json','utf-8'));
for(const [sym,lev] of evidence.lev)assert.equal(lev,ceilings[sym],sym);
assert.deepEqual(errors,[]);console.log(evidence.lev.length,'ceilings OK')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
