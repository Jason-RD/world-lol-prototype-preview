const {chromium}=require(require.resolve('playwright',{paths:[process.cwd()+'/source']})),{pathToFileURL}=require('url'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--disable-gpu']});try{
const p=await b.newPage({offline:true,viewport:{width:390,height:664}});await p.goto(pathToFileURL(process.cwd()+'/pages/home/phone.html').href);await p.waitForFunction(()=>window.P13&&window.SH);
await p.evaluate(()=>W.run('pulse','home:3'));await p.waitForTimeout(800)
const result=await p.evaluate(()=>{
 let rows=[],counters={},bad=[],t=document.createElement('template');
 for (const c of W.coins) {
  t.innerHTML=W.tile(c,{span:'h1'});const a=t.content.querySelector('.p-card'),win=a.dataset.span;
  const key=win+' / '+(a.querySelector('.s-points')?'two':a.querySelector('path.w-spark__l')?'line':a.querySelector('.w-new')?'empty':'deferred')
  counters[key]=(counters[key]||0)+1
  if(a.querySelector('.s-points')||(win==='h1'&&(!(c.hourPrices?.length>=3&&c.hourPrices.every(x=>Number.isFinite(x)&&x>0))&&(!Number.isFinite(c.m15)||c.intra?.[3]?.length!==25)||!a.querySelector('path.w-spark__l')))||(win!=='h1'&&c.line&8&&win!=='d'))bad.push([c.id,key])
  rows.push([c.id,win,key])
 }
 return {total:rows.length,counters,bad}
});console.log(JSON.stringify(result));assert.equal(result.total,732);assert.deepEqual(result.bad,[])
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
