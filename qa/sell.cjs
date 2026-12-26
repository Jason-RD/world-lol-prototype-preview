const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),{pathToFileURL}=require('node:url')
;(async()=>{
const w=Number(process.argv[2])||390,h=w===390?844:900
const b=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--disable-gpu','--no-zygote','--single-process','--js-flags=--max-old-space-size=300']})
const p=await b.newPage({viewport:{width:w,height:h},isMobile:w===390,hasTouch:w===390,colorScheme:w===390?'light':'dark',offline:true,reducedMotion:'reduce'})
p.setDefaultTimeout(16000)
const errors=[],checks=[]
const ok=(name,v)=>{assert(v,name);checks.push(name);console.log(name)}
const act=a=>p.locator('[data-act="'+a+'"]:visible').first().click()
p.on('pageerror',e=>errors.push(e.message))
try{
 await p.goto(pathToFileURL(process.cwd()+'/store/index.html').href+'#/perps')
 await p.waitForFunction(()=>window.U16&&window.W&&window.WP)
 await p.evaluate(async()=>{
  await W.run('who','buyer')
  const c=W.byId['pt-ivol']
  // Exact one-hundred-dollar test lot with less than a cent of headroom for downward truncation.
  W.S.wallet.money.push({id:c.id,chain:'hyperevm',n:100.001/c.px,cost:c.px})
  W.save();location.hash='#/portfolio'
 })
 const lot=p.locator('[data-holding^="pt-ivol@"]').first()
 await lot.scrollIntoViewIfNeeded()
 ok('Portfolio labels both rates',/Buy · 2× LOL.+Sell · 1× LOL/.test(await lot.innerText()))
 ok('Portfolio fits',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 await lot.getByText('Sell',{exact:true}).click()
 await p.locator('[data-act="sell.p"][data-a="100"]').click()
 const box=p.locator('.w-slip__paper [data-ensemble44]').first()
 await box.scrollIntoViewIfNeeded()
 console.log(await box.innerText())
 const amount=await box.innerText()
 ok('Sell price basis and 1×',amount.includes('0.25%')&&amount.includes('$0.25')&&amount.includes('1× LOL')&&amount.includes('+25 LOL')&&!amount.includes('+50 LOL'))
 ok('Separate charge',amount.includes('withdrawal 0.30%')&&amount.includes('$0.30'))
 await p.screenshot({path:'qa/redemption-'+w+'.png'})
 const start=await p.evaluate(()=>W.S.lol.waiting)
 await act('sell.sign')
 await p.locator('[data-act="sig.next"]').first().waitFor()
 ok('Sell review', (await p.locator('[data-act="sig.next"]').first().evaluate(e=>e.closest('[role=dialog]')?.innerText||e.parentElement.parentElement.innerText)).includes('+25 LOL'))
 await act('sig.next')
 for(let k=0;k<6;k++){
  await p.waitForFunction(()=>W.S.over?.step==='ask'||W.S.orders[0]?.kind==='sell')
  if(await p.evaluate(()=>W.S.orders[0]?.kind==='sell'))break
  await act('sig.yes')
 }
 await p.waitForFunction(()=>W.S.orders[0]?.state==='done'&&W.S.route.name==='order',null,{timeout:25000})
 const res=await p.evaluate(()=>({text:WP.receiptText(W.S.orders[0]),earned:WP.earned(W.S.orders[0]),balance:W.S.lol.waiting}))
 ok('Sale credits exactly 25 once',res.earned===25&&res.balance-start===25)
 ok('Copied receipt 1× only',res.text.includes('+25 LOL credited')&&!res.text.includes('50 LOL credited'))
 await p.reload();await p.waitForFunction(()=>window.W?.S.orders[0]?.state==='done')
 ok('Reload does not re-credit',await p.evaluate(()=>W.S.lol.waiting)===res.balance)
 ok('No page errors',errors.length===0)
}catch(e){console.error(e.message.slice(0,260),errors,await p.evaluate(()=>document.body.innerText.slice(-350)).catch(()=>''));process.exitCode=1}
finally{fs.writeFileSync('qa/sell-'+w+'.json',JSON.stringify(checks));await b.close()}
})()
