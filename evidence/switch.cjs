const path=require("node:path"),{pathToFileURL}=require("node:url"),assert=require("node:assert/strict");
const root=path.resolve(__dirname,'..'),{chromium}=require(require.resolve('playwright',{paths:[path.join(root,'source')]}));
(async()=>{
 const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN,args:process.env.MASTER?['--disable-gpu','--js-flags=--max-old-space-size=384']:[]}:{});
 try{
 const p=await b.newPage({viewport:{width:390,height:+process.env.HEIGHT||844},hasTouch:true,isMobile:true,offline:true,colorScheme:process.env.THEME||'light',reducedMotion:'reduce'});
 p.setDefaultTimeout(5000);p.on('pageerror',e=>console.error(e.message));const wait=n=>p.waitForTimeout(n);
 await p.goto(pathToFileURL(path.join(root,'pages/home/phone.html')).href);
 await p.waitForFunction(()=>window.SH&&window.P13);await wait(450);
 const ids=await p.evaluate(()=>P13.people.map(r=>r.id));ids.push(ids.shift());
 await p.evaluate(()=>{
  window.metrics=[];
  window.addEventListener('click',e=>{
   const target=e.target.closest('.pw-item [data-act=who]');if(!target)return;
   const id=target.dataset.a,main=document.querySelector('#main'),pop=main.querySelector('.w-row--popular'),start=performance.now();
   function done(){
    if(W.S.who!==id||W.S.over||document.querySelector('.pw-item'))return requestAnimationFrame(done);
    const n=main.querySelector('.w-row--popular'),line=n.querySelector('h2').innerText,view=main.querySelector('.p-top').offsetHeight,ready=performance.now();
    const m={id,ms:+(ready-start).toFixed(2),kept:n===pop,picks:n.querySelectorAll('[data-coin]').length,view,line};
    requestAnimationFrame(()=>{m.toFrameMs=+(performance.now()-start).toFixed(2);const rail=n.querySelector('.w-row__track');
     m.offset=rail.scrollLeft;m.pending=main.querySelectorAll('[data-tail]').length;
     m.hydrated=n.querySelectorAll('.p-card .p-window').length;
     m.layoutMs=+(performance.now()-start).toFixed(2);metrics.push(m)})
   }
   window.addEventListener("click",done,{once:true})
  },{capture:true})
 });
 for(const id of ids){
  await p.locator('.wallet-choice').first().tap();await p.locator('.pw-item [data-act=who][data-a="'+id+'"]').tap();
  await p.waitForFunction(id=>metrics.at(-1)?.id===id,id);const m=await p.evaluate(()=>metrics.at(-1));console.log(JSON.stringify(m));await wait(190);
 }
 const a=await p.evaluate(()=>metrics);assert.equal(a.length,16);assert(a.every(m=>m.kept&&m.ms<50&&m.picks===12&&m.view>0&&m.offset===0&&!m.pending&&m.hydrated===12));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
