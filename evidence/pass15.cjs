// Pass 15 shopper controls and data invariants. Every check runs on both paired surfaces.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
module.exports=async({BASE,ROOT,SIZES,theme,launch,check})=>{
 const read=file=>fs.readFileSync(path.join(ROOT,file),'utf8'),snap=JSON.parse(read('source/gen/ptok-nav.json'));
 let b;const names=['Visible first-screen identity for 15 connected personas','Pinned positions including with prior custom order','Distinct matching offers across wallets','Paired simulation vs old positions, report static delta','Catalog top ten fallback and bands across 732','Flow and holder map kept separate','Wallet logos decode at supported sizes','Skip both thin holdings and verify the replacement pack','Pack commit rechecks merged cart size','Leaderboard and prize tiers','Trader profiles deep link','Dollar pressure across crypto and stock markets','View-only stock market','Ticket leverage updates size and liquidation','Cash presets and TP/SL','One-tap long, close and short','Practice fills refresh rank and profile','Halted price blocks fast orders','LOL fair launch and fee rules','Mixed-volume rebate and referral totals','Halving and cross-era allocation','Invalid volume and reset','Pinned policy honors restrictions','Error-free views'];
 const bad=names.map(()=>[]);
 async function device(size){
 const vp=SIZES[size],phone=size==='phone',p=await b.newPage({viewport:vp,colorScheme:theme,isMobile:phone,hasTouch:phone,reducedMotion:'reduce',timezoneId:'America/Denver'});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(4500);
 const L=s=>p.locator(s).first(),E=(...x)=>p.evaluate(...x),wait=n=>p.waitForTimeout(n),click=async s=>{if(phone)await L(s).tap();else await L(s).click();await wait(180)};
 const open=async route=>{await E(r=>location.hash='#/'+r,route);await wait(510)};
 const focus=async s=>{await L(s).evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await wait(260)};
 const who=async id=>{await click('.wallet-choice');await click('[data-act=who][data-a="'+id+'"]');await p.waitForFunction(id=>W.S.who===id&&!W.S.over,id)};
 const shot=async id=>{if(process.env.CAPTURE){const dir=path.join(ROOT,'screenshots',vp.width+'x'+vp.height+'-'+theme);fs.mkdirSync(dir,{recursive:true});await p.screenshot({path:path.join(dir,id+'.png')})}};
 const test=async(i,fn)=>{try{await fn();assert(await E(()=>document.documentElement.scrollWidth<=innerWidth+1),'viewport overflow');console.log('Verified',size,i)}catch(e){bad[i-95].push(size+' '+e.message.slice(0,230));console.log('FAILURE',size,i,e.stack.slice(0,380))}};
 const load=async()=>{await p.goto(BASE+'/pages/home/'+size+'.html#/');await p.waitForFunction(()=>window.SH&&window.P13);await wait(450)};
 const more=async()=>{await L('wl-signals').evaluate(e=>e.scrollIntoView({behavior:'instant',block:'start'}));await p.waitForFunction(()=>document.querySelectorAll('wl-signals .f-row').length>=20);await wait(250)};
 const ids=()=>E(()=>[...document.querySelectorAll('.f-row')].map(x=>x.dataset.row));
 const all=s=>p.locator(s);
 const connected=[],rows=[],leads=[],packs=[];
 const mm=phone?'#over ':'';
 await load();
 await test(95,async()=>{
  for(const id of await E(()=>P13.people.map(x=>x.id))){
   if(id!=='new')await who(id);
   await wait(230);
   const rec=await E(()=>{
    const g=s=>document.querySelector(s),n=g('.tag15'),box=n?.getBoundingClientRect();
    return {id:W.S.who,title:n?.innerText,above:box?.bottom<innerHeight*.5&&box?.y>=0&&box.width>25&&!!n?.contains(document.elementFromPoint(box.x+5,box.y+8)),cap:g('.w-head').getBoundingClientRect().height/innerHeight,
    order:[...document.querySelectorAll('.w-rows>.w-row')].slice(0,3).map(x=>x.dataset.k),
    lead:P13.lead(W.ptoks.filter(x=>x.sale))[0]?.sym,pack:SH.homePacks()[0]?.l.map(x=>x.id).join('/')};
   });
   rows.push(rec.order);leads.push(rec.lead);packs.push(rec.pack);
   if(id!=='new')connected.push(rec);
   if(id==='buyer')await shot('101-identity')
  }
  assert.equal(connected.length,15);
  assert.equal(connected.find(r=>r.id==='holder').title,'18 assets');
  for(const r of connected)assert(r.title&&r.above&&r.cap<=.2,JSON.stringify(r))
 });
 await test(96,async()=>{
  assert.equal(rows.length,16);
  for(const x of rows)assert.deepEqual(x,['home:popular','home:ptoks','home:trios']);
  const pinned=await E(()=>{const s=W.S;s.layout.home={order:['bubbles','keep','trios','ptoks'],hide:['popular','ptoks'],cfg:{}};W.draw(true);return W.layout('home').show.slice(0,3)});
  assert.deepEqual(pinned,['popular','ptoks','trios'])
 });
 await test(97,async()=>{assert(leads.every(Boolean)&&packs.every(Boolean));assert(new Set(leads).size>1&&new Set(packs).size>1)});
 await test(98,async()=>{const r=JSON.parse(read('ai-formula/sim-100k-results.json')), {A,B}=r.runs.find(x=>x.sensitivity===1);assert.equal(r.N,100000);assert.deepEqual(A,[19418,2527,607,17032]);console.log('Pass15 static gate, delta buyers',B[1]-A[1],B[1]>2530);assert(B[0]>A[0]&&B[1]>r.ablation.B[1]&&B[2]/B[3]>A[2]/A[3])});
 await load();await open('coin/ethereum');await L('.ip-stack').waitFor();
 await test(99,async()=>{
  const r=await E(()=>{
   const fail=[],d=document.createElement('div');let known=0,missing=0;
   for(const c of W.coins){
    d.innerHTML=Intel.panels(c.id);
    const v=d.querySelector('[data-top10]'),x=({ethena:58.45,'ondo-finance':68.9})[c.id]??c.top10;
    const obs=HolderMaps.records[c.id];
    if(obs?.wrapped){if(Number.isFinite(x))known++;else missing++;
     if(v||!d.querySelector('.a-read')?.textContent.includes(obs.measured)||/concentrated/i.test(d.querySelector('[data-ip=people]').textContent))fail.push(c.id);continue}
    if(!Number.isFinite(x)){missing++;if(v)fail.push(c.id);continue}
    known++;
    if(!v||+v.dataset.top10!==x||!v.textContent.includes(x.toFixed(2)+'%')||!v.textContent.includes(x<30?'Spread out':x<50?'Somewhat concentrated':'Concentrated'))fail.push([c.id,x,v?.dataset.top10])
   }
   return {known,missing,fail}
  });
  console.log('CATALOG',size,r);assert.equal(r.known+r.missing,732);assert(r.known>=549);assert.deepEqual(r.fail,[])
 });
 await test(100,async()=>{
  await open('coin/bitcoin');
  if(phone)await click('[data-ip=people] button');
  await focus('.a-read');assert.match(await L('#panel-people').innerText(),/WBTC holders.*Ethereum/);assert.doesNotMatch(await L('#panel-people').innerText(),/Concentrated/i);await shot('102-pulse')
 });
 const multi=await E(()=>Intel.packet.wallets.find(w=>w.walletId==='multi-token-rotator').route.slice(2));
 await test(101,async()=>{
  let count=0;
  for(const r of await E(()=>Intel.packet.wallets.map(w=>w.route.slice(2)))){
   await open(r);
   const x=await E(async()=>{const imgs=[...document.querySelectorAll('.ip-wallet img')];for(const i of imgs){i.loading='eager';await i.decode()}return imgs.map(i=>[i.getAttribute('width'),i.naturalWidth,i.src])});
   assert(x.every(([w,n,s])=>w!=='34'&&n>0&&!/\/34\//.test(s)),r);
   count+=x.length
  }
  assert(count>0);console.log('DECODED',size,count)
 });
 await open(multi);
 await test(102,async()=>{await focus('.ip-pack');await shot('103-room');assert.match(await L('.ip-wallet').innerText(),/LIT .*ENA .*SHIB/);assert.match(await L('.ip-pack').innerText(),/Shop 3 of their coins[\s\S]*Cart total \$[0-9,.]+/)});
 await test(103,async()=>{
  await E(()=>{const id=Intel.resolve(Intel.walletData(W.S.route).positions[2]).id;W.S.land={...W.S.land,[id]:'ethereum'};W.S.cart=[{id,usd:W.roomOn(W.byId[id],'ethereum')}]});
  await click('.ip-pack button');assert.equal(await E(()=>W.S.cart.length),1);
  assert.doesNotMatch(await L('.ip-pack').innerText(),/LIT /);
  await E(()=>W.S.cart=[])
 });
 await open('perps');
 await test(104,async()=>{await click('.hub15 a[href*=leaders]');await L('.rank15').waitFor();assert.equal(await all('.prizes15 b').count(),0);assert.match(await L('.rank15').innerText(),/Ranked by filled dollar volume/);assert.doesNotMatch(await L('.rank15').innerText(),/prize|award|LOL/i);await shot('104-board')});
 await test(105,async()=>{for(let i=0;i<3;i++){const link='.rank15 li:nth-child('+(i+1)+') a';await click(link);await L('.ip-profile-head').waitFor();assert.match(await L('.ip-profile-head').innerText(),/Demo data/);await open('perps?tab=leaders')}});
 await test(106,async()=>{
  for(const [ix,kind] of [[1,'crypto'],[2,'stock']]){
   if(ix===2)await click('.pressure15 nav a:last-child');
   await focus('.pressure15 h2');const r=await E(()=>{
    const a=document.querySelector('.bar15'),id=decodeURIComponent(a.hash.slice(8)),m=WD.perps.list.find(x=>x.m===id);
    return [WD.perps.secs[m.s],parseFloat(a.querySelector('u').style.width),100*m.w[0]/(m.w[0]+m.w[1])]
   });
   assert.equal(r[0]==='stock',kind==='stock');assert(Math.abs(r[1]-r[2])<.001);await shot('105-'+kind)
  }
 });
 await test(107,async()=>{await click('.pressure15 .bar15');assert.equal(await all('.fire15 button').count(),0);assert.match(await L('#main').innerText(),/view only|look only|watch only|look at|cannot trade|no trading/i)});
 await open('perps/BTC');await L('.w-pch').waitFor();
 if(phone)await click('.w-pth .is-long');else await click('.w-tk__s .is-long');
 const ctl=s=>mm+s;
 await test(108,async()=>{
  const slider=L(ctl('.quick15 input')),old=await L(ctl('.risk15')).innerText(),quote=await L(ctl('.estimate15')).innerText();
  await slider.press('ArrowRight');await wait(250);
  assert.equal(+await slider.inputValue(),6);assert.notEqual(await L(ctl('.risk15')).innerText(),old);assert.notEqual(await L(ctl('.estimate15')).innerText(),quote)
 });
 await test(109,async()=>{
  await click(ctl('[data-act="px.percent"][data-a="5"]'));assert.equal(await E(()=>PP.acc().stake),500);
  await click(ctl('[data-act="px.win"][data-a="25"]'));await click(ctl('[data-act="px.stop"][data-a="10"]'));
  assert.match(await L(ctl('.estimate15')).innerText(),/LOL/);await focus(ctl('.estimate15'));await shot('106-ticket')
 });
 const fast=async n=>click(ctl('[data-act="px.fast"][data-a="'+n+'"]'));
 await test(110,async()=>{
  await fast(1);const x=await E(()=>PP.acc().pos[0]);assert(x.side===1&&x.win>x.entry&&x.stop<x.entry);
  await click(phone?'.w-pth .is-close':'[data-act="px.close"]:visible');assert.equal(await E(()=>PP.acc().pos.length),0);
  if(phone)await click('.w-pth .is-short');await fast(-1);assert.equal(await E(()=>PP.acc().pos[0]?.side),-1)
 });
 await test(111,async()=>{await open('perps?tab=leaders');assert.match(await L('[data-mine15]').innerText(),/3 fills/);await click('[data-mine15]');assert.match(await L('.ip-profile-head').innerText(),/3 fills/)});
 await test(112,async()=>{await open('perps/BTC');if(phone)await click('.w-pth .is-long');await E(()=>{W.run('pp.cut');W.draw(true)});assert.equal(await all('.fire15').count(),0);await E(()=>{W.run('pp.cut');W.draw(true)})});
 await open('lol');
 const amount=k=>L('[data-amount15="'+k+'"]'),total=()=>L('[data-total15]').innerText();
 await test(113,async()=>{const t=await L('#main').innerText();assert.match(t,/Fair launch/);assert.match(t,/6 DECIMALS/i);assert.match(t,/10%/);assert.match(t,/40¢/);assert.match(t,/20¢/)});
 await test(114,async()=>{assert.equal(await total(),'125 LOL');await amount('other').fill('0');await amount('theirMeme').fill('0');assert.equal(await total(),'50 LOL');await focus('.earned15');await shot('107-volume')});
 await test(115,async()=>{await amount('era').selectOption('2');assert.equal(await total(),'25 LOL');await amount('era').selectOption('1');await amount('meme').fill('100000001');assert.match(await L('.earned15').innerText(),/ERA 1 → 2/);assert.equal(await total(),'100,000,013 LOL')});
 await test(116,async()=>{await amount('meme').fill('-1');assert.equal(await all('[data-total15]').count(),0);await click('[data-reset15]');assert.equal(await total(),'125 LOL')});
 await test(117,async()=>{await E(()=>{W.S.restricted=true;W.draw(true)});await open('');assert.equal(await all('.w-row--ptoks,.pw-idea,.sim14').count(),0)});
 await test(118,async()=>{assert.deepEqual(errs,[])});
 await p.close()
 }
 for(const size of ['phone','desktop']){b=await launch();try{await device(size)}finally{await b.close()}}
 names.forEach((name,i)=>check('A'+(95+i),'both',name,bad[i]))
};
