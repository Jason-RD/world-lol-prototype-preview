const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),{chromium}=require(require.resolve('playwright',{paths:[root+'/source']}));
(async()=>{
 const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
 const log=['assetId,symbol,holders,top10,pulseCard,emptyCards,story,voices'];
 const errs=[];
 const p=await b.newPage({viewport:{width:390,height:664},isMobile:true,hasTouch:true,offline:true,reducedMotion:'reduce'});
 p.on('pageerror',e=>errs.push(e.message));
 await p.goto(pathToFileURL(root+'/pages/home/phone.html').href+'#/coin/bitcoin');
 await p.waitForFunction(()=>window.Intel);
 const ids=await p.evaluate(()=>W.coins.filter(c=>c.sale).map(c=>c.id));
 for(const id of ids){
  await p.evaluate(id=>location.hash='#/coin/'+id,id);
  await p.waitForFunction(id=>document.querySelector('.ip-stack')?.dataset.intel===id,id,{timeout:8000});
  const obs=await p.evaluate(id=>{
   const c=W.byId[id],d=document.querySelector('.ip-stack'),g=s=>d.querySelector(s);
   return [id,c.sym,c.holders||HolderAtlas.assets[id]?.count,c.top10,+!!g('[data-ip=people]'),d.querySelectorAll('.ip-body:empty').length,+!!g('[data-ip=book]'),+!!g('[data-ip=x]')]
  },id);
  assert.equal(obs[4],Number(!!obs[2]||obs[3]!=null),id);assert(!obs[5]);log.push(obs.join(','))
 }
 assert.equal(ids.length,433);assert.deepEqual(errs,[]);
 fs.writeFileSync(root+'/evidence/checks/catalog-pages.csv',log.join('\n')+'\n');console.log('All 433 detail routes verified');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
