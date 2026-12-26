// The independent audit's failures are checked on visible text, layout and actual wallet transitions.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),zlib=require('node:zlib');
module.exports=async({BASE,ROOT,SIZES,theme,launch,check})=>{
 const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8'),snap=JSON.parse(read('source/gen/ptok-nav.json'));
 const names=['Table geometry and active column','Wallet change, true holdings and title','Matched hourly NAV, marks, sizes, dates','Local payment and explicit override','Two-source funding, signatures and receipt','Order Boxes, bridge, deposit and gas reserve','Canonical compilation, row policy and load bytes','Eligible route and error-free handoff'];
 const failures=names.map(()=>[]);let browser;
 const {config}=await import(require('node:url').pathToFileURL(path.join(ROOT,'source/tools/formula.mjs')));
 async function device(size){
 const phone=size==='phone',vp=SIZES[size],ctx=await browser.newContext({viewport:vp,isMobile:phone,hasTouch:phone,offline:true,colorScheme:theme,reducedMotion:'reduce'});
 const p=await ctx.newPage(),E=(fn,x)=>p.evaluate(fn,x),L=s=>p.locator(s).first(),wait=n=>p.waitForTimeout(n);
 p.setDefaultTimeout(4600);const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const shot=async name=>{if(!process.env.CAPTURE)return;const f=path.join(ROOT,'screenshots',vp.width+'x'+vp.height+'-'+theme);fs.mkdirSync(f,{recursive:true});await p.screenshot({path:path.join(f,name+'.png'),animations:'disabled'})};
 const tap=async s=>{const a=L(s);if(phone)await a.tap();else await a.click();await wait(140)};
 const go=async r=>{await p.mouse.move(0,0);await E(r=>{location.hash='#/'+r},r);await wait(350)};
 const open=async()=>{await p.goto(BASE+'/pages/home/'+size+'.html');await p.waitForFunction(()=>window.SH);await E(()=>W.need("js/market"));await wait(260)};
 const test=async(i,fn)=>{try{await fn();console.log('Verified',size,i)}catch(e){console.log('FAILURE',size,i,e.stack.slice(0,460));failures[i-40].push(size+' '+e.message.slice(0,330))}};
 const pay=async(cart,who='buyer')=>{await go('');await E(async([cart,who])=>{await W.run('who',who);Object.assign(W.S,{cart:cart.map(([id,usd])=>({id,usd})),land:{},mode:'now',manualPay:false,payPlan:{},amt:25,batch:false,fresh:null,over:null,declines:{}});W.draw(true)},[cart,who]);await go('checkout');await L('.tx-map').waitFor()};
 const map=async()=>{
  if(!await E(()=>document.querySelector('.tx-map').open))await tap('.tx-map summary');
  const d=await E(()=>{let q=WP.order(),a=document.querySelector('.tx-map');return{count:q.sigs.length,nodes:[...a.querySelectorAll('[data-sign]')].map(n=>n.dataset.sign),types:q.sigs.map(x=>x.kind),text:a.innerText,sources:q.by.map(x=>x.key),total:q.total,fee:q.fee,lol:q.lol,gas:q.netSum,bridge:q.bridge,reserve:q.keep,extra:q.extra,coins:q.coins,spend:q.by.reduce((s,x)=>s+x.cents,0),can:WP.canPay(W.S.pay)}});
  assert.deepEqual(d.nodes,d.types);assert(d.text.includes(d.count+' signature'));assert(Math.abs(d.spend-d.total)<.0001);assert(Math.abs(d.total-d.coins-d.fee-d.gas-d.bridge-d.reserve-d.extra)<.0001);return d
 };
 await open();
 await test(40,async()=>{
  await tap('[data-act=display][data-a="1"]');
  await L('.m-table tbody tr').waitFor();
  for(const [i,label] of ['24H','7D','30D'].entries()){
   if(i)await tap('[data-act=pulse][data-a="home:'+i+'"]');
   const obs=await E(phone=>{
    const g=document.querySelector('.m-table'),edge=g.getBoundingClientRect().right-1;
    const inside=(a,max)=>{let r=document.createRange();r.selectNodeContents(a);const b=r.getBoundingClientRect(),c=a.getBoundingClientRect();return b.width>0&&b.left>=c.left-.6&&b.right<=Math.min(max,c.right)+.6&&b.top>=c.top-.5&&b.bottom<=c.bottom+.5};
    const items=[...g.querySelectorAll('tbody tr')].slice(0,5);
    const bad=items.filter(r=>{const x=r.cells,a=x[0].querySelector('a b'),add=x[0].querySelector('.m-compact button'),b=add?.getBoundingClientRect();return !inside(a,edge)||!inside(x[1],edge)||!inside(x[2],edge)||!x[2].textContent.includes('%')||phone&&(!(b&&b.width>=43.9&&b.height>=43.9&&b.right<edge)||x[x.length-1].getBoundingClientRect().width>0&&x[x.length-1].querySelector('button')?.getBoundingClientRect().width>0)});
    return {bad:bad.map(a=>a.dataset.coin),title:g.querySelector('th:nth-child(3)').innerText,syms:items.map(a=>a.querySelector('a b').innerText),right:edge,next:items[0].cells[3].getBoundingClientRect().left}
   },phone);console.log('Table',size,obs);assert.equal(obs.bad.length,0);assert(obs.title.includes(label));if(phone)assert(obs.next>obs.right-.55);
   if(!i){assert(obs.syms.includes('ONDO'));await shot('60-ondo-table')}
  }
  for(let i=0;i<2;i++)await tap('.m-table th:nth-child(2) button');
  const tiny=await E(()=>{const c=document.querySelector('tr[data-coin="baby-doge-coin"] td:nth-child(2)'),r=document.createRange();r.selectNodeContents(c);const rect=r.getBoundingClientRect(),box=c.getBoundingClientRect();return [c.textContent,rect.left>=box.left-.5&&rect.right<=box.right+.5&&rect.width>0]});
  assert.deepEqual(tiny,['$0.0000000002127',true]);console.log('Precision',size,tiny);await shot('60-small-price');
 });
 await E(()=>{W.S.times={};W.S.market={};W.run('display','0')});await wait(280);
 await test(41,async()=>{
  const title=()=>L('.w-row--popular .w-h2').innerText();
  assert.equal(await title(),'Most swapped in 24 hours');
  await tap('.wallet-choice');await tap('[data-act=who][data-a=holder]');await wait(330);
  await go('portfolio');await go('');
  for(const who of ['holder','buyer','trouble','holder']){
   if(await E(()=>W.S.who)!==who){await E(w=>W.run('who',w),who);await go('');await wait(220)}
   await L('.w-row--popular').scrollIntoViewIfNeeded();await wait(280);
   assert.equal(await title(),'Popular · not in your wallet yet');
   const d=await E(()=>{const held=new Set(W.S.wallet.money.filter(m=>m.n>0).map(m=>m.id)),shown=[...document.querySelectorAll('.w-row--popular [data-coin]')].map(n=>n.dataset.coin);return [held.size,shown.length,shown.filter(x=>held.has(x)),SH.popular().list.filter(c=>held.has(c.id))]});
   assert(d[0]>0&&d[1]>4&&!d[2].length&&!d[3].length);
   if(who==='holder')await shot('61-holder');
  }
  assert(await E(()=>{let x=SH.popular().list[0];W.S.wallet.money.push({id:x.id,n:1e-10,chain:'solana'});W.draw(true);return !SH.popular().list.some(c=>c.id===x.id)}));
 });
 await test(42,async()=>{
  await go('perps/tokens');await L('.s-cat .nav-tape').waitFor();await shot('62-nav');
  for(const [k,win] of Object.entries({d:'1D',w:'7D',m:'30D',y:'sinceSep30'})){
   await tap('[data-act=ptSpan][data-a="'+k+'"]');
   const paths=await E(()=>[...document.querySelectorAll('.s-cat .s-token')].map(a=>[a.dataset.coin,a.querySelector('.nav-tape path').getAttribute('d'),+a.querySelector('.nav-tape').dataset.points]));
   assert.equal(new Set(paths.map(x=>x[1])).size,6);
   for(const [id,d,n] of paths){const v=Object.values(snap.tokens).find(t=>t.symbol.toLowerCase()===id.slice(3));const from=Math.floor(v.windows[win].windowStartSec/3600)*3600;
    const h=v.hourly.filter(x=>x.observed&&x.hourStartSec>=from);assert.equal(n,h.length);assert.equal(d.match(/[ML]/g).length,h.length);
    const lo=Math.min(...h.map(p=>p.close)),hi=Math.max(...h.map(p=>p.close)),ys=d.matchAll(/[ML][0-9.]+ ([0-9.]+)/g);let j=0;for(const [,y]of ys)assert(Math.abs(+y-(58-23*(h[j++].close-lo)/(hi-lo)))<.006);assert.equal(j,n);
   }
  }
  for(const [sym,x]of Object.entries(snap.tokens)){
   await go('perps/tokens/'+sym);
   const d=await E(sym=>{const a=document.querySelector('.s-single .s-token');return [a.innerText,a.querySelector('.nav-tape')?.getAttribute('aria-label'),W.ptoks.find(c=>c.sym===sym).px,WD.ptok.t[sym].h]},sym);
   assert(d[1].startsWith(sym+' '));assert(d[0].includes('$'+(x.current.vaultSizeUsd/1000).toFixed(1)+'K · Dec 25'));assert.equal(d[2],x.current.navPerShareUsd);
   const periods=await E(()=>[...document.querySelectorAll('.s-single .nav-mark b')].map(e=>+e.dataset.start));
   assert.deepEqual(periods,Object.values(x.windows).map(w=>w.baselineNavPerShareUsd));assert(!d[0].includes('%'));
   assert.deepEqual(d[3],x.hourly.filter(v=>v.observed).map(v=>[v.hourStartSec*1000,v.close]));
   if(sym==='iVOL')await shot('63-ivol');
  }
  assert(await E(()=>{const c=W.ptoks[0],a=WD.ptok.t[c.sym],h=a.h;a.h=[];const t=SH.token(c);a.h=h;return !t.includes('<path class="w-spark__l"')&&t.includes('Hourly NAV unavailable')}));
 });
 await test(43,async()=>{
  await pay([['ethena',25]]);await shot('64-automatic');
  if(phone)assert(await E(()=>['.purchase-summary','.change-pay summary','.w-bill .is-sum','.w-cobar'].every(s=>{let r=document.querySelector(s)?.getBoundingClientRect();return r&&r.top>=0&&r.bottom<=innerHeight+1})));
  const a=await map();assert.deepEqual(a.sources,['usdt-ethereum']);assert.equal(a.bridge,0);assert.deepEqual(a.types,['allow','swap']);assert(a.text.includes('1inch'));
  await tap('.change-pay summary');await tap('[data-act="co.pay"][data-a="usdc-solana"]');const b=await map();
  assert(b.count===1&&b.text.includes('Relay')&&b.bridge>0);await shot('65-map');
  if(!await E(()=>document.querySelector('.change-pay').open))await tap('.change-pay summary');await tap('.auto-pay');
  assert.deepEqual((await map()).sources,a.sources);
  await pay([['solana',100],['ethereum',25],['dogwifcoin',25]]);const t=await map();
  assert.equal(t.lol,56.25);assert(t.text.includes('Jupiter')&&t.sources.length===2&&t.count===3&&t.bridge===0);
 });
 await test(44,async()=>{
  await pay([['ethena',2500]]);const q=await map();
  assert(q.can&&q.sources.length===2&&q.count>1);assert(await E(()=>WP.order().by.every(x=>WP.free(x.key)>=x.cents)));await shot('66-split');
  await tap((phone?'.w-cobar ':'.w-slip ')+'[data-act="co.sign"]');await tap('[data-act="sig.next"]');
  for(let i=0;i<q.count;i++){
   await p.waitForFunction(i=>W.S.over?.step==='ask'&&W.S.over.i===i,i);
   await tap('[data-act="sig.yes"]')
  }
  await p.waitForFunction(()=>W.S.route.name==='order');await E(()=>{for(let x of W.S.orders[0].legs)x.t0-=120000;WP.step();W.draw(true)});
  const done=await E(()=>{let o=W.S.orders[0];return [o.state,o.sigs,o.total,o.lol,o.legs.length]});
  assert.deepEqual(done,['done',q.count,q.total,q.lol,2]);await shot('67-split-receipt');
 });
 await test(45,async()=>{
  await pay([['ethena',1000]]);
  for(const m of ['turtle','fox']){await tap('[data-act="mode.set"][data-a="'+m+'"]');let r=await map();assert(r.text.includes('4 slices')&&r.types.includes('box'));await shot('68-'+m)}
  await pay([['pt-ivol',25]]);let s=await map();assert(s.text.includes('Ensemble')&&s.text.includes('HyperEVM')&&s.text.includes('Relay'));
  await tap('.change-pay summary');await tap('[data-act="co.pay"][data-a="usdc-base"]');s=await map();assert(s.text.includes('LI.FI')&&s.types.includes('permit'));
  await pay([['ethena',25]],'trouble');assert(await E(()=>!document.querySelector('main').innerText.includes('left for later')&&document.querySelector('.w-slip__paper .w-bill').innerText.includes('wallet reserve')));
 });
 await test(46,async()=>{
  const u='pages/home/'+size+'.html',html=read(u),files=[u,...Array.from(html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g),m=>path.join(path.dirname(u),m[1]))];
  const bytes=files.reduce((n,f)=>n+zlib.gzipSync(fs.readFileSync(path.join(ROOT,f)),{level:9}).length,0);console.log('gzip',size,bytes);assert(bytes<=170000);
  const orig=process.cwd();let expected;try{process.chdir(path.join(ROOT,'source'));expected=config()}finally{process.chdir(orig)}
  assert.deepEqual(await E(()=>W.FORMULA),expected);assert.equal(read('store/js/formula.js'),'globalThis.__wlSettings='+JSON.stringify(expected)+';');
  assert(await E(()=>W.FORMULA.rank.pace===2&&Object.values(WMarket.rules).length>=23&&Object.values(WMarket.rules).every(seq=>seq.every(id=>!!W.RULES[id]))));
 });
 await test(47,async()=>{await pay([['solana',100]]);const d=await map();assert(d.can&&d.sources[0]==='usdc-solana'&&d.count===1&&!d.bridge);assert.deepEqual(errors,[])});
 await ctx.close();
 }
 for(const size of ['phone','desktop']){browser=await launch();try{await device(size)}finally{await browser.close()}}
 names.forEach((name,i)=>check('A'+(40+i),'both',name,failures[i]));
}
