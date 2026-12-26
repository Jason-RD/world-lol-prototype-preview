// Offline only. Pass an extracted candidate root or the prebuilt demo directory.
import {chromium} from 'playwright'
import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
const [root,out,tag='candidate',which='all']=process.argv.slice(2)
const before=tag.startsWith('before')
fs.mkdirSync(out,{recursive:true})
const report=[]
const pending=s=>!s.includes('Jason')&&s.includes('0.25%')
const amount=(a,b)=>Math.abs(a-b)<0.000001
for(const width of (which==='all'?[393,1440]:[Number(which)])){
 const mobile=width===393
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,args:['--disable-gpu','--no-zygote','--single-process','--num-raster-threads=1','--disable-dev-shm-usage','--js-flags=--max-old-space-size=300']})
 const p=await b.newPage({viewport:{width,height:mobile?852:900},offline:true,serviceWorkers:'block',isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce',colorScheme:mobile?'light':'dark'})
 const row={width,checks:[],errors:[],shots:[]};report.push(row)
 const check=(name,ok,detail)=>{row.checks.push({name,ok:!!ok,detail});if(!ok){console.log('FAIL',width,name,JSON.stringify(detail)?.slice(0,135));if(!before)process.exitCode=1}}
 p.on('pageerror',e=>{row.errors.push(e.message);console.log('page error',e.message)})
 await p.route(/^https?:/,r=>{row.errors.push('external request');return r.abort()})
 p.setDefaultTimeout(25000)
 const el=s=>p.locator(s+':visible').first()
 const tap=s=>mobile?el(s).tap():el(s).click()
 const act=a=>tap('[data-act="'+a+'"]')
 const go=async(h,s)=>{await p.evaluate(h=>location.hash='/'+h,h);await el(s).waitFor()}
 const snap=async (name,s)=>{
  if(s)await el(s).evaluate(e=>e.scrollIntoView({behavior:'instant',block:'center'}))
  await p.waitForTimeout(230)
  const f=tag+'-'+width+'-'+name+'.png'
  if(process.env.SCREENSHOTS==='1'){await p.screenshot({path:path.join(out,f),animations:'disabled'});row.shots.push(f)}
 }
 const state=()=>p.evaluate(()=>({cash:U16.account().cash(),waiting:W.S.lol?.waiting??0,who:W.S.who}))
 try{
  await p.goto(pathToFileURL(path.resolve(root,'store/index.html')).href,{timeout:60000})
  await p.waitForFunction(()=>window.W&&window.WP&&window.SH&&window.U16)
  await p.evaluate(async()=>{await W.run('who','buyer');await W.need('js/checkout');await W.need('js/cart')})
  await go('perps/tokens/VOL','.w-ptbuy')
  await el('[data-in="pt.type"]').fill('100');await p.waitForTimeout(340)
  const detail=await el('.w-ptbuy').innerText()
  row.detail=detail
  check('Token detail identifies locked fee and 2× credit',!detail.includes('none on this yet')&&pending(detail)&&detail.includes('2× LOL')&&detail.includes('50 LOL'))
  await snap('detail','.w-ptbuy')
  const first=await state()
  await tap('.w-ptbuy [data-act=addUsd]')
  if(await p.locator('[data-act=agreePT]:visible').count())await act('agreePT')
  await p.waitForFunction(()=>W.S.cart.length===1)
  for(const section of ['cart','checkout']){
   await go(section,'.w-slip__paper')
   await p.waitForTimeout(280)
   const bill=await el('.w-slip__paper').innerText()
   const q=await p.evaluate(()=>{const q=WP.order();return {coins:q.coins,fee:q.fee,lol:q.lol,total:q.total,n:q.sigs.length,by:q.by.map(x=>x.cents),basis:q.legs[0].ensemble44}})
   row[section]={q,bill}
   check(section+' fee and LOL',q.coins===10000&&q.fee===25&&q.lol===50,q)
   check(section+' shows locked rate and reward',pending(bill)&&bill.includes('2× LOL')&&bill.includes('50 LOL'))
   if(!before)await snap(section,'.w-slip__paper')
  }
  if(before){console.log(tag,width,row.cart.q);continue}
  check('Cart and checkout same total',row.cart.q.total===row.checkout.q.total&&row.cart.q.total===row.cart.q.by.reduce((a,n)=>a+n,0))
  check('Preview cannot credit LOL',JSON.stringify(await state())===JSON.stringify(first))
  if(await p.locator('[data-act="co.gas"]:visible').count())await act('co.gas')
  await act('co.sign')
  await el('[data-act="sig.next"]').waitFor()
  check('Signature review carries fee label',pending(await el('[data-act="sig.next"]').evaluate(e=>e.closest('[role=dialog]')?.innerText||e.parentElement.parentElement.innerText)))
  await act('sig.next')
  for(let i=0;i<row.checkout.q.n;i++){
   await p.waitForFunction(i=>W.S.over?.step==='ask'&&W.S.over?.i===i,i);await act('sig.yes')
  }
  await p.waitForFunction(()=>W.S.orders[0]?.state==='done'&&W.S.route.name==='order',null,{timeout:45000})
  await el('.w-ordh').waitFor()
  const filled=await state()
  row.purchase={first,filled}
  const receipt=await p.evaluate(()=>({txt:WP.receiptText(W.S.orders[0]),leg:W.S.orders[0].legs[0],shown:document.querySelector('#main').innerText}))
  row.receipt=receipt
  check('Filled receipt and copied text retain the confirmed-in-Demo basis',pending(receipt.shown)&&pending(receipt.txt)&&receipt.txt.includes('+50 LOL credited'))
  check('One receipt, one 50 LOL credit, one exact debit',amount(first.cash-filled.cash,row.checkout.q.total/100)&&filled.waiting-first.waiting===50&&receipt.leg.ensemble44.feeMicros===250000,filled)
  await snap('receipt','[data-ensemble44]')
  await p.reload()
  await p.waitForFunction(()=>window.U16?.account()&&window.W?.S.orders[0]?.state==='done')
  check('Reload cannot duplicate settlement',JSON.stringify(await state())===JSON.stringify(filled))
  await go('perp-tokens/iVOL/','wl-terminal #amount')
  await el('wl-terminal #amount').fill('25')
  await p.waitForTimeout(150)
  const box=await el('wl-terminal #mintQuote').innerText()
  check('Direct mint shows fractional basis and rounded total',pending(box)&&box.includes('12.5 LOL')&&box.includes('$25.06')&&box.includes('$0.0625'),box)
  await snap('desk','wl-terminal #mintQuote')
  await tap('wl-terminal [data-cmd=mint]')
  if(await p.locator('[data-act=agreePT]:visible').count())await act('agreePT')
  await p.waitForFunction(()=>U16.account().b.fills[0]?.event==='Mint')
  const minted=await state()
  check('Direct mint uses same cash and pending LOL',amount(filled.cash-minted.cash,25.06)&&minted.waiting-filled.waiting===12.5,minted)
  const posted=await p.evaluate(()=>({repeat:(U16.credit||U16.flush)(),last:U16.account().b.fills[0]}))
  check('Mint fee and shop fee separated, no replay',!posted.repeat&&posted.last.ensemble44.feeMicros===62500&&posted.last.mintFeeUSD===.025&&posted.last.shopFeeUSD===.06,posted)
  await go('lol','.w-calc')
  await tap('[data-act="lol.kind"][data-a="pt"]')
  await act('lol.amt')
  const calc=await el('.w-calc').innerText()
  check('LOL calculator labels the locked rate',pending(calc)&&calc.includes('2× LOL')&&calc.includes('12.5'),calc)
  await tap('[data-act="lol.kind"][data-a="redeem"]');const sold=await el('.w-calc').innerText();check('LOL calculator uses 1× on redemption',sold.includes('1× LOL')&&sold.includes('6.25'),sold)
  const quotes=await p.evaluate(()=>{
    const {S,byId}=W,lines={}
    for(const c of W.ptoks.filter(x=>x.sale)){
      S.cart=[{id:c.id,usd:100},{id:'solana',usd:100}]
      W.draw(true)
      const q=WP.order()
      lines[c.sym]={fee:q.fee,lol:q.lol,pt:q.legs.filter(l=>l.b.pt).reduce((n,l)=>n+l.lol,0),spot:q.legs.filter(l=>!l.b.pt).reduce((n,l)=>n+l.lol,0)}
    }
    S.cart=[{id:'solana',usd:100}];W.draw(true)
    const q=WP.order();S.cart=[];W.draw(true)
    return {lines,spot:{lol:q.lol,fee:q.fee}}
  })
  for(const sym of ['iVOL','VOL','BEAR','BULL','iBEAR','iBULL']){
   const q=quotes.lines[sym]
   check(sym+' and SOL earn 50 + 25 on a mixed order',q&&q.pt===50&&q.spot===25&&q.lol===75&&q.fee===50,q)
  }
  check('Spot fee unchanged',quotes.spot.fee===25&&quotes.spot.lol===25,quotes.spot)
  const test=await p.evaluate(async()=>{
   const {S}=W
   S.cart=[{id:'pt-bear',usd:100},{id:'solana',usd:100}]
   S.mode='now';S.trap='pt-bear';W.draw(true)
   const q=WP.order(),was=S.lol.waiting
   const forged=structuredClone(q.legs)
   forged[0].lol=999
   let guard=false
   const cash=U16.account().cash()
   try{U16.settle(forged)}catch{guard=true}
   const preserved=U16.account().cash()===cash
   WP.start('buy',q)
   const o=S.orders[0]
   const advance=()=>{
    for(const x of o.legs)x.t0=Date.now()-1000000
    WP.step()
    return {state:o.state,earned:WP.earned(o),delta:Number((S.lol.waiting-was).toFixed(6)),text:WP.receiptText(o)}
   }
   const partial=advance(),failed=o.legs.find(x=>x.state==='failed')
   if(!failed)return {partial,guard,preserved}
   const key=o.id+':'+failed.k
   S.trap=null;await W.run('ord.again',key)
   const retried=advance()
   await W.run('ord.again',key)
   return {partial,retried,replay:advance(),guard,preserved}
  })
  row.partial=test
  check('A tampered reward cannot settle or debit',test.guard&&test.preserved)
  check('Failed Ensemble leg earns zero while SOL settles',test.partial.state==='partial'&&test.partial.delta===25&&test.partial.earned===25&&test.partial.text.includes('0 Demo LOL credited.'))
  check('Successful retry posts only the missed credit',test.retried?.delta===75&&test.retried.earned===75&&test.retried.state==='done')
  check('Repeat delivery is idempotent',test.replay?.delta===75&&test.replay.state==='done')
  for(const region of [{country:'US'},{countryCode:'CA',regionCode:'ON'},{country:'CA',subdivision:'CA-ON'},{sanctioned:true},{country:'CA',province:'Quebec'}]){
    const result=await p.evaluate(async region=>{
      globalThis.WL21=region
      const {S}=W
      await W.goTo('#/perps/desk')
      const ticket=!!document.querySelector('wl-terminal')
      await W.goTo('#/perps/tokens/VOL')
      const token=!!document.querySelector('.w-ptbuy')
      await W.goTo('#/cart')
      S.cart=[{id:'solana',usd:100}];W.draw(true)
      const spot=WP.order().lol
      S.cart=[];W.draw(true)
      return {ticket,token,spot,cap:U16.cap('pt-vol')}
    },region)
    const allowed=true
    check('Region '+JSON.stringify(region)+' with spot unaffected',result.ticket===allowed&&result.token===allowed&&result.spot===25&&(result.cap>0)===allowed,result)
  }
  check('No page errors or external requests',!row.errors.length,row.errors)
  console.log(tag,width,row.checks.filter(x=>x.ok).length+'/'+row.checks.length)
 }catch(e){console.error(e.message,await p.evaluate(()=>[W?.S?.route,W?.S?.over?.step,document.querySelector('#main')?.innerText.slice(-250)]).catch(()=>null));row.errors.push(e.message);process.exitCode=1}
 finally{await b.close();fs.writeFileSync(path.join(out,tag+'.json'),JSON.stringify(report,null,2)+'\n')}
}
