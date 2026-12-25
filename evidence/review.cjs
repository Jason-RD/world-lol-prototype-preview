const path=require('node:path'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),fs=require('node:fs');
const root=path.resolve(process.argv[2]||path.join(__dirname,'..')),toURL=f=>pathToFileURL(path.join(root,f)).href;
const {chromium}=require(require.resolve('playwright',{paths:[path.join(__dirname,'../source')]}));
(async()=>{
 const browser=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
  const gallery=await browser.newPage({viewport:{width:1440,height:900},offline:true});
  await gallery.goto(toURL('screenshots/index.html'));
  const unique=new Set();
  for(const profile of ['390x664','390x844','1440x900']){
   await gallery.selectOption('#viewport',profile);
   const filenames=await gallery.evaluate(async()=>{
    const list=[],picker=document.querySelector('#screen');
    for(const option of picker.options)list.push(option.value);
    const out=[];
    for(const key of list){
     picker.value=key;picker.dispatchEvent(new Event('change'));
     for(const i of document.querySelectorAll('main img')){
      await i.decode();out.push([i.naturalWidth,i.naturalHeight,i.src.split('/').slice(-2).join('/')])
     }
    }
    return out
   });
   for(const [w,h,name] of filenames){assert.equal(profile,w+'x'+h);unique.add(name)}
   const curr=await gallery.inputValue('#screen');await gallery.click('#prev');assert.notEqual(await gallery.inputValue('#screen'),curr);await gallery.click('#next');assert.equal(await gallery.inputValue('#screen'),curr);
  }
  assert.equal(unique.size,fs.readdirSync(path.join(root,'screenshots'),{recursive:true}).filter(f=>String(f).endsWith('.png')).length);
  console.log('Gallery images decoded and sizes verified',unique.size);await gallery.close();
  for(let w of [390,1440]){
   const p=await browser.newPage({viewport:{width:w,height:w===390?844:900},offline:true,isMobile:w===390,hasTouch:w===390});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   const f=toURL('pages/home/'+(w===390?'phone':'desktop')+'.html');
   await p.goto(f+'#/wallet/ethereum/0xb829e684df8e31b402a4d4aedf3bbc18a52e7589');await p.locator('.ip-pack button').waitFor({timeout:6000});
   const facts=await p.evaluate(()=>[getComputedStyle(document.querySelector('.ip-profile-head small')).color,document.querySelector('.ip-pack p').innerText,document.querySelectorAll('.ip-asset').length]);
   console.log('Cold wallet',w,JSON.stringify(facts));assert.equal(facts[0],'rgb(229, 226, 230)');assert.equal(facts[2],12);
   await p.reload();await p.locator('.ip-pack button').waitFor({timeout:6000});
   for(const s of ['sol','wif','pump']){
    await p.evaluate(s=>{location.hash='#/coin/'+({sol:'solana',wif:'dogwifcoin',pump:'pump-fun'})[s]},s);
    const item=p.locator('.ip-profile[href*="/demo-'+s+'-"]');await item.waitFor({state:'attached',timeout:5500});
    if(w===390)await p.locator('[data-ip=people] h2 button').click();
    await item.click();await p.locator('.ip-wallet').waitFor({timeout:5100});
    const buttons=p.locator('.ip-pack button');assert.equal(await buttons.count(),s==='pump'?0:1);
    if(s!=='pump'){
     await buttons.click();await p.waitForFunction(()=>W.S.cart.length===3);
     const order=await p.evaluate(()=>W.S.cart.map(y=>[W.byId[y.id].sym,y.usd]));
     console.log('Demo wallet',w,s,JSON.stringify(order));assert.equal(order.reduce((n,x)=>n+x[1],0),100);
     await p.evaluate(()=>{W.S.cart=[];W.S.fresh=null;W.draw(true)});
    }
   }
   assert.deepEqual(errors,[]);await p.close()
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
