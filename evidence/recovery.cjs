// Actual shopper controls after three funding edge cases, in isolated Demo contexts.
const path=require('node:path'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const base=path.join(__dirname,'..'),{chromium}=require(require.resolve('playwright',{paths:[path.join(base,'source')]}));
(async()=>{
 const browser=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
  for(const theme of ['light','dark']) for(const [width,height] of [[390,664],[390,844],[1440,900]]){
   const phone=width<720,size=phone?'phone':'desktop',vp=width+'x'+height+'-'+theme,errors=[];
   const p=await browser.newPage({viewport:{width,height},colorScheme:theme,isMobile:phone,hasTouch:phone,offline:true,reducedMotion:'reduce'});
   p.setDefaultTimeout(7200);p.on('pageerror',e=>errors.push(e.message));
   const E=(fn,x)=>p.evaluate(fn,x),wait=n=>p.waitForTimeout(n),tap=async s=>{let a=p.locator(s+':visible').first();if(phone)await a.tap();else await a.click();await wait(130)};
   const go=async r=>{await E(r=>{location.hash='#/'+r},r);await wait(320)};
   await p.goto(pathToFileURL(path.join(base,'pages/home/'+size+'.html')).href);await p.waitForFunction(()=>window.SH&&window.P13);
   if(phone)await go('portfolio');
   await tap('[data-act="wal.open"]');await tap('[data-act="wal.pick"][data-a="Phantom"]');await tap('[data-act="wal.yes"]');
   await p.waitForFunction(()=>W.S.wallet&&W.S.who==='buyer'&&P13.plan.personaId==='buyer'&&!W.S.over);
   await go('');assert(await E(()=>document.querySelector('.w-row--popular').innerText.includes('not in your wallet yet')));console.log(vp,'simulated Phantom connect',await E(()=>P13.plan.buildMs));
   for(let id of ['bnb_retail','micro_degen','ai_gaming']){
    await go('');await tap('.wallet-choice');await tap('[data-act=who][data-a="'+id+'"]');await tap('.w-row--trios [data-act=trio]');
    assert.equal(await E(()=>W.S.cart.length),3);
    await go('checkout');await p.locator('.tx-map').first().waitFor();
    const source=await E(()=>W.S.pay);let repair='automatic';
    if(id==='bnb_retail')assert.equal(source,'bnb-bnb');
    else{
     assert.equal(await E(()=>WP.canPay(W.S.pay)),false);
     const act=id==='micro_degen'?'co.fit':'co.gas';
     if(phone)await tap('.w-cobar [data-act="co.see"]');
     const s='#fix [data-act="'+act+'"]';repair=await p.locator(s).first().innerText();
     await tap(s);
    }
    const q=await E(()=>{const o=WP.order();return [WP.canPay(W.S.pay),o.sigs.length,o.total,o.lol,o.coins]});
    console.log(vp,id,source,repair,JSON.stringify(q));assert(q[0]&&q[1]>0);
    assert(id==='micro_degen'?q[4]<10000:q[4]===10000);
    await tap((phone?'.w-cobar ':'.w-slip ')+'[data-act="co.sign"]');await tap('[data-act="sig.next"]');
    for(let i=0;i<q[1];i++){await p.waitForFunction(i=>W.S.over?.step==='ask'&&W.S.over.i===i,i);await tap('[data-act="sig.yes"]')}
    await p.waitForFunction(()=>W.S.route.name==='order');await E(()=>{for(let x of W.S.orders[0].legs)x.t0-=120000;WP.step();W.draw(true)});
    assert.deepEqual(await E(()=>{let o=W.S.orders[0];return [o.state,o.sigs,o.total,o.lol,o.legs.length]}),['done',q[1],q[2],q[3],3]);
    console.log('SETTLED',vp,id);
   }
   assert.deepEqual(errors,[]);await p.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
