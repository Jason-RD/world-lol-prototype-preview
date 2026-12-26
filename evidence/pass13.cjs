// Pass 13. Inspect painted rows against a separately read wallet fixture, including aliases.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
module.exports=async({BASE,ROOT,SIZES,theme,launch,check})=>{
 const fixture=f=>JSON.parse(fs.readFileSync(path.join(ROOT,'inputs',f),'utf8'));
 const {personas,groups}=fixture('personalization/demo-wallet-personas.json');
 const {tokens,wallets}=JSON.parse(fs.readFileSync(path.join(ROOT,'source/gen/intel16.json')));
 const names=[
  'Cold chart-first start, deferred intel and 170,000 byte ceiling',
  'Six groups, 16 tappable profiles and demo explanation',
  'All 16 wallets read correctly, instant switch and stable navigation',
  'Market, Popular and history order, shelf titles and subtitle',
  'Persona time windows and table or tile defaults',
  'Canonical ownership excluded from personalized picks and all Home packs',
  'Scaled quick-add amounts and whale slicing',
  'Three eligible, distinct 50/25/25 bundles with a $102 ceiling',
  'Deterministic Perp Token leads and VOL threshold',
  'On-device engine timing, repeatability, no API calls',
  'No reprofile or reorder on Add',
  'Restricted-region suppression for connected wallets',
  'Trouble checkout hints, payment source and signature map',
  'Perp Token 24H label and all six original series',
  'Evidence-based panels on six spot details and iVOL, narrow phone collapse',
  'ENA and ONDO 7D/30D pulse, excluded addresses and partial coverage',
  'Source-linked stories and dated events',
  '29 eligible X permalinks, four issuer links excluded, attribution, summary and thin coverage',
  'Missing read and score states, no invented histories',
  'All 40 holder links resolve, including list-only wallets',
  'Exact token page scroll and expansion restore after visiting a wallet',
  'Wallet address search, mixed-case Ethereum and unknown address handling',
  'Six on-chain profiles, three demos, position filters and copy gating',
  'Other tokens quick-add leaves default intact',
  'Home-qualified 50/25/25 wallet basket, checkout and settled receipt',
  'Offline runtime, error and layout guards'
 ];
 const failures=names.map(()=>[]);let browser;
 const canon=s=>({WBTC:'BTC',CBBTC:'BTC',WETH:'ETH',STETH:'ETH',WSTETH:'ETH',MSOL:'SOL',JITOSOL:'SOL'}[s.toUpperCase()]||s.toUpperCase());
 const leads=[null,'BEAR','BEAR','iBEAR',null,'VOL','BEAR',null,'BEAR','BEAR',null,'iBEAR',null,'VOL',null,null];
 const defaults=['24h','24h','24h','24h','24h','30d','7d','1h','24h','24h','24h','24h','7d','30d','24h','1h'];
 const starts=['ptoks','keep','keep','keep','pw_easy_to_pay','ptoks','pw_defi_leaders','pw_solana_hot','pw_top_volume','pw_base_hot','pw_bnb_hot','ptoks','pw_rwa_leaders','ptoks','pw_ai_coins','pw_spikes_1h'];
 const device=async size=>{
 const phone=size==='phone',vp=SIZES[size],ctx=await browser.newContext({viewport:vp,isMobile:phone,hasTouch:phone,offline:true,colorScheme:theme,reducedMotion:'reduce'});
 const p=await ctx.newPage(),E=(fn,x)=>p.evaluate(fn,x),L=s=>p.locator(s).first(),wait=n=>p.waitForTimeout(n);
 p.setDefaultTimeout(4000);const errors=[],api=[];p.on('pageerror',e=>errors.push(e.message));
 p.on('request',r=>{if(/^(fetch|xhr|websocket)$/.test(r.resourceType())||/^https?:/.test(r.url())&&!r.url().startsWith(BASE+'/'))api.push(r.url())});
 const shot=async name=>{if(!process.env.CAPTURE)return;const f=path.join(ROOT,'screenshots',vp.width+'x'+vp.height+'-'+theme);fs.mkdirSync(f,{recursive:true});await p.screenshot({path:path.join(f,name+'.png')})};
 const tap=async s=>{const a=L(s);if(phone)await a.tap();else await a.click();await wait(145)};
 const go=async r=>{await p.mouse.move(0,0);await E(r=>{location.hash='#/'+r},r);await wait(290)};
 const ran=new Set();const test=async(i,fn)=>{ran.add(i);try{await fn();console.log('Verified',size,i)}catch(e){console.log('FAILURE',size,i,e.stack.slice(0,480));failures[i-48].push(size+' '+e.message.slice(0,310))}};
 const who=async id=>{if(!await L('.pw-group').isVisible())await tap('.wallet-choice');await tap('.pw-group [data-act=who][data-a="'+id+'"]');await p.waitForFunction(i=>W.S.who===i&&!W.S.over&&P13.plan.personaId===i,id)};
 const width=()=>E(()=>document.documentElement.scrollWidth-innerWidth);
 const focus=async s=>{await L(s).evaluate(n=>n.scrollIntoView({block:'center',behavior:'instant'}));await wait(230)};
 const multi=wallets.find(x=>x.address.startsWith('0xb829')),sel='.ip-row[href*="b829e6"]';
 const expand=async k=>{const s='[data-ip="'+k+'"] h2 button';if(await L(s).getAttribute('aria-expanded')==='false')await tap(s)};
 const open=async()=>{await p.goto(BASE+'/pages/home/'+size+'.html');await p.waitForFunction(()=>window.SH&&window.P13);await wait(300)};
 await open();
 const initial=await E(()=>performance.timeOrigin);
 await test(48,async()=>{
  assert(await E(()=>!window.Intel&&![...document.scripts].some(s=>s.src.includes('/intel.js'))&&!document.querySelector('.ip-stack,.ip-panel,.ip-wallet')));
  const bytes=JSON.parse(require('node:child_process').execFileSync(process.execPath,[path.join(ROOT,'evidence/initial-bytes.cjs')]));
  for(const entry of bytes){assert(entry.totals.gzip6<170000);assert(!entry.rows.some(x=>/intel|personal\.js/.test(x.file)))}
 });
 await test(49,async()=>{
  await tap('.wallet-choice');await L('.pw-item').waitFor();
  assert.deepEqual(await p.locator('.pw-group h3').allTextContents(),groups);
  assert.equal(await p.locator('.pw-group [data-act=who]').count(),16);
  await tap('.pw-why summary');assert.match(await L('.pw-why').innerText(),/Quick add/);await shot('70-wallet-menu');await tap('.pw-why summary');
 });
 const summaries=[];
 await test(50,async()=>{
  for(const persona of personas){
   await who(persona.id);await p.waitForFunction(()=>document.querySelectorAll('.w-row--popular [data-coin]').length>0);
   const r=await E(()=>{
    const n=P13.plan,s=W.S,c=id=>W.byId[id],row=document.querySelector('.w-row--popular');
    const packs=SH.homePacks().map(p=>({name:p.name,syms:p.l.map(x=>c(x.id).sym),usd:p.l.map(x=>x.usd),cost:SH.simulate(p.l).total,valid:p.l.every(x=>{let a=c(x.id);return a.sale&&!a.pegged&&!a.stock&&!a.pt&&!a.counsel})}));
    const ms=Array.from({length:9},()=>P13.compute().buildMs).sort((a,b)=>a-b);
    const repeat=P13.compute();
    return {id:s.who,version:P13.version,origin:performance.timeOrigin,seen:!!s.wallet,profile:n.profile,ms,first:n.buildMs,stable:JSON.stringify([n.shelfOrder,n.recommendedTokens])===JSON.stringify([repeat.shelfOrder,repeat.recommendedTokens]),
     rows:[...document.querySelectorAll('.w-rows>.w-row')].map(x=>x.dataset.k.split(':')[1]),headline:row.querySelector('h2').innerText,sub:row.querySelector('.w-row__why')?.innerText,
     picks:[...row.querySelectorAll('[data-coin]')].map(x=>c(x.dataset.coin).sym),recs:n.recommendedTokens.map(x=>x.symbol),
     tf:n.defaultTimeframe,view:s.display,time:s.times.home,th:document.querySelector('.m-table th:nth-child(3)')?.innerText,
     presets:P13.amounts(),add:s.amt,slices:n.quickAddPresets.sliceBadge?.onAmounts,lead:n.perpTokenUpsell,cta:document.querySelector('.pw-idea button')?.dataset.a,limit:W.maxOf(W.byId['pt-vol']),actual:document.querySelector('.pw-idea a')?.hash,packs,over:document.documentElement.scrollWidth-innerWidth};
   });summaries.push(r);
   console.log('PERSONA',size,r.id,r.tf,r.view,r.rows.slice(0,4).join(','),r.picks.slice(0,3).join(','),r.lead.token,'initial/median ms',r.first,r.ms[4]);
   if(['btc_hodler','sol_meme_sniper','cycle_whale'].includes(r.id)){await E(()=>scrollTo(0,0));await shot('71-'+r.id)}
  }
  for(const [i,x] of summaries.entries()){const p=personas[i];assert.equal(x.id,p.id);assert.equal(x.seen,p.connected);assert.equal(x.origin,initial);for(const [k,v] of Object.entries(p.expect))assert.equal(x.profile[k],v,p.id+' '+k)}
 });
 const all=fn=>()=>{assert.equal(summaries.length,16);summaries.forEach((r,i)=>{try{fn(r,i)}catch(e){e.message=r.id+' '+e.message;throw e}})};
 await test(51,all((r,i)=>{assert.deepEqual(r.rows.slice(0,3),['popular','ptoks','trios']);assert.match(r.headline,i?/not in your wallet yet/:/Most swapped/i);assert(r.sub);assert(r.over<=1)}));
 await test(52,all((r,i)=>{assert.equal(r.tf,defaults[i]);assert.equal(r.view,+[7,9,11,15].includes(i));assert.equal(r.time,{'1h':1,'24h':0,'7d':1,'30d':2}[r.tf]);if(r.view)assert.match(r.th,new RegExp(r.tf,'i'))}));
 await test(53,all((r,i)=>{const held=new Set(personas[i].holdings.map(h=>canon(h.symbol)));assert.equal(r.picks.length,12);assert.equal(r.recs.length,10);for(let s of [...r.recs,...r.picks,...r.packs.flatMap(x=>x.syms)])assert(!held.has(canon(s)),r.id+' owns '+s)}));
 await test(54,all((r,i)=>{if(i){const a=[8,13].includes(i)?[500,2500,10000]:i===5?[100,500,1000]:[4,7,10,15].includes(i)?[10,25,50]:[25,100,250];assert.deepEqual(r.presets,a);assert(a.includes(r.add));if(a[2]>=1000)assert(r.slices.includes(a[2]))}}));
 await test(55,all((r,i)=>{assert.equal(new Set(r.packs.map(x=>x.syms.slice().sort().join())).size,i?3:4);for(let b of r.packs){assert(b.valid&&b.cost<=10200);assert.deepEqual(b.usd,[50,25,25])}}));
 await test(56,all((r,i)=>{assert.equal(r.lead.token,leads[i]);if(!leads[i])assert.equal(r.actual,undefined);if(leads[i]){assert.equal(r.actual,'#/perp-tokens/'+leads[i]);assert(r.lead.ensembleSizeUsd>0);if(r.lead.token==='VOL')assert(r.lead.btcHeldUsd>=120&&r.lead.caveat.includes('drift')&&Number(r.cta.split(':')[1])===Math.min(r.limit,r.lead.suggestedUsd))}}));
 await test(57,all(r=>{assert(r.ms[4]<5&&r.stable);assert.deepEqual(api,[])}));
 await test(58,async()=>{
   await who('holder');const before=await E(()=>[P13.version,...document.querySelectorAll('.w-row--popular [data-coin]')].map(x=>x.dataset?.coin||x));
   await tap('.w-row--popular .p-plus');
   assert.deepEqual(await E(()=>[P13.version,...document.querySelectorAll('.w-row--popular [data-coin]')].map(x=>x.dataset?.coin||x)),before);
   assert(await E(id=>W.S.cart.some(l=>l.id===id),before[1]));await E(()=>{W.S.cart=[];W.draw(true)});
 });
 await test(59,async()=>{
   await who('btc_hodler');await tap('.wallet-choice');await tap('[data-act=region][data-a="1"]');
   for(let id of ['btc_hodler','hyperevm_perps']){await who(id);assert.equal(await p.locator('.w-row--ptoks,.pw-idea').count(),0);assert.doesNotMatch(await L('.w-row--popular').innerText(),/Perp Tokens?|iVOL|\bVOL\b/)}
   await tap('.wallet-choice');await tap('[data-act=region][data-a="0"]');
 });
 await test(60,async()=>{
   await who('trouble');await go('checkout');await L('.pw-hint').waitFor();assert.match(await L('.pw-hint').innerText(),/Not enough SOL for network fees/);
   assert(await E(()=>W.S.pay&&WP.order().sigs.length>0&&WP.order().by.every(b=>document.querySelector('.pw-hint').innerText.includes(WP.payOf(b.key).sym+' on '+W.CHAIN[WP.payOf(b.key).chain]))));await shot('72-low-gas');await go('');
 });
 await test(61,async()=>{
   await go('');await who('new');await go('perps/tokens');await L('.nav-period').waitFor();
   assert.equal((await L('.nav-period button').innerText()).trim(),'24H');assert.equal(await E(()=>W.ptoks.filter(c=>c.sale&&c.vaultSize>0).length),6);
   assert(await E(()=>!globalThis.Intel))
 });
 const routes={SOL:'coin/solana',BTC:'coin/bitcoin',WIF:'coin/dogwifcoin',PUMP:'coin/pump-fun',ENA:'coin/ethena',ONDO:'coin/ondo-finance',iVOL:'perps/tokens/iVOL'};
 const obs={};
 await test(62,async()=>{
  for(const t of tokens){
   await go(routes[t.symbol]);await L('.ip-stack').waitFor();const rec=obs[t.symbol]=await E(()=>{
    const all=s=>[...document.querySelectorAll(s)];
    return {expanded:all('[data-ip] h2 button').map(x=>x.ariaExpanded),title:all('[data-ip] h2 b').map(x=>x.textContent),
     links:all('.ip-events .ip-ext').map(x=>x.href),dates:all('.ip-events time').map(x=>x.textContent),
     holders:all('[data-hold]').map(n=>({link:n.querySelector('.ip-row').hash,status:n.querySelector('[data-status]').dataset.status})),
     posts:all('.ip-post').map(x=>({url:x.querySelector('a').href,text:x.textContent})),points:all('.ip-draft li').length,
     body:document.querySelector('.ip-stack').textContent,over:document.documentElement.scrollWidth-innerWidth};
   });
   const titles=t.symbol==='iVOL'?['Story & key dates']:['Top-Holder Pulse','Story & key dates','What X said, Dec 25'];
   assert.deepEqual(rec.expanded,Array(titles.length).fill(String(!phone)));assert(rec.over<=1);assert.deepEqual(rec.title,titles);
   if(t.symbol==='WIF'){await expand('book');await focus('[data-ip=book] h2');await shot('73-story');await expand('x');await focus('.ip-draft');await shot('74-voices')}
  }
  assert.equal(await E(()=>[...document.scripts].filter(s=>s.src.endsWith('/intel.js')).length),1)
 });
 await test(63,async()=>{
  for(const [sym,counts] of [['ENA',[0,5,0,9,6]],['ONDO',[2,1,1,12,4]]]){
   const t=tokens.find(x=>x.symbol===sym),a=obs[sym];
   assert.deepEqual(['Adding','Holding','Trimming','Not checked','Excluded'].map(s=>a.holders.filter(h=>h.status===s).length),counts);
   for(const [i,h] of t.holders.topHolders.entries())if(h.isContract||h.walletClass!=='unlabeled_wallet')assert.equal(a.holders[i].status,'Excluded');
   assert(a.body.includes('Partial check')&&a.body.includes(t.holders.top10SharePct.toFixed(2)+'%'));if(sym==='ONDO')assert.match(a.body,/Ondo Finance contract/);
   await go(routes[sym]);await expand('people');await tap('[data-act="intel.period"][data-a$=":30"]');assert.match(await L('#panel-people').innerText(),/30 days/);
   await tap('[data-act="intel.period"][data-a$=":7"]');await focus('.ip-scope');await shot('75-'+sym);
  }
 });
 await test(64,()=>{for(const t of tokens){
   const a=obs[t.symbol];assert(a.body.includes(t.story.whatItDoes)&&a.body.includes(t.story.whereItCameFrom));
   assert.equal(a.dates.length,t.story.dramaAndCatalysts.length);assert.equal(a.links.length,a.dates.length);assert(a.links.every(h=>h.startsWith('https://')))
 }});
 await test(65,()=>{
  assert.equal(Object.values(obs).flatMap(r=>r.posts).length,29);
  for(const t of tokens){
   const a=obs[t.symbol];assert.equal(a.points,t.symbol==='iVOL'?0:3);
   for(const x of t.xFeed){
    const post=a.posts.find(o=>o.url===x.url);assert(post,x.url);assert.match(post.url,/^https:\/\/x\.com\/[^/]+\/status\/\d+/);
    for(const word of [x.authorDisplayName,x.authorHandle,x.createdAtMt,'likes','reposts','followers'])assert(post.text.includes(word),word)
   }
   if(t.symbol==='WIF')assert(a.body.includes('Few posts from major accounts'))
  }
 });
 await test(66,async()=>{
   for(const t of tokens){const a=obs[t.symbol];assert(!a.body.includes('Holder map not checked yet'));if(t.holders?.topHolders?.length)assert(a.body.includes('Recorded transfers'));if(!t.holders?.topHolders?.length)assert(!a.holders.length)}
   await go('coin/ethereum');await L('.ip-stack').waitFor();assert.equal(await p.locator('.ip-stack .ip-missing').count(),0);assert.equal(await p.locator('.ip-post,.ip-row').count(),0);await expand('people');
   const ranks=fixture('18/snapshot.json').tokens.find(x=>x.id==='ethereum').rows.length;
   assert.equal(ranks,30);await tap('.map18[data-atlas=ethereum] .graph18 summary');
   await L('.map18[data-atlas=ethereum] .plot18 g[data-rank]').waitFor();
   assert.equal(await p.locator('.map18[data-atlas=ethereum] .plot18 g[data-rank]').count(),ranks);
   assert.equal(await p.locator('.map18[data-atlas=ethereum] .a-edge[href^="#"]').count(),ranks);
   // A30 expects an actionable pack on both majors. For a buyer who already
   // holds the anchor, all three replacement legs must also pass alias checks.
   await E(()=>W.run('who','buyer'));
   const held=new Set(personas.find(x=>x.id==='buyer').holdings.map(h=>canon(h.symbol)));
   for(let id of ['ethereum','solana']){
    await go('coin/'+id);await L('.s-combo [data-act=trio]').waitFor();
    const syms=await L('.s-combo [data-act=trio]').evaluate(el=>JSON.parse(el.dataset.a).map(x=>W.byId[x.id].sym));
    assert.equal(syms.length,3);for(let s of syms)assert(!held.has(canon(s)));
   }

 });
 await test(67,async()=>{
  let n=0;
  for(const sym of ['ENA','ONDO']){
   const seq=tokens.find(t=>t.symbol===sym).holders.topHolders;assert.deepEqual(obs[sym].holders.map(h=>h.link),seq.map(h=>h.walletPage+'?from='+sym));
   await go(routes[sym]);await expand('people');
   for(const [i,h] of seq.entries()){
    if(i>=5&&!await L('.more16').evaluate(n=>n.open))await tap('.more16 summary');
    const row=p.locator('.ip-row').nth(i);await row.evaluate(x=>x.scrollIntoView({block:'center',behavior:'instant'}));
    if(phone)await row.tap();else await row.click();
    await L('.ip-wallet').waitFor();assert.equal(await E(()=>location.hash),h.walletPage+'?from='+sym);assert.match(await L('.ip-profile-head').innerText(),/Real on-chain data/);
    assert(await width()<=1);n++;
    await L('.ip-back').click();await L('.ip-row').waitFor();
   }
  }assert.equal(n,40);
 });
 await test(68,async()=>{
   await go(routes.ONDO);await expand('people');if(!await L('.more16').evaluate(n=>n.open))await tap('.more16 summary');await focus(sel);
   const pos=await E(()=>scrollY);assert(pos>0);await tap(sel);assert.equal(await E(()=>location.hash),multi.route+'?from=ONDO');
   await shot('76-wallet');await tap('.ip-back');await wait(390);
   assert(await L(sel).isVisible());let restored=await E(()=>scrollY);console.log('RESTORE',size,pos,restored);assert.equal(restored,pos)
 });
 await test(69,async()=>{
   await go('');await L('#find').fill(multi.address.toUpperCase().replace('0X','0x'));await wait(265);await p.keyboard.press('Enter');
   await L('.ip-wallet').waitFor();assert.equal(await E(()=>location.hash),multi.route);
   await go('wallet/ethereum/0x'+'1234'.repeat(10));assert.match(await L('.ip-profile-head').innerText(),/Not checked/);assert.equal(await p.locator('.ip-pack').count(),0)
 });
 await test(70,async()=>{
  await go('');await who('new');
  for(const w of wallets){
    await go(w.route.slice(2));assert.equal(await E(()=>location.hash),w.route);const demo=w.source==='demo_simulation';
    assert((await L('.ip-profile-head').innerText()).includes(demo?'Demo data':'Real on-chain data'));
    assert(await p.locator('.ip-pair>.ip-panel').count()<=2);assert.doesNotMatch(await L('.ip-wallet').innerText(),/Net amount · Not checked|Transfer history · Not checked/);
    const n=w.portfolio.filter(x=>(demo||x.usd>=1000)&&!w.hiddenSpamOrDustTokens?.includes(x.token)).length;
    assert(await p.locator('.ip-asset').count()>=n);
    const present=await p.locator('.ip-pack button').count();
    assert.equal(present,Number(w.walletId==='multi-token-rotator'),w.walletId);
    assert(await width()<=1);if(w.address===multi.address){assert.match(await L('.ip-wallet').innerText(),/Received this week/);assert(await p.locator('.ip-events a[href^="https://etherscan.io/tx/"]').count()>0)}
  }
 });
 await test(71,async()=>{
  await go('');await who('buyer');await go(multi.route.slice(2));const amt=await E(()=>W.S.amt);
  await tap('.ip-related [data-act=add]');assert.deepEqual(await E(()=>[W.S.cart[0]?.usd,W.S.amt]),[amt,amt]);
  await E(()=>{W.S.cart=[];W.S.fresh=null;W.draw(true)});await focus('.ip-pack');await shot('77-copy');
 });
 await test(72,async()=>{
  await tap('[data-act="intel.copy3"]');
  assert.deepEqual(await E(()=>W.S.cart.map(c=>[W.byId[c.id].sym,c.usd])),[['LIT',50],['ENA',25],['SHIB',25]]);
  await go('checkout');await L('.tx-map').waitFor();
  const q=await E(()=>{let x=WP.order();return{count:x.sigs.length,total:x.total,lol:x.lol,can:WP.canPay(W.S.pay,x),coins:x.coins}});
  console.log('COPY ORDER',size,JSON.stringify(q));assert(q.can&&q.count>=1&&q.coins===10000);
  await tap((phone?'.w-cobar ':'.w-slip ')+'[data-act="co.sign"]');await tap('[data-act="sig.next"]');
  for(let i=0;i<q.count;i++){await p.waitForFunction(i=>W.S.over?.step==='ask'&&W.S.over.i===i,i);await tap('[data-act="sig.yes"]')}
  await p.waitForFunction(()=>W.S.route.name==='order');await E(()=>{for(let x of W.S.orders[0].legs)x.t0-=120000;WP.step();W.draw(true)});
  assert.deepEqual(await E(()=>{let o=W.S.orders[0];return [o.state,o.sigs,o.total,o.lol,o.legs.length]}),['done',q.count,q.total,q.lol,3]);await shot('78-receipt')
 });
 await test(73,async()=>{assert.deepEqual(errors,[]);assert.deepEqual(api,[]);assert(await width()<=1)});
 assert.equal(ran.size,names.length);
 await ctx.close()
 }
 for(const size of ['phone','desktop']){browser=await launch();try{await device(size)}finally{await browser.close()}}
 names.forEach((name,i)=>check('A'+(48+i),'both',name,failures[i]));
};
