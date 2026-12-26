// Additional checks run on the same two browser surfaces as A1–A73.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
module.exports=async({BASE,ROOT,SIZES,theme,launch,check})=>{
 const read=file=>fs.readFileSync(path.join(ROOT,file),'utf8'),snap=JSON.parse(read('source/gen/ptok-nav.json'));
 let b;const names=['Three guest quick amounts','Manual hourly Popular changes','Two 1h wallet displays','BTC hedge headline','Isolated click-through-layout timing and shelf identity','Formula lazy activation','All aisles and all four window programs','Observed data changes order','Personalization changes discovery','Reorder and reload','Move handle and reset','Dynamic row quick add','Category chart sync','Pro hub links and six products','All six historical window calculations','Partial BTC size and signed basket exposure','Cash input error and recovery','20 Perp Token rows and historical controls','Detail pages show the matching simulator','Restricted mode suppresses leverage tools','No page errors or overflow'];
 const bad=names.map(()=>[]);
 async function device(size){
 const vp=SIZES[size],phone=size==='phone',p=await b.newPage({viewport:vp,colorScheme:theme,isMobile:phone,hasTouch:phone,reducedMotion:'reduce',timezoneId:'America/Denver'});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(4500);
 const L=s=>p.locator(s).first(),E=(...x)=>p.evaluate(...x),wait=n=>p.waitForTimeout(n),click=async s=>{if(phone)await L(s).tap();else await L(s).click();await wait(180)};
 const open=async route=>{await E(r=>location.hash='#/'+r,route);await wait(510)};
 const focus=async s=>{await L(s).evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await wait(260)};
 const who=async id=>{await click('.wallet-choice');await click('[data-act=who][data-a="'+id+'"]');await p.waitForFunction(id=>W.S.who===id&&!W.S.over,id)};
 const shot=async id=>{if(process.env.CAPTURE){const dir=path.join(ROOT,'screenshots',vp.width+'x'+vp.height+'-'+theme);fs.mkdirSync(dir,{recursive:true});await p.screenshot({path:path.join(dir,id+'.png')})}};
 const test=async(i,fn)=>{try{await fn();assert(await E(()=>document.documentElement.scrollWidth<=innerWidth+1),'viewport overflow');console.log('Verified',size,i)}catch(e){bad[i-74].push(size+' '+e.message.slice(0,230));console.log('FAILURE',size,i,e.stack.slice(0,380))}};
 const load=async()=>{await p.goto(BASE+'/pages/home/'+size+'.html#/');await p.waitForFunction(()=>window.SH&&window.P13);await wait(450)};
 const more=async()=>{await L('wl-signals').evaluate(e=>e.scrollIntoView({behavior:'instant',block:'start'}));await p.waitForFunction(()=>document.querySelectorAll('wl-signals .f-row').length>=20);await wait(250)};
 const ids=()=>E(()=>[...document.querySelectorAll('.f-row')].map(x=>x.dataset.row));
 const hourly=async()=>{const rows=await E(()=>[...document.querySelectorAll('.w-row--popular .p-card')].map(x=>[x.dataset.span,x.querySelector('.p-window span').textContent,+x.dataset.move,W.byId[x.dataset.coin].intra?.[1]]));assert.equal(rows.length,12);for(const [s,text,v,src] of rows){assert.equal(s,'h1');assert.equal(text,'1H');assert.equal(v,src)}};
 await load();
 await test(74,async()=>{assert.equal(await E(()=>!!window.Explore14),false);await click('.p-option');assert.deepEqual(await p.locator('.p-presets button').allTextContents(),['$10','$25','$50']);await shot('90-amounts');await click('#over [data-act=close]')});
 await test(75,async()=>{await click('.p-top [data-a="home:3"]');await hourly();assert.equal(await p.locator('.p-picks article').count(),5);await shot('91-hourly')});
 await test(76,async()=>{for(const id of ['sol_meme_sniper','micro_degen']){await who(id);await hourly()}});
 await test(77,async()=>{await who('btc_hodler');await focus('.pw-idea');assert((await L('.pw-idea').innerText()).includes('Hedge your BTC for a day or two'));await shot('92-btc-hedge')});
 await test(78,async()=>{const r=read('evidence/checks/switch-'+theme+'.jsonl').trim().split('\n').map(x=>JSON.parse(x));assert.equal(new Set(r.map(x=>x.id)).size,16);assert(r.every(x=>x.kept&&x.picks===12&&x.view>0&&x.ms<50))});
 await test(79,async()=>{await more();assert.equal(await E(()=>Explore14.config.version),'lane4.1');await focus('.f-row');await shot('93-row-engine')});
 await test(80,async()=>{const a=await E(()=>Object.keys(W.PROGRAM).concat('ptoks').map(page=>[page,...['1h','24h','7d','30d'].map(w=>{const rows=Explore14.generate(page,w,[]);return rows.every(r=>r.items.length>=3&&r.items.every(x=>Number.isFinite(x.score)&&(page==='home'||page==='ptoks'||W.byId[x.id].cats.includes(page))))?new Set(rows.map(r=>r.id)).size:0})]));console.log('Coverage',size,JSON.stringify(a));assert.equal(a.length,25);assert(a.every(x=>Math.min(...x.slice(1))>=20))});
 await test(81,async()=>{const a=await ids();await click('.f-times [data-win="1h"]');assert.notDeepEqual(await ids(),a);assert.equal(await E(()=>document.querySelector('wl-signals').window),'1h');await click('.f-times [data-win="24h"]');assert(await E(()=>{let flow=()=>Explore14.generate('home','24h',[]).find(r=>r.id==='flow').items[0].id;const id=flow(),c=W.byId[id],saved=c.dex;try{c.dex=0;return id!==flow()}finally{c.dex=saved}}))});
 await test(82,async()=>{const a=await ids();await who('sol_meme_sniper');await more();await click('.f-times [data-win="24h"]');assert.notDeepEqual(await ids(),a);await load();await more()});
 await test(83,async()=>{const a=await ids();await click('.f-row [data-step="1"]');assert.equal((await ids())[1],a[0]);await p.reload();await wait(650);await more();assert.equal((await ids())[1],a[0])});
 await test(84,async()=>{const a=await ids();await focus('.f-row');const grips=p.locator('.f-grip');if(phone)await grips.first().press('ArrowDown');else {
 // Drag across the nearest boundary. A twelve-row table may be taller than the viewport.
 const src=grips.nth(1),dst=p.locator('.f-row').first();
 await src.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
 const box=await src.boundingBox(); const x=box.x+12,y=box.y+12;
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+4,y-108,{steps:12});await p.mouse.up();
 }assert.equal((await ids())[1],a[0]);await click('.f-times [data-reset]');assert.deepEqual(await E(()=>document.querySelector('wl-signals').order),[])});
 await test(85,async()=>{const s='.f-loaded :is(.p-plus,.l4-add)[data-act="add"]',id=await L(s).getAttribute('data-a');await click(s);assert(await E(id=>W.S.cart.some(x=>x.id===id),id))});
 await test(86,async()=>{await open('c/ai');await click('.p-top [data-a="ai:1"]');await more();assert.equal(await E(()=>document.querySelector('wl-signals').window),'7d');assert(await E(()=>[...document.querySelectorAll('.f-row [data-coin]')].every(x=>W.byId[x.dataset.coin].cats.includes('ai'))))});
 await test(87,async()=>{await open('perps');assert.equal(await p.locator('.s-feature .s-token').count(),6);await shot('94-pro');await click('[data-jump14]');assert(await E(()=>document.querySelector('.w-phs').getBoundingClientRect().top<innerHeight));await click('.s14-links [href="#/perps/BTC"]');assert.equal(await E(()=>W.S.route.name),'perp');await open('perps')});
 const syms=['VOL','iVOL','BEAR','iBEAR','iBULL','BULL'];
 await test(88,async()=>{for(const sym of syms){await L('#sim-token').selectOption(sym);for(const [k,w] of Object.entries(snap.tokens[sym].windows)){await L('[data-simkey=span][data-val="'+k+'"]').click();const s=await L('.sim-value b').textContent();assert(Math.abs(Number(s.replace('$',''))-w.endNavPerShareUsd)<1e-10,sym+' '+k+' '+s);assert(await L('.sim-result path').getAttribute('d'))}}});
 await test(89,async()=>{await L('#sim-token').selectOption('VOL');await click('[data-val=btc]');await L('#sim-cash').fill('1200');const d=()=>p.locator('.sim-result dd').allTextContents();assert.equal((await d())[0],'$100.00');assert.equal((await d())[2],'-$600.00');await focus('.sim-result');await shot('95-vol');await L('#sim-token').selectOption('iBULL');assert.equal((await d())[0],'$400.00');await click('[data-val="0.25"]');assert.equal((await d())[2],'-$300.00');await L('#sim-token').selectOption('iVOL');assert.equal((await d())[2],'$300.00')});
 await test(90,async()=>{await L('#sim-cash').fill('-5');assert.match(await L('.sim-result').textContent(),/Enter an amount/);await click('[data-val=cash]');await click('[data-simkey=amount]');assert(await L('.sim-result svg').isVisible())});
 await test(91,async()=>{await open('perps/tokens');await more();for(const key of ['1h','7d','30d','24h']){await click('.f-times [data-win="'+key+'"]');assert.equal((await ids()).length,20);assert(await L('.f-nav path').getAttribute('d'))}await focus('.f-row');await shot('96-nav-signals')});
 await test(92,async()=>{for(const sym of syms){await open('perps/tokens/'+sym);assert.equal(await L('#sim-token').inputValue(),sym);assert(await L('.sim-result svg').isVisible())}});
 await test(93,async()=>{await E(()=>{W.S.restricted=true;W.draw(true)});await open('perps');assert.equal(await p.locator('.sim14,.s-feature').count(),0);await open('perps/tokens');assert.equal(await p.locator('.sim14,.f-nav').count(),0)});
 await test(94,async()=>{assert.deepEqual(errs,[])});
 await p.close()
 }
 for(const size of ['phone','desktop']){b=await launch();try{await device(size)}finally{await b.close()}}
 names.forEach((name,i)=>check('A'+(74+i),'both',name,bad[i]))
};
