// Capture the candidate's actual phone merchandising inputs for the paired model.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'..'),{chromium}=require(require.resolve('playwright',{paths:[root+'/source']}));
(async()=>{
 const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,offline:true,reducedMotion:'reduce'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(pathToFileURL(root+'/pages/home/phone.html').href+'#/');
 await p.waitForFunction(()=>window.P13&&window.SH);
 await p.evaluate(async()=>{await W.need('js/discovery')});
 const output=[];
 for(const id of await p.evaluate(()=>P13.people.map(p=>p.id))){
  await p.evaluate(async x=>W.run('who',x),id);await p.waitForTimeout(330);
  const item=await p.evaluate(()=>{
    const rows=[...document.querySelectorAll('.w-rows>.w-row')].map(x=>x.dataset.k.split(':')[1]);
    const recs=[...document.querySelectorAll('.w-row--popular .p-card')].map(n=>n.dataset.coin);
    const packs=SH.homePacks().map(r=>r.l.map(x=>W.byId[x.id].sym));
    const lead=P13.lead(W.ptoks.filter(c=>c.sale))[0]?.sym;
    const program=Explore14.generate('home',P13.plan.defaultTimeframe,[]);
    return {id:W.S.who,window:P13.plan.defaultTimeframe,rows,recs,packs,lead,discovery:program.slice(0,3).map(r=>({id:r.id,coins:r.items.slice(0,4).map(x=>x.id)}))}
  });
  assert.equal(item.id,id);assert.equal(item.recs.length,12);assert(item.packs.length>=3);
  assert(item.rows.includes('trios')&&item.rows.includes('ptoks'));
  output.push(item)
 }
 assert.equal(output.length,16);assert.deepEqual(errors,[]);
 fs.writeFileSync(root+'/ai-formula/exposures.json',JSON.stringify(output,null,2)+'\n');
 console.log('Captured',output.length,'real layouts,',output.reduce((s,x)=>s+x.packs.length,0),'packs')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});
