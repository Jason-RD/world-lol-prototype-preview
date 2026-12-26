'use strict';
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]),out=path.resolve(process.argv[3]);
const {chromium}=require(require.resolve('playwright',{paths:[__dirname,path.join(root,'source'),root]}));
fs.mkdirSync(out,{recursive:true});
const traced=process.env.TRACE_CPU==='1';
const raw=path.join(out,'samples.jsonl'),rows=[];
assert(!fs.existsSync(raw),'Use a fresh output folder');
const rounds=Number(process.env.ROUNDS||1);
assert(Number.isInteger(rounds)&&rounds>0);
const cases=[[390,844]];
const ids='returning buyer holder trouble btc_hodler eth_maxi sol_meme_sniper dry_powder_whale base_social bnb_retail hyperevm_perps rwa_allocator cycle_whale ai_gaming micro_degen new'.split(' ');
const key=m=>[m.width,m.height,m.theme,m.id].join('/');
const reference=process.argv[4]?new Map(fs.readFileSync(process.argv[4],'utf8').trim().split('\n').map(s=>{const m=JSON.parse(s);return [key(m),m]})):null;
const fail=m=>!m.kept||m.ms>=50||m.layoutMs>=50||m.checkedMs>=50||m.picks!==12||!m.view||m.offset!==0||m.pending||m.hydrated!==12||m.logos!==12||m.charts!==12||m.badHour||m.firstCharts!==12||new Set(m.order).size!==12;
async function run(round,width,height,theme){
 const phone=width<720,b=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--disable-gpu','--no-zygote','--single-process','--num-raster-threads=1','--disable-dev-shm-usage','--js-flags=--max-old-space-size=300']});
 try{
  const p=await b.newPage({viewport:{width,height},hasTouch:phone,isMobile:phone,offline:true,colorScheme:theme,reducedMotion:'reduce'});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(30000);
  await p.goto(pathToFileURL(path.join(root,'pages/home',phone?'phone.html':'desktop.html')).href);
  await p.waitForFunction(()=>window.SH&&window.P13);await p.waitForTimeout(450);
  assert.deepEqual(await p.evaluate(()=>{const a=P13.people.map(r=>r.id);a.push(a.shift());return a}),ids);
  const events=[],cdp=traced&&await p.context().newCDPSession(p);
  if(traced){
   cdp.on('Tracing.dataCollected',msg=>events.push(...msg.value));
   await cdp.send('Tracing.start',{categories:'blink.user_timing,devtools.timeline',transferMode:'ReportEvents'});
  }
  await p.evaluate(traced=>{
   window.metrics=[];let pressed;
   window.addEventListener('pointerdown',e=>{
    if(e.target.closest('.pw-item [data-act=who]'))pressed=performance.now()
   },true);
   let prepared=false;
   const promote=W.LOOK.promote;
   if(promote)W.LOOK.promote=(...args)=>prepared=!!promote(...args);

   window.addEventListener('click',e=>{
    const target=e.target.closest('.pw-item [data-act=who]');if(!target)return;
    const start=performance.now(),id=target.dataset.a,main=document.querySelector('#main'),pop=main.querySelector('.w-row--popular');
    if(traced)performance.mark('wstart-'+id);
    const elapsed=()=>+(performance.now()-start).toFixed(2);
    function done(){
     if(W.S.who!==id||W.S.over||document.querySelector('.pw-item'))return requestAnimationFrame(done);
     const n=main.querySelector('.w-row--popular'),line=n.querySelector('h2').innerText,view=main.querySelector('.p-top').offsetHeight;
     const m={id,ms:elapsed(),prepared,kept:n===pop,picks:n.querySelectorAll('[data-coin]').length,view,line};
     requestAnimationFrame(()=>{
      m.toFrameMs=elapsed();const rail=n.querySelector('.w-row__track');
      m.offset=rail.scrollLeft;m.pending=main.querySelectorAll('[data-tail]').length;
      m.hydrated=n.querySelectorAll('.p-card .p-window').length;m.layoutMs=elapsed();
      function verify(){
       const cards=[...rail.querySelectorAll('.p-card')];
       m.order=cards.map(c=>c.dataset.coin);
       m.charts=cards.filter(c=>{
        const svg=c.querySelector('svg.w-spark');
        if(!(svg?.querySelector('path.w-spark__l[d^=M]')||svg?.querySelectorAll('circle').length===2))return false;
        const r=svg.getBoundingClientRect();return r.width>0&&r.height>0
       }).length;
       const hour=cards.filter(c=>c.dataset.span==='h1');
       m.hour=hour.length;
       m.sparse=0;m.badHour=0;
       for(const c of hour){
        const coin=W.byId[c.dataset.coin],q=coin.hourPrices||coin.intra?.[3];
        const samples=coin.hourPrices?.length||(q?.length===25?5:2);
        const line=c.querySelector('svg.w-spark path.w-spark__l')?.getAttribute('d')||'';
        if(samples===2)m.sparse++;
        if(!line.startsWith('M')||(line.match(/L/g)||[]).length!==samples-1||
          (samples===2&&(!c.querySelector('.w-spark.two-prices')||!c.querySelector('.p-window i'))))m.badHour++;
       }
       m.firstCharts??=m.charts;
       m.logos=cards.filter(c=>c.querySelector('.p-id .w-coin__f img')?.getBoundingClientRect().width>0).length;
       m.checkedMs=elapsed();
       m.pressMs=+(performance.now()-pressed).toFixed(2);
       m.fromPress=+(start-pressed).toFixed(2);
       if(m.charts<12&&m.checkedMs<1000)return requestAnimationFrame(verify);
       m.plot=cards.map(c=>[c.dataset.span,c.querySelector('svg.w-spark')?.outerHTML]);
       m.top=[...main.querySelectorAll('.p-picks .p-card,.p-activity .p-card')].map(c=>[c.dataset.coin,c.dataset.span,c.querySelector('svg.w-spark')?.outerHTML]);
       if(traced)performance.mark('wend-'+id);
       window.metrics.push(m)
      }
      verify()
     })
    }
    window.addEventListener('click',done,{once:true})
   },{capture:true})
  },traced);
  const click=s=>p.locator(s).first()[phone?'tap':'click']();
  for(const id of ids){
   await click('.wallet-choice');await click('.pw-item [data-act=who][data-a="'+id+'"]');
   await p.waitForFunction(id=>window.metrics.at(-1)?.id===id,id);
   const m={round,width,height,theme,...await p.evaluate(()=>window.metrics.at(-1))};
   for(const k of ['plot','top']){
    const a=m[k];
    m[k+'Count']=a.length;m[k]=require('node:crypto').createHash('sha256').update(JSON.stringify(a)).digest('hex');
   }
   fs.appendFileSync(raw,JSON.stringify(m)+'\n');rows.push(m);
   if(reference){const old=reference.get(key(m));assert(old);assert.deepEqual(m.order,old.order);assert.equal(m.line,old.line);if(!m.hour)assert.equal(m.plot,old.plot);assert.equal(m.top,old.top)}
   await p.waitForTimeout(190);
  }
  if(traced){
   const completed=new Promise(res=>cdp.once('Tracing.tracingComplete',res));
   await cdp.send('Tracing.end');await completed;
   for(const id of ids){
    const a=events.find(e=>e.name==='wstart-'+id),z=events.find(e=>e.name==='wend-'+id);
    assert(a&&z);
    const selected=events.filter(e=>e.pid===a.pid&&e.tid===a.tid&&e.ts>=a.ts&&e.ts<z.ts&&e.dur);
    const metric={round,width,height,theme,id,wall:(z.ts-a.ts)/1e3,thread:a.tts&&z.tts?(z.tts-a.tts)/1e3:null};
    for(const k of ['UpdateLayoutTree','Layout','ParseHTML','MinorGC','MajorGC']){
     const job=selected.filter(e=>e.name===k);
     metric[k]={count:job.length,ms:job.reduce((s,e)=>s+e.dur,0)/1e3}
    }
    fs.appendFileSync(path.join(out,'thread.jsonl'),JSON.stringify(metric)+'\n');
   }
  }
  assert.deepEqual(errors,[]);
  console.log(b.version(),round,width,height,theme,rows.slice(-16).filter(fail).map(x=>[x.id,x.checkedMs,x.firstCharts]));
 }finally{await b.close()}
}
(async()=>{
 for(let i=1;i<=rounds;i++)for(const [w,h] of cases)for(const theme of ['light','dark'])await run(i,w,h,theme);
 assert.equal(rows.length,cases.length*2*ids.length*rounds);
 const lines=['group,metric,n,p50,p95,p100,under50,missing_at_first_frame'];
 function stats(label,a){
  for(const col of ['ms','layoutMs','checkedMs','pressMs']){
   if(!a.length)continue;const v=a.map(m=>m[col]).sort((a,b)=>a-b);
   const q=p=>v[Math.ceil(v.length*p)-1];
   lines.push([label,col,v.length,q(.5),q(.95),v.at(-1),v.filter(x=>x<50).length,a.filter(x=>x.firstCharts!==12).length].join(','))
  }
 }
 stats('all',rows);stats('phone',rows.filter(x=>x.width<720));stats('desktop',rows.filter(x=>x.width>=720));
 for(const [w,h] of cases)for(const t of ['light','dark'])stats(w+'x'+h+' '+t,rows.filter(x=>x.width===w&&x.height===h&&x.theme===t));
 for(let r=1;r<=rounds;r++)stats('round '+r,rows.filter(x=>x.round===r));
 fs.writeFileSync(path.join(out,'results.csv'),lines.join('\n')+'\n');
 console.log(lines.join('\n'));if(rows.some(fail))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=2});

