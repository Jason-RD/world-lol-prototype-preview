// Run from the extracted root. Writes only to the supplied evidence directory.
const {chromium}=require('playwright'),{pathToFileURL}=require('node:url'),fs=require('fs'),assert=require('node:assert/strict')
const size=process.argv[2]||'390x844',out=process.argv[3]||'results'
fs.mkdirSync(out,{recursive:true})
const [width,height]=size.split('x').map(Number)
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--disable-gpu','--no-zygote','--single-process','--js-flags=--max-old-space-size=300']})
 const phone=width<720,p=await b.newPage({viewport:{width,height},isMobile:phone,hasTouch:phone,offline:true,reducedMotion:'reduce'})
 p.setDefaultTimeout(13000)
 const errors=[],results=[]
 try{
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(pathToFileURL(process.cwd()+'/store/index.html').href+'#/perps')
  await p.waitForFunction(()=>window.U16&&window.W&&window.WP)
  const assets=await p.evaluate(async()=>{
   await W.run('who','buyer')
   const pt=W.ptoks.filter(c=>c.sale)
   for(const c of pt)W.S.wallet.money.push({id:c.id,chain:'hyperevm',n:100.001/c.px,cost:c.px})
   W.save()
   return [...pt.map(c=>c.id),'solana','ethereum']
  })
  assert.equal(assets.length,8)
  for(const theme of ['light','dark']){
   await p.emulateMedia({colorScheme:theme})
   for(const id of assets){
    const old=await p.evaluate(()=>document.querySelector('.w-sellh h1')?.textContent??null)
    await p.evaluate(id=>location.hash='#/sell/'+id,id)
    await p.waitForFunction(old=>{const e=document.querySelector('.w-sellh h1');return e&&e.textContent!==old},old)
    await p.evaluate(async()=>{await document.fonts.ready; window.scrollTo(0,0)})
    for(const zoom of [100,135]){
     const m=await p.locator('.w-sellh').evaluate(async(el,z)=>{
      const r=document.documentElement,orig=r.style.fontSize
      if(z!==100)r.style.setProperty('font-size',parseFloat(getComputedStyle(r).fontSize)*z/100+'px','important')
      await new Promise(requestAnimationFrame)
      const box=s=>el.querySelector(s).getBoundingClientRect(),t=box('p'),h=box('header'),b=el.getBoundingClientRect(),l=box('.w-spark__l'),a=box('svg.w-spark'),title=box('h1')
      const m={name:el.querySelector('h1').textContent,body:el.querySelector('p').innerText,chartGap:a.top-h.bottom,traceGap:+(l.top-t.bottom).toFixed(2),height:a.height,traceHeight:+l.height.toFixed(1),fits:l.bottom<=b.bottom+1&&a.bottom<=b.bottom+1&&t.left>=0&&t.right<=innerWidth+1&&title.right<=innerWidth+1&&r.scrollWidth<=innerWidth+1&&el.scrollWidth<=el.clientWidth+1}
      if(z!==100){r.style.removeProperty('font-size');if(orig)r.style.fontSize=orig}
      return m
     },zoom)
     const row={size,theme,id,zoom,...m};results.push(row)
     assert(m.body.includes('You hold')&&m.height>=80&&m.traceHeight>1&&m.chartGap>=0&&m.traceGap>=6&&m.fits,JSON.stringify(row))
     if(zoom===100&&id==='pt-ivol'&&['390x844','1440x900'].includes(size)){
      await p.waitForTimeout(250)
      await p.screenshot({path:out+'/ivol-'+size+'-'+theme+'.png',animations:'disabled'})
     }
    }
   }
  }
  assert.deepEqual(errors,[]);assert.equal(results.length,32)
  fs.writeFileSync(out+'/'+size+'.json',JSON.stringify(results,null,2))
  console.log(size,results.length,'pass, min text-to-trace distance',Math.min(...results.map(r=>r.traceGap)))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
