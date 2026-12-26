const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../..'),{chromium}=require(require.resolve('playwright',{paths:[root+'/source']}));
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||'/tmp/chromium',args:['--disable-gpu']});
 try{
 for(const phone of [true,false])for(const colorScheme of ['light','dark']){
 const viewport=phone?{width:390,height:664}:{width:1440,height:900};
 const p=await b.newPage({viewport,colorScheme,isMobile:phone,hasTouch:phone,offline:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(5500);
 const tap=s=>p.locator(s).first()[phone?'tap':'click']();
 await p.goto(pathToFileURL(path.join(root,'pages/home/'+(phone?'phone':'desktop')+'.html')).href);
 await p.waitForFunction(()=>window.P13&&window.SH);
 const ids=await p.evaluate(()=>P13.people.map(x=>x.id));assert.equal(ids.length,16);
 ids.push(ids.shift());
 for(const id of ids){
  await tap('.wallet-choice');await tap('[data-act=who][data-a="'+id+'"]');
  await p.waitForFunction(id=>W.S.who===id&&!W.S.over&&document.querySelector('.w-rows>.w-row--trios')&&!document.querySelector('.w-row--trios .pending14'),id);
  const r=await p.evaluate(()=>[...document.querySelectorAll('.w-rows>.w-row')].slice(0,3).map(n=>n.dataset.k));
  assert.deepEqual(r,['home:popular','home:ptoks','home:trios']);console.log(viewport.width,colorScheme,id,r.join(' '));
 }
 await p.close();
 }
 console.log('64 of 64 shelf positions passed')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
