// Extra offline quote audit. No signatures, mutations limited to this isolated context.
const path=require('node:path'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const base=path.join(__dirname,'..'),{chromium}=require(require.resolve('playwright',{paths:[path.join(base,'source')]}));
(async()=>{
 const browser=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
  const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,offline:true,reducedMotion:'reduce'}),fail=[];
  p.on('pageerror',e=>fail.push(e.message));
  await p.goto(pathToFileURL(path.join(base,'pages/home/phone.html')).href);
  await p.waitForFunction(()=>window.SH&&window.P13);
  await p.evaluate(()=>Promise.all([W.need('js/market'),W.need('js/checkout')]));
  const result=await p.evaluate(async()=>{
   const store=W.S, profiles=[];
   for(let w of P13.people){
    await W.run('who',w.id);
    if(!w.connected)continue;
    const row={id:w.id,period:P13.plan.defaultTimeframe,quickAdd:P13.amounts(),personalLead:P13.plan.perpTokenUpsell.token,amount:Math.round(W.walletSum()),packs:[]};
    for(let pack of SH.homePacks()){
     Object.assign(store,{cart:[],land:{},fresh:null,manualPay:false,payPlan:{}});
     SH.addAll(pack.l);
     WP.automatic();
     let q=WP.order();
     row.packs.push({name:pack.name,lines:store.cart.map(x=>[W.byId[x.id].sym,x.usd,store.land[x.id]]),funding:q.by.map(x=>x.key),principalCents:q.coins,feeCents:q.fee,networkCents:q.netSum,bridgeCents:q.bridge,extraCents:q.keep+q.extra,totalCents:q.total,LOL:q.lol,signatures:q.sigs.length,canPay:WP.canPay(store.pay,q),issues:WP.troubles(q).map(x=>x.k)});
     const last=row.packs.at(-1);
     if(!last.canPay){
       if(last.issues.join()==='gas'){
        await W.run('co.gas','1');last.action='Use network fee from payment';
       }else if(last.issues.join()==='short'){
        await W.run('co.fit','50');WP.automatic();last.action='Resize to $50 after explicit approval';
       }
       const f=WP.order();last.recovery={coins:f.coins,total:f.total,signatures:f.sigs.length,canPay:WP.canPay(store.pay,f)}
     }
    }
    Object.assign(store,{cart:[],land:{},fresh:null,manualPay:false,payPlan:{}});
    profiles.push(row)
   }
   return profiles
  });
  console.log(JSON.stringify(result,null,2));
  assert.deepEqual(fail,[]);assert.equal(result.length,15);
  for(let w of result){
   assert.equal(w.packs.length,3);
   for(let v of w.packs){
    assert.equal(v.lines.length,3);assert.equal(v.principalCents,10000);assert.equal(v.totalCents,10000+v.feeCents+v.networkCents+v.bridgeCents+v.extraCents);
    assert(v.totalCents<=10200&&v.signatures>0);assert(v.canPay||v.recovery?.canPay,w.id+' '+v.name+' '+v.issues)
   }
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message);process.exit(1)});
