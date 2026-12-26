// Direct browser exercises for Claude's six findings and follow-up cases.
const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium}=require(require.resolve('playwright',{paths:[__dirname+'/source']}));
const out=path.resolve(__dirname,'evidence/19');
const wallets=require('./source/gen/intel16.json').wallets;
const multi=wallets.find(x=>x.walletId==='multi-token-rotator').route.slice(2);
const limits={iVOL:2880,VOL:7640,BULL:3870,BEAR:2210,iBULL:5300,iBEAR:2510};
async function exercise(width,colorScheme){
 const phone=width===390,tag=width+'-'+colorScheme,errors=[],list=[];
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/tmp/chromium',args:['--disable-gpu','--single-process','--no-zygote','--js-flags=--max-old-space-size=192 --max-semi-space-size=4']});
 const p=await browser.newPage({viewport:{width,height:phone?664:900},isMobile:phone,hasTouch:phone,offline:true,reducedMotion:'reduce',colorScheme});
 try{
 p.setDefaultTimeout(5200);p.on('pageerror',e=>errors.push(e.message));
 const L=s=>p.locator(s).first(),tap=async s=>{await L(s)[phone?'tap':'click']();await p.waitForTimeout(110)};
 const screen=s=>p.screenshot({path:path.join(out,tag+'-'+s+'.png'),animations:'disabled'});
 const go=async(r,s)=>{await p.evaluate(r=>location.hash='#/'+r,r);await p.waitForTimeout(260);await L(s).waitFor({state:'attached'})};
 const test=async(name,fn)=>{try{await fn();list.push({name,pass:true});console.log(tag,'pass',name)}
 catch(err){console.log(tag,'FAIL',name,err.message.slice(0,290));list.push({name,pass:false,error:err.message});await screen('issue-'+list.length);await p.keyboard.press('Escape')}};
 const who=async id=>{await tap('.wallet-choice');await tap('[data-act=who][data-a="'+id+'"]');await p.waitForFunction(i=>W.S.who===i&&!W.S.over,id)};
 await p.goto(pathToFileURL(path.join(__dirname,'pages/home/'+(phone?'phone':'desktop')+'.html')).href);
 await p.waitForFunction(()=>window.P13&&window.SH);await p.waitForTimeout(350);
 await test('fair launch and restricted-sale share',async()=>{
  await go('lol','.fair15');const t=await L('.fair15').innerText();assert(t.includes('No LOL was minted for anyone before launch, and LOL is earned only by paying fees. No free airdrop.'));assert(!/allocation for insiders/i.test(t));assert(t.includes('half goes to the company'));await L('.fair15').evaluate(e=>e.scrollIntoView({block:'center'}));await screen('fair');
 });
 for(const [id,wrapped] of Object.entries({bitcoin:'WBTC',ethereum:'WETH',solana:'WSOL'}))await test(id+' wrapper scope',async()=>{
  await go('coin/'+id,'[data-ip=people]');if(await L('[data-ip=people] h2 button').getAttribute('aria-expanded')==='false')await tap('[data-ip=people] h2 button');
  const t=await L('[data-ip=people]').innerText();assert(t.includes(wrapped+' holders')&&t.includes('Wrapper only'),t.slice(0,190));
  assert.doesNotMatch(t,/concentrated|demo data|treasury.linked|seller/i);
  await L('.a-read').evaluate(e=>e.scrollIntoView({block:'center'}));await screen(id);
 });
 await test('weekly volume and count, no prizes',async()=>{
  await go('perps?tab=leaders','.weekly16');await tap('.weekly16 summary');
  const text=await L('#main').innerText();assert.doesNotMatch(text,/award|prize|performance|300.00 LOL|120.00 LOL/i);
  assert.match(text,/25 trades[\s\S]*24 trades[\s\S]*23 trades/);await screen('rank')
 });
 await test('neutral exposure on all four perp markets',async()=>{
  for(const m of ['BTC','ETH','SOL','HYPE']){await go('perps/'+m,'.w-pnt');const t=await L('.w-pnt').innerText();assert.match(t,/exposure/i);assert.doesNotMatch(t,/upside|without managing/i)}
 });
 await test('24H first on markets and category with equal controls',async()=>{
  for(const r of ['perps','perps/tokens']){await go(r,'.sim-report');const a=await p.locator('[data-simkey=span]').evaluateAll(xs=>xs.map(e=>[e.dataset.val,e.ariaPressed,e.offsetWidth,e.textContent]));
   assert.equal(a.length,4);assert.equal(a[0][1],'true');assert.equal(a[0][0],'1D');assert(a.every(v=>Math.abs(v[2]-a[0][2])<2&&!v[3].includes('%')));
   await L('.sim-report').evaluate(e=>e.scrollIntoView({block:'center'}));await screen('sim');for(const w of a){await tap('[data-simkey=span][data-val="'+w[0]+'"]');assert(await L('.sim-result svg').isVisible())}
  }
 });
 await go('','.wallet-choice');await who('dry_powder_whale');
 for(const [sym,cap]of Object.entries(limits))await test('presets, typing, Add and capacity '+sym,async()=>{
  await p.evaluate(()=>{W.S.cart=[];W.draw(true)});
  await go('perps/tokens/'+sym,'.w-ptbuy');
  const read=await p.evaluate(sym=>{const c=W.ptoks.find(t=>t.sym===sym);return [W.maxOf(c),c.vaultSize,Array.from(document.querySelectorAll('[data-act="pt.usd"]'),x=>Number(x.dataset.a))]},sym);
  assert.equal(read[0],cap);assert(cap*10<=read[1]);assert(read[2].length>1&&read[2].every(x=>x<=cap));
  assert.equal(await L('.sim-report [aria-pressed=true]').getAttribute('data-val'),'1D');
  const field=L('[data-in="pt.type"]');await field.fill('10000');await p.waitForTimeout(200);
  assert.equal(await field.inputValue(),String(cap));assert.equal(await L('[data-act="pt.buy"]').getAttribute('data-a'),'pt-'+sym.toLowerCase()+':'+cap);
  if(sym==='iVOL'){await L('.w-ptbuy').evaluate(e=>e.scrollIntoView({block:'center'}));await screen('whale')}
  await tap('.w-ptbuy [data-act=addUsd]');if(await L('[data-act=agreePT]').count())await tap('[data-act=agreePT]');
  const ok=await p.evaluate(()=>[W.S.cart[0]?.usd,!!WLVol.exceeded()]);assert.deepEqual(ok,[cap,false]);
  await go('perps/tokens','.s-token');assert.equal(await p.locator('.s-token[data-coin="pt-'+sym.toLowerCase()+'"] [data-act=addUsd]').count(),0);
  await p.evaluate(()=>{W.S.cart[0].usd+=1;W.draw(true)});assert(await p.evaluate(()=>!!WLVol.exceeded()));
  await go('checkout','#fix');assert.match(await L('#fix').innerText(),/capacity changed/);
 });
 await test('all six plus buttons with oversized wallet default', async()=>{
  await p.evaluate(()=>{W.S.cart=[];W.S.amt=10000;W.draw(true)});await go('perps/tokens','.s-token');await tap('.s-token[data-coin=pt-ivol] [data-act=addUsd]');if(await L('[data-act=agreePT]').count())await tap('[data-act=agreePT]');
  assert.equal(await p.evaluate(()=>W.S.cart[0].usd),2880);
  const actual=await p.evaluate(()=>W.ptoks.filter(x=>x.sale&&x.sym!=='iVOL').map(c=>[c.sym,Number(new DOMParser().parseFromString(SH.token(c),'text/html').querySelector('[data-act=addUsd]').dataset.a.split(':')[1])]));
  assert.equal(actual.length,5);for(const [sym,v] of actual)assert.equal(v,limits[sym]);
 });
 await p.evaluate(()=>{W.S.cart=[];W.draw(true)});await go('','.wallet-choice');await who('buyer');await go(multi,'.ip-pack');
 await test('ten logo cells, identity, nonblank and unmixed sprite offsets',async()=>{
  const r=await p.evaluate(async()=>{
   const rows=[...document.querySelectorAll('.ip-related a')];
   return Promise.all(rows.map(async row=>{
    const c=W.byId[row.hash.split('/').pop()],img=row.querySelector('img'),frame=img.closest('.w-coin'),box=img.parentElement;
    img.loading='eager';await img.decode();
    const r=img.getBoundingClientRect(),f=box.getBoundingClientRect(),i=c.logo-1,cell=i%16;
    return {id:c.id,sym:c.sym,src:img.src.split('/').pop(),frame:frame.offsetWidth,sheet:!!img.classList.contains('w-coin__s'),width:r.width/f.width,h:r.height/f.height,expected:'sheet-'+(1+(i>>4))+'.webp',offsets:[Math.abs(f.x-r.x-f.width*(cell%4)),Math.abs(f.y-r.y-f.height*(cell>>2))]}
   }))
  });
  assert.equal(r.length,10);for(const x of r){assert.equal(x.frame,32);if(x.sheet){assert.equal(x.src,x.expected);assert.equal(x.width,4);assert.equal(x.h,4);assert(x.offsets.every(n=>n<1),JSON.stringify(x))}}
  assert(['CAP','SENT','FET','EDGE'].every(m=>r.some(x=>x.sym===m)));fs.writeFileSync(path.join(out,tag+'-logos.json'),JSON.stringify(r));
  await L('.ip-related').screenshot({path:path.join(out,tag+'-logos.png')})
 });
 await test('pack wording, basket identity, costs and checkout',async()=>{
  await L('.ip-pack').evaluate(e=>e.scrollIntoView({block:'center'}));const t=await L('.ip-pack').innerText();assert.match(t,/Shop 3 of their coins/);assert.match(t,/LIT \$50 · ENA \$25 · SHIB \$25/);assert.doesNotMatch(t,/CAP|SENT|top 3/i);await screen('pack');
  const amount=await L('.ip-pack button').innerText();
  await tap('.ip-pack button');await tap('.ip-pack button');assert.equal(await p.evaluate(()=>W.S.cart.length),3);
  await go('checkout','.tx-map');const total=await p.evaluate(()=>W.cents(WP.order().total));assert(amount.includes(total),amount+' expected '+total)
 });
 for(const [id,why]of [['sol','USDC'],['wif','BONK']])await test('no invalid '+id+' pack',async()=>{
  await go(wallets.find(w=>w.walletId===id+'-demo-whale').route.slice(2),'.ip-wallet');assert.equal(await p.locator('.ip-pack').count(),0);assert((await L('.ip-wallet').innerText()).includes(why))
 });
 await test('top practice confirmation lasts six seconds',async()=>{
  await go('perps?tab=quick','[data-act=trade16]');await tap('[data-act=trade16][data-a=UP]');await L('.receipt19').waitFor();
  const box=await L('.receipt19').boundingBox();assert(box.y<45&&box.y>=0,JSON.stringify(box));await screen('notice');await p.waitForTimeout(5100);assert(await L('.receipt19').isVisible());await L('.receipt19').waitFor({state:'hidden',timeout:2300})
 });
 await test('no page errors',async()=>assert.deepEqual(errors,[]));
 }finally{await browser.close()}
 fs.writeFileSync(path.join(out,tag+'.json'),JSON.stringify(list,null,2));
 return list
}
(async()=>{let a=[];for(let w of [390,1440])for(let t of ['light','dark'])if(!process.env.ONLY||process.env.ONLY===w+'-'+t)a.push(...await exercise(w,t));console.log(a.filter(x=>x.pass).length,'of',a.length,'passed');if(!a.every(x=>x.pass))process.exitCode=1})().catch(e=>{console.error(e);process.exit(2)})
