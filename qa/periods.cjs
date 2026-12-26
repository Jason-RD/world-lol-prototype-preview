const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--disable-gpu','--no-zygote','--single-process','--num-raster-threads=1','--disable-dev-shm-usage','--js-flags=--max-old-space-size=300']})
 const results=[]
 try {
  for(const [width,height] of [[390,664],[390,844],[393,852],[1440,900]])for(const theme of ['light','dark']){
   if(process.argv[2] && process.argv[2]!==width+'x'+height+'-'+theme)continue;
   const phone=width<700,p=await b.newPage({isMobile:phone,hasTouch:phone,viewport:{width,height},colorScheme:theme,offline:true,reducedMotion:'reduce'});p.setDefaultTimeout(60000)
   let errors=[];p.on('pageerror',e=>errors.push(e.message))
   await p.goto(pathToFileURL(process.cwd()+'/pages/home/'+(phone?'phone':'desktop')+'.html').href)
   await p.waitForFunction(()=>window.SH&&window.P13&&window.WD?.l1)
   await p.waitForTimeout(1100)
   for(const place of ['home','desk']){
    if(place==='desk'){await p.evaluate(()=>location.hash='#/perps/BTC');await p.locator('#graph svg').first().waitFor();await p.waitForTimeout(300)}
    for(const t of (place==='home'?[1,2,3,0]:['interval:30','interval:300','style:swing','interval:14400','interval:86400','style:day'])){
     const sel=place==='home'?'[data-act="pulse"][data-a="home:'+t+'"]':'[data-cmd="'+t+'"]'
     await p.evaluate(({place,sel})=>{
      window.lastCheck=null
      const root=place==='home'?document:document.querySelector('wl-terminal').shadowRoot
      const key=place==='home'?'.p-picks .p-card svg.w-spark':'#graph svg'
      const old=root.querySelector(key).outerHTML
      window.addEventListener('click',()=>{
       const start=performance.now()
       function tick(){
        const c=[...root.querySelectorAll(key)]
        if(root.querySelector(sel)?.getAttribute('aria-pressed')==='true'&&c.length>=(place==='home'?5:1)&&c[0].outerHTML!==old&&c.every(s=>s.getBoundingClientRect().width>0&&s.querySelector('path,rect,line'))){
         window.lastCheck={ms:+(performance.now()-start).toFixed(1),charts:c.length};return
        }
        if(performance.now()-start>2000){window.lastCheck={fail:true,key,n:c.length,pressed:root.querySelector(sel)?.getAttribute('aria-pressed'),changed:c[0]?.outerHTML!==old};return}
        requestAnimationFrame(tick)
       }
       requestAnimationFrame(tick)
      },{capture:true,once:true})
     },{place,sel})
     await p.locator(sel).first()[phone?'tap':'click']()
     await p.waitForFunction(()=>window.lastCheck);const check=await p.evaluate(()=>window.lastCheck)
     const row={place,width,height,theme,t,...check};console.log(JSON.stringify(row));assert(!check.fail);results.push(row)
    }
   }
   assert.deepEqual(errors,[]);await p.close()
  }
 }finally{await b.close()}
 for(const test of ['home','desk','all']){
  const v=results.filter(x=>test==='all'||x.place===test).map(x=>x.ms).sort((a,b)=>a-b)
  console.log(test,v.length,(v[v.length/2-1]+v[v.length/2])/2,v[Math.ceil(v.length*.95)-1],v.at(-1),v.filter(x=>x<50).length)
 }
})().catch(e=>{console.error(e);process.exitCode=1})
