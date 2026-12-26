const {chromium}=require('playwright'),assert=require('node:assert/strict')
const {resolve}=require('node:path'),{pathToFileURL}=require('node:url')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--disable-gpu']})
 try{
 for(const mobile of [true,false]){
  if(process.argv[3] && process.argv[3] !== (mobile?'phone':'desktop'))continue
  const p=await b.newPage({isMobile:mobile,hasTouch:mobile,offline:true,viewport:mobile?{width:390,height:664}:{width:1440,height:900},colorScheme:mobile?'dark':'light',reducedMotion:'reduce'})
  const errors=[];p.on('pageerror',e=>errors.push(e.message))
  await p.goto(pathToFileURL(resolve(process.argv[2],'pages/home',mobile?'phone.html':'desktop.html')).href)
  await p.waitForFunction(()=>window.SH&&window.P13&&window.WD?.l1)
  await p.waitForTimeout(600)
  const click=sel=>p.locator(sel).first()[mobile?'tap':'click']()
  let total=0,reused=0
  for(const t of [1,2,3,0,3,1,0]){
   await p.evaluate(()=>window.was=[...document.querySelectorAll('.w-row--popular .p-card')])
   await click('[data-act="pulse"][data-a="home:'+t+'"]')
   await p.waitForFunction(t=>W.S.times.home===t,t)
   const check=await p.evaluate(()=>{
    const fresh=document.createElement('template')
    fresh.innerHTML=W.pulse('home')+W.SPECIAL.popular.html('home',{})
    const selectors=['.p-picks .p-card,.p-activity .p-card','.w-row--popular .p-card']
    function record(el){
      if(!el)return [];return [el.dataset.coin,el.dataset.span,el.dataset.move,el.querySelector('a.w-tile__look')?.title,el.querySelector('.p-id')?.textContent,el.querySelector('.p-id img')?.getAttribute('src'),el.querySelector('svg.w-spark')?.outerHTML,el.querySelector('.p-quote')?.outerHTML,el.querySelector('.p-window')?.outerHTML,el.querySelector('.p-stats')?.outerHTML,el.querySelector('.p-buy')?.textContent]
    }
    return selectors.map(sel=>{
     const live=[...document.querySelectorAll(sel)],ref=[...fresh.content.querySelectorAll(sel.replace('.w-row--popular','.w-row__track'))]
     return {live:live.length,ref:ref.length,diff:live.map((el,i)=>record(el).map((v,j)=>v!==record(ref[i])[j]?j:-1).filter(x=>x!==-1)).flat(),reused:live.filter(x=>was.includes(x)).length}
    })
   })
   assert.deepEqual(check.map(x=>[x.live,x.ref,x.diff]),[[5,5,[]],[12,12,[]]],JSON.stringify({mobile,t,check}))
   total+=17;reused+=check[1].reused
  }
  // Check both ends after a real horizontal scroll. Visibility must not affect the actual content.
  const rail=p.locator('.w-row--popular .w-row__track').first()
  await rail.evaluate(e=>e.scrollTo({left:e.scrollWidth,behavior:'instant'}))
  await p.waitForTimeout(260)
  const x=await rail.evaluate(e=>e.scrollLeft)
  assert(x>0)
  await click('[data-act="pulse"][data-a="home:1"]')
  await p.waitForFunction(()=>W.S.times.home===1)
  await p.waitForTimeout(210)
  const nextX=await rail.evaluate(e=>e.scrollLeft)
  assert(Math.abs(x-nextX)<1,'Rail moved on period change '+x+' / '+nextX)
  const railEnds=[]
  for(const idx of [11,0]){
   const card=p.locator('.w-row--popular .p-card').nth(idx)
   await card.evaluate(e=>e.scrollIntoView({behavior:'instant',block:'center',inline:'center'}))
   await p.waitForTimeout(200)
   const state=await card.evaluate(async e=>{
    const img=e.querySelector('.p-id img');await img.decode()
    const path=e.querySelector('.w-spark__l'),box=path.getBoundingClientRect()
    const button=e.querySelector('button.p-buy, .p-buy button, .p-buy, [data-act="buy"]')
    const r=button?.getBoundingClientRect(), hit=r&&document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)
    return {id:e.dataset.coin,width:box.width,height:box.height,visible:box.right>0&&box.left<innerWidth&&box.top<innerHeight&&box.bottom>0,logo:img.naturalWidth>0,button:!!(hit&&(hit===button||button.contains(hit)||hit.contains(button)))}
   })
   assert(state.visible&&state.height>0&&state.width>0&&state.logo&&state.button,JSON.stringify(state))
   railEnds.push(state)
  }
  await p.evaluate(()=>location.hash='#/perps/BTC')
  await p.locator('#graph svg').first().waitFor()
  await p.evaluate(()=>window.ticket=document.querySelector('wl-terminal').shadowRoot.querySelector('#ticket'))
  for(const cmd of ['interval:30','interval:300','style:swing','interval:14400','interval:86400','style:day']){
   const sel='[data-cmd="'+cmd+'"]'
   await click(sel)
   assert.ok(await p.evaluate(s=>{
    const root=document.querySelector('wl-terminal').shadowRoot
    return ticket&&root.querySelector('#ticket')===ticket&&root.querySelector(s).getAttribute('aria-pressed')==='true'&&root.querySelector('#graph svg')
     ? true:false
   },sel),cmd)
  }
  assert.deepEqual(errors,[])
  console.log(JSON.stringify({mobile,cardsCompared:total,reused,deskChanges:6,sameTicket:true,x,nextX,railEnds,errors}))
  await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
