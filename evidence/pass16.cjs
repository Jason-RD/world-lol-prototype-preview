// Pass 16 shopper controls and data invariants. Every check runs on both paired surfaces.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
module.exports=async({BASE,ROOT,SIZES,theme,launch,check})=>{
 const read=file=>fs.readFileSync(path.join(ROOT,file),'utf8'),snap=JSON.parse(read('source/gen/ptok-nav.json'));
 let b;const names=['All 16 switches reset the actual rail','Aligned first three and Why action','Evidence-gated Perp Token ideas and caps','No sparse themed shelves or under-floor spikes','Phone table scroll and amount label','Guest Buy Box amounts','Six Perp Token pages free of issuer feeds, Buy visible','Clean watch summaries and dated events','All 433 sellable catalog entries, source-backed count or share','Five-holder fold and ONDO origin','Wallet top three and repeated tap','32 pixel assets clear ten add controls','Search hedge opens VOL','Weekly board methodology and links','Quick BTC open, flip, flat, fees and preview','Contrast surfaces in current theme','Clean offline run'];
 const bad=names.map(()=>[]);
 async function device(size){
 const vp=SIZES[size],phone=size==='phone',p=await b.newPage({viewport:vp,colorScheme:theme,isMobile:phone,hasTouch:phone,reducedMotion:'reduce',timezoneId:'America/Denver'});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(4500);
 const L=s=>p.locator(s).first(),E=(...x)=>p.evaluate(...x),wait=n=>p.waitForTimeout(n),click=async s=>{if(phone)await L(s).tap();else await L(s).click();await wait(180)};
 const open=async route=>{await E(r=>location.hash='#/'+r,route);await wait(510)};
 const focus=async s=>{await L(s).evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await wait(260)};
 const who=async id=>{await click('.wallet-choice');await click('[data-act=who][data-a="'+id+'"]');await p.waitForFunction(id=>W.S.who===id&&!W.S.over,id)};
 const shot=async id=>{if(process.env.CAPTURE){const dir=path.join(ROOT,'screenshots',vp.width+'x'+vp.height+'-'+theme);fs.mkdirSync(dir,{recursive:true});await p.screenshot({path:path.join(dir,id+'.png')})}};
 const test=async(i,fn)=>{try{await fn();assert(await E(()=>document.documentElement.scrollWidth<=innerWidth+1),'viewport overflow');console.log('Verified',size,i)}catch(e){bad[i-119].push(size+' '+e.message.slice(0,230));console.log('FAILURE',size,i,e.stack.slice(0,380))}};
 const load=async()=>{await p.goto(BASE+'/pages/home/'+size+'.html#/');await p.waitForFunction(()=>window.SH&&window.P13);await wait(450)};
 const more=async()=>{await L('wl-signals').evaluate(e=>e.scrollIntoView({behavior:'instant',block:'start'}));await p.waitForFunction(()=>document.querySelectorAll('wl-signals .f-row').length>=20);await wait(250)};
 const ids=()=>E(()=>[...document.querySelectorAll('.f-row')].map(x=>x.dataset.row));
 const all=s=>p.locator(s);
 await load();
 const observations=[];
 const contrast=async sel=>L(sel).evaluate(n=>{
  const lum=s=>{const a=s.match(/[\d.]+/g).slice(0,3).map(v=>+v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return a[0]*.2126+a[1]*.7152+a[2]*.0722};
  const t=getComputedStyle(n),c=[lum(t.color),lum(t.backgroundColor)].sort((a,b)=>b-a);return (c[0]+.05)/(c[1]+.05)
 });
 const contrasts=[];
 await test(119,async()=>{
  const profiles=await E(()=>P13.people.map(p=>p.id));profiles.push(profiles.shift());
  for(const id of profiles){
   await E(()=>{const n=document.querySelector('.w-row--popular .w-row__track');n.scrollTo({left:n.scrollWidth,behavior:'instant'})});await wait(90);
   const from=await E(()=>document.querySelector('.w-row--popular .w-row__track').scrollLeft);
   await who(id);await wait(330);
   const r=await E(()=>{
    const g=s=>document.querySelector(s),row=g('.w-row--popular'),track=row.querySelector('.w-row__track'),first=[...track.querySelectorAll('[data-coin]')].slice(0,3).map(n=>W.byId[n.dataset.coin].sym);
    const n=g('.picked16'),u=P13.plan.perpTokenUpsell;
    return {first,id:W.S.who,fromStart:track.scrollLeft,offset:track.firstElementChild.getBoundingClientRect().left-track.getBoundingClientRect().left-parseFloat(getComputedStyle(track).paddingLeft),copy:n?.textContent,above:n?.getBoundingClientRect().bottom<innerHeight,subtitle:row.querySelector('.w-row__why')?.innerText,pitch:g('.pw-idea')?.textContent,cta:g('.pw-idea button')?.dataset.a,reason:u.token,
    rows:[...document.querySelectorAll('.w-rows>.w-row')].map(n=>n.dataset.k),body:document.body.innerText.slice(0,3600)}
   });observations.push(r);console.log('RAIL',size,id,from,r.fromStart,r.offset,r.first.join(','));
   assert.equal(r.id,id);assert(from>1);assert(Math.abs(r.fromStart)<2&&Math.abs(r.offset)<2,id)
  }
 });
 await test(120,async()=>{
  assert.equal(observations.length,16);
  for(const r of observations.slice(0,-1)){assert(r.above);assert.equal(r.copy,'Picked for your wallet: '+r.first.join(', ')+'. Why?');assert(r.subtitle.includes(r.first.join(', ')));assert.doesNotMatch(r.body,/The 1-hour view is on|Pass 12|one tap|Put Idle USDC/i)}
  await who('holder');await shot('121-personal');await click('.picked16');assert.match(await L('#over').innerText(),/Why these picks/);await E(()=>W.run('close'))
 });
 await test(121,async()=>{
  const by=id=>observations.find(r=>r.id===id);
  assert.equal(by('btc_hodler').cta,'pt-vol:6235');assert.equal(by('cycle_whale').cta,'pt-vol:7640');
  for(const r of observations){assert.equal(!!r.pitch,!!r.reason,r.id);if(r.reason==='VOL')assert.match(r.pitch,/Hedge your BTC for a day or two/)}
  assert(!by('micro_degen').pitch&&!by('sol_meme_sniper').pitch)
 });
 await test(122,async()=>{
  await who('sol_meme_sniper');
  const spikes=await E(()=>P13.bucket({id:'qa16',filter:{chain:'solana',meme:true},sort:'pace_1h_desc'}).map(c=>[c.usd_h1,c.pace_h1]));
  assert(spikes.every(([vol,pace])=>vol>=10000&&pace>=1.5));
  if(spikes.length<3)assert(!observations.find(r=>r.id==='sol_meme_sniper').rows.includes('home:pw_spikes_1h'));
  assert(observations.every(r=>!r.rows.includes('home:pw_hyperevm_coins')));
  assert.match(await L('.w-row--popular .w-row__why').innerText(),/Solana · 12 of 12/)
 });
 await test(123,async()=>{
  if(phone){const a=await L('.m-table').evaluate(n=>[getComputedStyle(n).maxHeight,n.scrollHeight-n.clientHeight,[...n.querySelectorAll('button')].every(b=>getComputedStyle(b).borderTopWidth==='0px')]);assert.deepEqual(a,['none',0,true]);assert.match(await L('.p-option b').innerText(),/^Each tap adds \$/)}
 });
 await test(124,async()=>{await who('new');await open('coin/bitcoin');assert.deepEqual(await all('.w-buy__amt [data-act="coin.amt"]').allTextContents(),['$10','$25','$50'])});
 await test(125,async()=>{
  for(const s of ['VOL','iVOL','BULL','iBULL','BEAR','iBEAR']){
   await open('perps/tokens/'+s);await L('[data-act="pt.buy"]').waitFor();
   assert.equal(await all('.ip-draft,.ip-post,[data-ip=x]').count(),0);assert.doesNotMatch(await L('#main').textContent(),/Bull case|Bear case|Draft from|Live X|Pass 12/i);
   if(phone){const box=await L('[data-act="pt.buy"]').boundingBox();assert(box.y+box.height<=vp.height-55,JSON.stringify(box))}
   if(s==='iVOL')await shot('122-ivol')
  }
 });
 await test(126,async()=>{
  await open('coin/pump-fun');if(phone)await click('[data-ip=x] button');
  assert.match(await L('[data-ip=x]').textContent(),/What X said, Dec 25/);
  assert.equal(await L('.ip-post p').evaluate(n=>getComputedStyle(n).webkitLineClamp),'4');
  contrasts.push(await contrast('.ip-avatar'));
  const data=await E(()=>Intel.packet.tokens.map(t=>({sym:t.symbol,body:Intel.panels(t.catalogId),x:t.xNarrativeDraft,story:t.story})));
  for(const t of data){assert.doesNotMatch(JSON.stringify(t.x)||'',/[%$]|\bprofit/i);assert.match(t.body,/Key dates/);assert.doesNotMatch(t.body,/Insider|Draft from captured posts/);assert.doesNotMatch(JSON.stringify(t.story),/\$[\d.]+/)}
 });
 await test(127,async()=>{
  const proof=await E(()=>{const node=document.createElement('article');return W.coins.filter(c=>c.sale).map(c=>{
   node.innerHTML=Intel.panels(c.id);return [c.id,!!c.holders||Number.isFinite(c.top10)||!!HolderAtlas.assets[c.id]?.count,!!node.querySelector('.share15,.count16'),node.querySelectorAll('.ip-panel .ip-body:empty').length]
  })});
  assert.equal(proof.length,433);assert(proof.every(x=>x[1]===x[2]&&!x[3]));assert.equal(proof.filter(x=>x[2]).length,433);
  fs.writeFileSync(path.join(ROOT,'evidence/checks/pulse-'+theme+'-'+vp.width+'x'+vp.height+'.json'),JSON.stringify(proof))
 });
 await test(128,async()=>{
  await open('coin/ondo-finance');if(phone)await click('[data-ip=people] button');
  assert.equal(await all('.ip-row:visible').count(),5);contrasts.push(await contrast('.ip-scope [aria-pressed=true]'));
  await click('[data-hold="4"] .ip-row');assert.match(await L('.ip-profile-head').innerText(),/Binance[\s\S]*ONDO/);assert.match(await L('.ip-asset').innerText(),/ONDO/);
  assert.equal(await all('.ip-asset').count(),2);contrasts.push(await contrast('.ip-profile-head'));await shot('123-origin')
 });
 const multi=await E(()=>Intel.packet.wallets.find(w=>w.walletId==='multi-token-rotator').route.slice(2));
 await test(129,async()=>{
  await open(multi);if(phone){assert.equal(await all('.ip-asset:visible').count(),3);assert((await L('.ip-pack button').boundingBox()).y<vp.height-55);await click('.ip-breakdown details summary');assert.equal(await all('.ip-asset:visible').count(),12)}
  await click('.ip-pack button');const before=await E(()=>W.S.cart);
  assert.deepEqual(before.map(x=>x.id),['lighter','ethena','shiba-inu']);await click('.ip-pack button');assert.deepEqual(await E(()=>W.S.cart),before);assert.match(await L('.ip-pack').innerText(),/Already in your cart/)
 });
 await test(130,async()=>{
  const controls=all('.ip-related button');assert.equal(await controls.count(),10);
  for(const n of await controls.all()){
   await n.evaluate(b=>b.scrollIntoView({block:'center',behavior:'instant'}));await wait(80);
   assert(await n.evaluate(b=>{const a=b.getBoundingClientRect(),i=b.parentElement.querySelector('img');return i.naturalWidth>0&&i.closest('.w-coin').offsetWidth===32&&i.width===(i.classList.contains('w-coin__s')?128:32)&&b.contains(document.elementFromPoint(a.left+a.width/2,a.top+a.height/2))}))
  }
 });
 await test(131,async()=>{
  await open('');await L('#find').fill('hedge');await wait(260);
  assert.equal(await L('.w-find__row').getAttribute('data-coin'),'pt-vol');await click('.w-find__row a');await L('.w-ptbuy').waitFor();assert.match(p.url(),/tokens\/VOL/)
 });
 await test(132,async()=>{
  await open('perps?tab=leaders');await click('.weekly16 summary');assert.match(await L('.weekly16').innerText(),/completed trades/);assert.doesNotMatch(await L('.weekly16').innerText(),/prize|award|LOL|performance/i);
  assert.equal(await all('.weekly16>a').count(),3);await shot('124-weekly');await click('.weekly16>a');await L('.ip-wallet').waitFor()
 });
 await test(133,async()=>{
  await open('perps?tab=quick');await click('[data-act=lev16][data-a="20"]');
  for(const [cmd,kind] of [['UP','open'],['DOWN','flip'],['FLAT','close']]){
   await click('[data-act=trade16][data-a="'+cmd+'"]');await wait(930);const text=await L('.quick16 output').innerText();assert(text.includes(kind)&&text.includes('LOL preview'),text);
   if(kind==='open')await shot('125-quick')
  }
  await click('[data-act=reset16]');assert.match(await L('.quick16 h2').innerText(),/10,000/)
 });
 await test(134,async()=>{await open('');await who('buyer');await E(()=>{W.S.cart=[{id:'solana',usd:25}];W.draw(true)});await open('checkout');const sel=(phone?'.w-cobar ':'.w-slip ')+'[data-act="co.sign"]';
 if(!await all(sel).count()){await E(()=>{W.S.cart=[{id:'solana',usd:25}];W.draw(true)});await wait(400)}
 await L(sel).waitFor();contrasts.push(await contrast(sel));console.log('WCAG',size,contrasts);assert.equal(contrasts.length,4);assert(contrasts.every(x=>x>=4.5))});
 await test(135,async()=>assert.deepEqual(errs,[]));
 await p.close()
 }
 for(const size of ['phone','desktop']){b=await launch();try{await device(size)}finally{await b.close()}}
 names.forEach((name,i)=>check('A'+(119+i),'both',name,bad[i]))
};
