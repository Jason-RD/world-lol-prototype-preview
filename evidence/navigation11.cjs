// Additional route, interaction, transaction and configuration checks.
// Runs unchanged against a second base for defect-level negative controls.
module.exports=async({BASE,ROOT,SIZES,theme,launch,check})=>{
 const fs=require('node:fs'),path=require('node:path');
 const titles=['fixed chrome + confirmation','accessible purchase targets','reload / Back','sheet history','scroll / context','sheet pulls','Quick look','tap areas + Shop','transaction integrity','search + runtime formula','replacement contracts'];
 let browser;const problems=titles.map(()=>[]),passed=titles.map(()=>0);
 async function device(size){
  const phone=size==='phone',viewport=SIZES[size],opts={viewport,isMobile:phone,hasTouch:phone,colorScheme:theme,reducedMotion:'reduce',timezoneId:'America/Denver'},url=BASE+'/pages/home/'+size+'.html';
  const ctx=await browser.newContext(opts),p=await ctx.newPage(),errors=[],H=viewport.height;
  p.on('pageerror',e=>errors.push(String(e).slice(0,150)));p.setDefaultTimeout(2900);
  const C=(n,v,why)=>{if(!v){let msg=size+' '+why;console.log('MISS',n,msg);problems[n-29].push(msg)}else passed[n-29]++};
  const E=(f,v)=>p.evaluate(f,v),L=s=>p.locator(s).first(),wait=ms=>p.waitForTimeout(ms),run=async(...a)=>{await E(a=>W.run(...a),a);await wait(130)};
  async function open(r=''){await p.goto(url+'#/'+r);await p.waitForFunction(()=>window.W&&window.SH&&window.WP);await wait(260)}
  const go=async r=>{await p.mouse.move(0,0);await E(r=>{location.hash='#/'+r},r);await wait(330)};
  const tap=async sel=>{const a=typeof sel==='string'?L(sel):sel;await a.scrollIntoViewIfNeeded();if(phone)await a.tap();else await a.click();await wait(195)};
  const back=async()=>{await p.goBack();await wait(410)};
  const ss=async n=>{if(!process.env.CAPTURE)return;let dir='screenshots/'+viewport.width+'x'+H+'-'+theme;fs.mkdirSync(dir,{recursive:true});await p.screenshot({path:dir+'/'+n+'.png',animations:'disabled'})};
  const reset=async(w='buyer',coins=[])=>{await E(async ([w,c])=>{await W.run('who',w);Object.assign(W.S,{land:{},payPlan:{},mode:'now',amt:25,over:null,fresh:null,find:null,recent:[],manualPay:false,heldCart:null,splitDraft:null,cart:c.map(id=>({id,usd:25}))});W.save();W.draw(true)},[w,coins]);await wait(170)};
  const gone=async()=>await E(()=>!document.querySelector('.notice,.w-tray,.w-over')&&!W.S.over&&!W.S.fresh);
  const a='.p-picks .p-plus',deal='.w-row--trios [data-act=adjust]',iv='.s-cat [data-coin="pt-ivol"] .p-plus',demo='.wallet-choice',tab=phone?'.w-tabs a[href="#/cart"]':'.w-cartbtn',look='.p-picks .w-tile__look';
  async function part(n,label,f){console.log('Probe',size,n,label);try{await f()}catch(e){C(n,false,label+' '+e.message.slice(0,280));if(!p.isClosed()){await p.keyboard.press('Escape');await wait(180)}}}
  const val=async()=>E(()=>W.S.cart.map(x=>x.id+'='+x.usd).join());
  const which=()=>E(()=>location.hash);
  const dims=async s=>L(s).boundingBox();
  async function chrome(r){
   const data=await E(()=>{let a=[...document.querySelectorAll('.wl *')].filter(x=>{
    const c=getComputedStyle(x),b=x.getBoundingClientRect();return ['fixed','sticky'].includes(c.position)&&b.height>1&&b.width>innerWidth*.49&&b.bottom>0&&b.top<innerHeight&&c.visibility!=='hidden'&&c.opacity!=='0'
   });let y=new Set();for(let node of a){let b=node.getBoundingClientRect();for(let j=Math.max(0,Math.floor(b.top));j<Math.min(innerHeight,b.bottom);j++)y.add(j)}
   return [y.size,a.map(x=>x.className).join('/') ]});
   console.log('Chrome',size,r,data[0],H);C(29,data[0]<=H*.2,'chrome '+r+' '+data)
  }
  async function touch(r){
   if(!phone)return;
   const v=await E(()=>[...new Set([...document.querySelectorAll('.wl :is(button,summary,input,select,a[href]):not(.w-skip)')].filter(x=>{
     if(x.closest('p,li.w-text')&&x.matches('a')&&getComputedStyle(x).display==='inline')return false;
     const b=x.getBoundingClientRect();if(!b.width||!b.height||getComputedStyle(x).visibility==='hidden')return false;
     const t=(x.closest('label')||x).getBoundingClientRect();
     return (t.width<43.9||t.height<43.9)&&!(x.matches('a')&&getComputedStyle(x).display==='inline'&&x.parentElement.textContent.trim()!==x.innerText.trim())
   }).map(x=>x.tagName+'.'+x.className+'@'+x.parentElement.className+' '+(x.dataset.act||x.innerText.slice(0,10))))]);
   C(36,!v.length,r+' '+v.slice(0,10))
  }
  await open();
  await part(29,'add',async()=>{
   C(29,await E(t=>matchMedia('(prefers-color-scheme: '+t+')').matches,theme),'scheme');
   if(phone)C(29,await E(()=>[...document.querySelectorAll('.w-tabs a')].map(x=>x.innerText.trim()).join('|')==='Home|Shop|Perps|Cart|Your coins'&&!document.querySelector('.w-cartbtn').getClientRects().length),'J1 tabs');
   await ss('01-home');await reset();await tap(a);
   C(29,await E(ph=>{let n=document.querySelector('.notice')?.getBoundingClientRect(),h=document.querySelector('.w-head').getBoundingClientRect(),b=document.querySelector('.w-cartbtn').getBoundingClientRect();return n&&n.height===44&&Math.abs(n.top-h.bottom-(ph?2:8))<1&&(ph?n.left===8&&n.right===innerWidth-8:n.width===320&&Math.abs(n.right-b.right)<1)},phone),'alignment');
   C(29,(await L(tab).innerText()).includes(await E(()=>W.cents(WP.order().total)))&&(!phone||await L('.cart-count').innerText()==='1'),'cart total');
   await ss('02-confirmation');await E(()=>scrollTo(0,600));await wait(6790);C(29,await gone(),'confirmation expired');await chrome('home');
   await go('cart');await ss('03-cart');await touch('cart');await E(()=>{scrollTo(0,400);document.querySelector('.wl').scrollTo(0,400)});await wait(200);await chrome('cart');
   await go('checkout');await ss('04-checkout');await touch('checkout');
   if(phone)C(29,await E(()=>document.querySelector('.focusbar')?.offsetHeight===52&&!document.querySelector('.w-tabs')?.offsetHeight&&!document.querySelector('.w-head')?.offsetHeight&&document.querySelector('.w-slip__paper .w-bill').getBoundingClientRect().bottom<=document.querySelector('.w-cobar').getBoundingClientRect().top&&document.querySelector('.w-cobar').innerText.includes('Check & Buy')),'one coin bill');
   await E(()=>{scrollTo(0,400);document.querySelector('.wl').scrollTo(0,400)});await wait(120);await chrome('checkout')
  });
  await part(30,'surfaces',async()=>{
   await reset('buyer',['aave']);const coins=await E(()=>['BTC','ETH','ENA','SOL','WIF','VVV','JUP'].map(s=>'coin/'+W.coins.find(x=>x.sale&&x.sym===s).id));
   for(let r of ['','all','perps/tokens',...coins,'perps/tokens/iVOL','perps','portfolio']){
    await go(r);await E(()=>scrollTo(0,0));await wait(145);if(['all','perps/tokens','perps/tokens/iVOL','coin/bitcoin'].includes(r))await ss(r.replaceAll('/','-'));
    await touch(r||'home');
    if(r==='all'||r==='perps/tokens/iVOL'){const box=await dims(r==='all'?'.w-spark':'.s-single .nav-tape');C(36,box&&box.y<=(phone?271:204),r+' chart '+box?.y)}
    if(r===''||r==='all'||r==='perps/tokens'||coins.includes(r)){
     const targets=coins.includes(r)?['[data-act="coin.add"]','[data-act=direct]','.s-box [data-act=trio]']:r===''?[a,'.s-home [data-act=trio]']:['.p-plus'];
     for(const selector of targets){
      const el=L(selector);if(!await el.count()){C(30,false,r+' missing '+selector);continue}
      for(const align of ['initial','center','near']){
       const hit=await el.evaluate(async(x,pos)=>{
        if(pos==='center')x.scrollIntoView({block:'center',inline:'center',behavior:'instant'});
        if(pos==='near')window.scrollBy(0,35);
        await new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(ok)));
        const b=x.getBoundingClientRect(),cx=(b.left+b.right)/2,cy=(b.top+b.bottom)/2;
        if(pos==='initial'&&(cy>innerHeight-60||cy<55||cx>innerWidth||cx<0))return 'out of view';
        const y=document.elementFromPoint(cx,cy);return x.contains(y)?'yes':JSON.stringify([b.x,b.y,y?.className])
       },align);
       C(30,hit==='yes'||hit==='out of view',r+' '+align+' '+selector+' '+hit)
      }
     }
    }
    await E(()=>scrollTo(0,350));await wait(100);await chrome(r||'home')
   }
  });
  await part(31,'reload',async()=>{
   await go('');await reset();await tap(a);await p.reload();await wait(720);C(31,await gone()&&await val()==='ethena=25','reload cart preserved');
   await tap(a);await tap(look);await back();C(31,await gone()&&await which()==='#/','Back to browse');
  });
  await part(32,'markers',async()=>{
   for(const [route,s] of [['all',demo],['',deal],['perps/tokens',iv]]){
    await go(route);await tap(s);const z=await E(()=>scrollY);C(32,await L('#over .w-over').isVisible(),s+' opens');await back();
    C(32,(await which())==='#/'+route&&await gone()&&Math.abs(z-await E(()=>scrollY))<5,'Back '+s)
   }
   for(const how of ['cross','outside','Escape']){
    await go('');await go('all');await tap(demo);
    if(how==='cross')await tap('#over [data-act=close]');else if(how==='outside'){const k=await dims('#over .w-over');await p.mouse.click(k.x+1,k.y+1);await wait(170)}else {await p.keyboard.press('Escape');await wait(170)}
    C(32,await gone(),how+' close');await back();C(32,await which()==='#/',how+' phantom history')
   }
  });
  await part(33,'restore',async()=>{
   await go('');await reset('new');await tap('.p-time [data-a="home:1"]');
   const rail='.w-row--popular [data-slide]',row='.w-row--popular';
   await L(row).evaluate(x=>scrollTo(0,x.getBoundingClientRect().top+scrollY-77));await wait(420);await L(rail).evaluate(x=>x.scrollLeft=345);await wait(470);
   const pos=()=>E(()=>[document.querySelector('.w-row--popular').getBoundingClientRect().top,document.querySelector('.w-row--popular [data-slide]').scrollLeft,W.S.times.home]);
   const before=await pos();
   const xy=await L(rail).evaluate(x=>{let b=[...x.querySelectorAll('article')].map(a=>a.getBoundingClientRect()).find(b=>b.left>=x.getBoundingClientRect().left-1);return [b.left+60,b.top+122]});
   await p.mouse.click(...xy);await wait(440);C(33,(await which()).includes('/coin/'),'tap popular');await back();await wait(290);
   const after=await pos();C(33,before[1]>0&&Math.abs(before[0]-after[0])<=5&&Math.abs(before[1]-after[1])<=5&&after[2]===1,JSON.stringify([before,after]));
   await go('perps/tokens');await tap('[data-act=ptFilter][data-a=Short]');await tap('.s-grid .w-tile__look');await back();
   C(33,await E(()=>W.S.ptFilter==='Short'&&document.querySelectorAll('.s-cat .s-token').length===3),'Short filter');
   await go('');await L('#find').fill('eth');await wait(160);await p.keyboard.press('Enter');await wait(400);await back();
   C(33,await E(()=>W.S.find?.q==='eth'&&document.querySelector('#find').value==='eth'),'search context');if(!p.isClosed()){await p.keyboard.press('Escape');await wait(180)}
  });
  await part(34,'gesture',async()=>{
   await go('');for(const dy of [80,42]){
    await tap(demo);let b=await dims('.w-sheet__head'),x=b.x+45,y=b.y+14;
    await p.mouse.move(x,y);await p.mouse.down();if(dy===80)await wait(220);await p.mouse.move(x,y+dy,{steps:dy===80?6:1});await p.mouse.up();await wait(260);C(34,await gone(),'pull '+dy)
   }
  });
  await part(35,'quick',async()=>{
   if(phone){C(35,!await L('.q-look').isVisible(),'phone Quick look hover');return}
   for(const card of (await p.locator('.p-picks article').all()).slice(0,5)){await card.hover();await wait(310);C(35,!await E(()=>!!W.S.over),'hover')}
   await L('.p-picks article').hover();C(35,await L('.q-look').evaluate(x=>getComputedStyle(x).opacity==='1'),'hover reveal');
   await tap('.q-look');C(35,await E(()=>W.S.over?.name==='quick'),'click');if(!p.isClosed()){await p.keyboard.press('Escape');await wait(180)};
   await L(look).focus();await p.keyboard.press('Space');await wait(250);C(35,await E(()=>W.S.over?.name==='quick'),'Space');if(!p.isClosed()){await p.keyboard.press('Escape');await wait(180)}
  });
  await part(37,'local amount',async()=>{
   await go('');await reset();await run('pulse','home:0');
   await L(look).focus();await p.keyboard.press('Space');await wait(300);await tap('[data-act="qv.amount"][data-a="250"]');
   C(37,(await L('#over .w-qv__act').innerText()).includes('250'),'local Quick View changed');
   await p.keyboard.press('Escape');await wait(185);await tap(a);C(37,await val()==='ethena=25','Quick View leaked '+await val());
   await tap(p.locator(look).nth(1));await wait(270);await tap('[data-act="coin.amt"][data-a$=":250"]');C(37,(await L('[data-act="coin.add"]').innerText()).includes('250'),'local coin changed');
   await back();await tap(a);C(37,await val()==='ethena=50','coin leaked '+await val())
  });
  await part(37,'scoped undo',async()=>{
   await go('');await reset();await tap(a);await tap(p.locator(a).nth(1));await tap(tab);
   await L('input[data-id=ethena]').fill('50');await wait(100);await tap('.inline-undo [data-act=undo]');C(37,await val()==='ethena=50','undo preserved ENA '+await val());
  });
  await part(37,'validation',async()=>{
   await go('');await reset('buyer',['ethena','bitcoin','solana']);await go('cart');
   const f=L('input[data-id=all]');
   for(const [n,why] of [['4','Enter $15 or more'],['17.235','2 decimals']]){
    await f.fill(n);await wait(130);
    C(37,await f.inputValue()===n&&await E(why=>!document.querySelector('a[href="#/checkout"]')&&[...document.querySelectorAll('button:disabled')].some(b=>b.innerText.includes(why)&&b.offsetHeight>0),why),'invalid '+n)
   }
   await f.fill('100.27');await wait(130);C(37,await E(()=>WP.order().coins===10027&&!W.S.invalid&&!!document.querySelector('a[href="#/checkout"]')),'exact cents');
   await L('input[data-id=ethena]').fill('47.81');await wait(170);const before=await E(()=>WP.order().coins);await tap('[data-act=even]');C(37,await E(c=>{const v=W.S.cart.map(x=>Math.round(100*x.usd));return WP.order().coins===c&&Math.max(...v)-Math.min(...v)<=1},before),'Split evenly preserves cents')
  });
  await part(37,'split',async()=>{
   for(const useBack of [true,false]){
    await go('');await reset();await tap(a);await go('perps/tokens');await E(()=>{W.S.ptFilter='All';W.draw(true)});await wait(140);
    await tap(iv);if(await L('[data-act=agreePT]').isVisible())await tap('[data-act=agreePT]');
    await tap(tab);await wait(300);
    const shape=()=>E(()=>JSON.stringify([W.S.cart,W.S.land,W.S.dest,W.S.mode]));
    await E(()=>{W.S.land.ethena='ethereum';W.S.dest={ethena:'0x1234567890123456789012345678901234567890'};W.S.mode='now';W.save();W.draw(true)});const before=await shape();
    await tap('a[href="#/checkout"]:visible');await wait(330);
    if(!await L('[data-act=splitPT]').isVisible())await tap('.order-options summary');
    await tap('[data-act=splitPT]');C(37,await val()==='ethena=25','split only spot');
    if(useBack)await back();else await tap('[data-act=resumeCart]');
    C(37,await which()==='#/cart'&&before===await shape(),'split '+useBack+' '+before+' -> '+await shape());
   }
   await go('');await reset('holder');await go('perps/tokens');await tap(iv);C(37,await E(()=>W.S.over?.name==='loss'),'persona');await p.keyboard.press('Escape');await wait(210)
  });
  await part(38,'search',async()=>{
   await go('');await reset('new');const f=L('#find');await f.fill('ivol');await wait(240);
   C(38,await E(()=>{const x=document.querySelector('.w-find__row');return x?.innerText.includes('6× long BTC · iVOL')&&x.closest('ul').nextElementSibling?.className==='w-find__door'&&!document.querySelector('.w-head').innerText.includes('IDOL')}),'exact PT search');
   await f.fill('sol 100, ivol 25');await p.keyboard.press('Enter');await wait(410);C(38,await E(()=>W.S.over?.name==='loss'&&W.S.cart.length===0),'mixed consent');
   await tap('[data-act=agreePT]');C(38,await val()==='solana=100,pt-ivol=25','mixed list '+await val());
   await tap(demo);await tap('[data-act=region][data-a="1"]');await f.fill('ivol');await wait(200);
   C(38,await E(()=>W.S.restricted&&!document.querySelector('.w-find__row[data-coin^="pt-"]')&&!/Perp Tokens|iVOL/.test(document.querySelector('.w-head').innerText)),'restricted search');
  });
  await part(38,'formula',async()=>{
   await ctx.close();await browser.close();
   const original=JSON.parse(fs.readFileSync(path.join(ROOT,'ai-formula/approved.json'),'utf8'));
   const changed=structuredClone(original);changed.version='11.1qa';changed.copy.popular='Most traded';changed.popular.length=8;changed.packs.home_friction_cap=100.5;changed.shelves.periods.home='w';changed.cues.max_per_opening_five=0;changed.shelves.home_order.splice(2,2,'bubbles','memes');
   for(const [kind,data] of [['changed',changed],['missing',null],['broken',{...changed,ui:{confirm_seconds:12}}]]){
    browser=await launch();const z=await browser.newContext(opts),w=await z.newPage();let intercept=false;w.setDefaultTimeout(4000);
    try{await w.route('**/formula.js*',route=>{intercept=true;return data?route.fulfill({contentType:'application/javascript',body:'globalThis.__wlSettings='+JSON.stringify(data)}):route.abort()});
     await w.goto(url);await w.waitForFunction(()=>window.W&&window.SH&&document.querySelector('.w-row--popular .p-card'));await w.waitForTimeout(300);
     const s=await w.evaluate(()=>[W.FORMULA?.version,Object.isFrozen(W.FORMULA?.packs?.split),document.querySelector('.w-row--popular').innerText.includes('Most traded'),document.querySelectorAll('.w-row--popular .p-card').length,SH.homePacks().length,document.querySelector('.p-picks article')?.dataset.span,document.querySelectorAll('.p-picks .s-cue').length,document.querySelectorAll('.w-rows>.w-row')[3].dataset.k,!!SH.pack(W.byId.bitcoin)]);
     C(38,intercept&&s[1]&&(kind==='changed'?s.join()==='11.1qa,true,true,8,1,w,0,home:bubbles,false':s[0]===original.version&&s[3]===12&&s[4]===4&&s[5]==='d'&&s[8]),kind+' '+s)
    }finally{await browser.close()}
   }
  });
  const file=fs.readFileSync(path.join(ROOT,'pass12-acceptance.js'),'utf8');C(39,!/w-tray__sum|cart\.sheet|15375\.25|2823\.25|Lowest, \$3\.19/.test(file)&&file.includes('reconcile')&&file.includes('nav-tape')&&file.includes('BTC ETH SOL'),'legacy replacements');
  C(39,!errors.length,'page errors '+errors)
 }
 for(const size of ['phone','desktop']){browser=await launch();try{await device(size)}finally{await browser.close()}}
 titles.forEach((t,i)=>{check('A'+(29+i),'both',t+' ('+passed[i]+' assertions)',!passed[i]?['No coverage',...problems[i]]:problems[i])})
}

