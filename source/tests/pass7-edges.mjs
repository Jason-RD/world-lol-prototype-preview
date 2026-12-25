// Boundary fixtures stay in test memory. The public catalogue is never mutated.
import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const b=await chromium.launch(),checks=[],errors=[];
const assert=(label,ok,value)=>{checks.push({label,ok:!!ok,value});if(!ok)console.log('Failed',label,value)};
for(const width of [1440,360,390,393]){
 const mobile=width!==1440;
 const p=await b.newPage({viewport:{width,height:width===390?844:mobile?852:900},hasTouch:mobile,isMobile:mobile});
 p.setDefaultTimeout(10000);p.on('pageerror',e=>errors.push(String(e)));
 const file=pathToFileURL(path.resolve('../../pages/home/'+(mobile?'phone':'desktop')+'.html')).href;
 try{
  await p.goto(file);await p.waitForFunction(()=>window.W&&document.documentElement.dataset.ready);
  const ev=(f,x)=>p.evaluate(f,x),click=s=>p.locator(s).filter({visible:true}).first().click(),wait=n=>p.waitForTimeout(n);
  const action=(a,v)=>click('[data-act="'+a+'"]'+(v==null?'':'[data-a="'+v+'"]'));
  if(!mobile){
   const trials=await ev(async()=>{
    await W.need('js/market');
    const ok=[],cases=[['home',1e7,1e6,1],['defi',3e6,5e5,1],['lending',2e6,25e4,1],['memes',2e6,5e5,1]];
    const token={...W.byId.bitcoin,vol:1e7,pool:1e6,d1:1,x1:1.05,x7:0,sym:'ABC',id:'case-a',cats:cases.map(x=>x[0]),line:'ok',pace_m5:1.1,usd_m5:5000};
    for(const [page,vol,pool,d1] of cases){
     const check=opts=>WMarket.breakout(page,[{...token,vol,pool,d1,...opts}],0).hits;
     ok.push([page+' inclusive floors',check({})===1],[page+' below volume',!check({vol:vol-1})],[page+' below depth',!check({pool:pool-1})],[page+' below move',!check({d1:d1-.001})]);
     if(page==='memes')ok.push(['below 5m velocity',!check({pace_m5:1.099})],['below 5m dollars',!check({usd_m5:4999})]);
     else ok.push([page+' weekly alternative',check({x1:0,x7:1.15})===1],[page+' misses both ratios',!check({x1:1.049,x7:1.149})]);
    }
    for(const x of [{id:'test-3'},{px:null},{hp:1},{fails:true},{sale:false},{line:null,days:6},{aisle:'wrapped'},{aisle:'stable'},{cats:['stablecoins']},{stock:true},{pegged:true},{sym:'龙虾'}])ok.push(['exclude '+JSON.stringify(x),!WMarket.isEligibleHero({...token,...x})]);
    ok.push(['7 days substitute',WMarket.isEligibleHero({...token,line:null,days:7})]);
    const stronger={...token,id:'case-b',sym:'abc',pool:950000,vol:13000000};
    for(const pair of [[token,stronger],[stronger,token]])ok.push(['case independent · '+pair[0].id,WMarket.uniqueSymbols(pair).map(c=>c.id).join()==='case-b']);
    const usd=x=>WMarket.breakout('stablecoins',[{...token,vol:1e6,px:1,pegged:true,cats:['stablecoins'],d1:-.01,...x}]).hits;
    ok.push(['near $1',usd({px:1.0199})===1],['outside peg',!usd({px:1.0201})],['not deep',!usd({pool:999999})],['not liquid',!usd({vol:999999})]);
    for(const sym of ['龙虾','SPCX','AI'])ok.push(['Search retains identities · '+sym,W.find(sym).filter(c=>c.sym.toUpperCase()===sym).length===W.coins.filter(c=>c.sym.toUpperCase()===sym).length]);
    const leader=(a,b)=>WMarket.breakout('home',[{...token,...a},{...token,id:'case-b',sym:'XYZ',...b}]).list[0].sym;
    ok.push(['1d cap · higher volume wins after cap',leader({x1:9},{vol:11e6,x1:2})==='XYZ'],
     ['7d cap',leader({x7:9},{x1:2,vol:11e6})==='XYZ'],
     ['momentum cap',leader({d1:250},{d1:15,vol:11e6})==='XYZ'],
     ['momentum below cap',leader({vol:14e6},{d1:9})==='XYZ'],
     ['meme day ignores thin 5m',WMarket.breakout('memes',[{...token,usd_m5:1,pace_m5:0}]).hits===1]);
    const gaming={...token,aisle:'gaming_nft',cats:['gaming'],d1:2};
    const meme={...gaming,id:'mock-meme',aisle:'meme',sym:'DOG',vol:1e10,d1:12};
    ok.push(['Cross-tags cannot outrank a game',WMarket.breakout('gaming',[meme,gaming]).list.map(c=>c.id).join()==='case-a'],
     ['An unrelated meme remains eligible on Home',WMarket.breakout('home',[meme]).hits===1],
     ['Higher momentum with comparable liquidity can beat higher pace',leader({x1:2,d1:1},{x1:1.2,d1:6})==='XYZ'],
     ['Sub-1% cannot outbid an eligible fallback',WMarket.breakout('defi',[{...token,x1:0,d1:2},{...token,id:'weak',sym:'XYZ',vol:1e9,d1:.999}]).list[0].sym==='ABC']);
    const series=['(Backpack Securities)','(Coinbase Tokenized Stock)','(bStocks Tokenized Stock)','xStock'].map((end,i)=>({...token,stock:true,name:'Example '+end,sym:'Q'+i,id:'v'+i,vol:11e6+i*1e6,cats:['stocks']}));
    const issuers=a=>WMarket.breakout('stocks',a).list.map(c=>c.sym).join();
    ok.push(['One issuer per sample company',issuers(series)==='Q3'],['Company selected by changing volume',issuers([...series.slice(1),{...series[0],vol:17e6}])==='Q0']);
    const stocks=W.coins.filter(c=>c.stock);
    ok.push(['All stock issuer identities searchable',stocks.length===76&&stocks.every(c=>W.find(c.sym).some(x=>x.id===c.id))]);
    const dom={...token,home:'ethereum',chains:['ethereum'],cats:['ethereum'],x1:0,d1:.77};
    const guest={...dom,home:'base',chains:['base','ethereum'],id:'other',sym:'ZZZ',vol:1e9,d1:12,x1:2};
    const gas={...dom,id:'ethereum',sym:'ETH',d1:1.01,vol:3e6};
    const row=(...g)=>WMarket.breakout('ethereum',g,0);
    const many=Array.from({length:5},(_,i)=>({...dom,id:'local'+i,sym:'X'+i}));
    ok.push(['Local tier takes priority over much stronger visitor',row(guest,...many).list.every(c=>c.home==='ethereum')&&row(guest,...many).list.length===5],
     ['Four eligible locals then supported visitor',row(guest,...many.slice(1)).list[4]===guest],
     ['Visitor needs route on requested chain',!row({...guest,chains:['base','solana']}).list.length],
     ['One home listing wins same ticker',row(dom,{...guest,sym:'abc'}).list.length===1&&row(dom,{...guest,sym:'abc'}).list[0]===dom],
     ['Network slot does not claim a spike',row(gas).kinds[0]==='network'&&row(gas).hits===0],
     ['Network coin needs depth',!row({...gas,pool:499999}).list.length],
     ['Network coin needs active sale',!row({...gas,sale:false}).list.length],
     ['Network slot needs volume',!row({...gas,vol:2999999}).kinds.includes('network')],
     ['Network slot needs momentum',!row({...gas,d1:.99}).kinds.includes('network')],
     ['Liquidity-route label alone cannot establish origin',!row({...dom,id:'starknet'}).list.length]);
    return ok;
   });
   for(const [k,v] of trials)assert(k,v);
   const t=p.locator('.p-picks .w-tile__look').first();const r=await t.boundingBox();
   await ev(()=>{location.hash='/coin/aave'});await p.locator('.w-buy__q').first().waitFor();
   await p.mouse.move(r.x+40,r.y+80);await ev(()=>{location.hash='/'});await t.waitFor();await wait(700);
   assert('Static cursor on a route change never opens Quick View',await ev(()=>!W.S.over));
   await t.hover();await p.locator('.w-qvbox').waitFor();
   assert('Deliberate hover works below header',await ev(()=>document.querySelector('.w-qvbox').getBoundingClientRect().top>=document.querySelector('.w-head').getBoundingClientRect().bottom));
   await action('demo.people');await p.locator('.w-people').waitFor();await p.keyboard.press('Escape');await wait(160);
   assert('Demo works directly from a hover preview',await ev(()=>!W.S.over));
  }
  for(const mode of [1,2]){
   await action('display',mode);await p.locator(mode===1?'.m-table':'.m-blocks').waitFor();
   const retained=await ev(()=>({warm:!!document.querySelector('[data-k="home:keep"] [data-coin="aave"]'),heading:!!document.querySelector('[data-k="home:keep"]'),overflow:document.documentElement.scrollWidth>innerWidth}));
   // The desktop cursor test visited AAVE. Phone sessions have no viewed items.
   assert(width+' · history appropriate to visit in mode '+mode,(mobile?!retained.heading:retained.warm)&&!retained.overflow,retained);
  }
  await action('display',0);await p.locator('.p-picks').waitFor();
  for(const i of [1,2,0]){
   await action('pulse','home:'+i);await wait(150);
   const snap=await ev(()=>[...document.querySelectorAll('.p-picks article')].map(x=>W.byId[x.dataset.coin]));
   assert(width+' · protected Home period '+i,snap.length===5&&snap.every(c=>c.d1>=1&&c.pool>=1e6&&c.vol>=1e7&&!c.stock&&!c.pegged&&c.aisle!=='wrapped'),snap.map(c=>c.sym));
  }
  if(mobile){
   await click('.p-picks .w-tile__look');await p.locator('#over .w-over').waitFor();await p.keyboard.press('Escape');await wait(200);
   assert(width+' · phone Quick View dismissed',!await p.locator('#over .w-over').count());
   await p.locator('#find').fill('eth');await p.locator('#find').fill('');await wait(120);await action('demo.people');await action('who','buyer');await wait(200);
   assert(width+' · clear then wallet',await ev(()=>W.S.who==='buyer'&&!W.S.over));
   await p.locator('#find').fill('sol 100, eth, wif 25');await p.locator('#find').press('Enter');
   await p.waitForFunction(()=>W.S.cart.length===3);await ev(()=>location.hash='/checkout');
   await p.locator('.w-cobar [data-testid=pay]').waitFor();await wait(400);
   const gap=await ev(()=>{const r=s=>document.querySelector(s).getBoundingClientRect();return [r('.w-cobar').top-r('.wl').bottom,r('.w-cobar [data-testid=pay]').right,document.documentElement.scrollWidth,!!document.querySelector('.w-tray')]});
   assert(width+' · normal motion clearance',gap[0]>=1&&!gap[3]&&gap[1]<width&&gap[2]===width,gap);
   await click('.w-cobar [data-testid=pay]');await p.locator('#over [data-act="sig.next"],#over [data-act="sig.yes"]').first().waitFor();
   assert(width+' · check precedes simulated signature',await ev(()=>document.querySelector('#sellgate').innerText.includes('Demo sell check passed')&&!!W.S.over));
   await p.keyboard.press('Escape');
  }
 }catch(e){errors.push([width,e.stack.slice(0,580)])}
 await p.close();
}
await b.close();
fs.writeFileSync('../../evidence/checks/edges.json',JSON.stringify({checks,errors},null,1));
console.log('Checks',checks.length,'failures',checks.filter(x=>!x.ok).length,'errors',errors);
if(checks.some(x=>!x.ok)||errors.length)process.exitCode=1;
