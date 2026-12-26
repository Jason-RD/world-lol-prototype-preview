// Run from the package root. Offline interactions against the bundled pages.
const {chromium}=require('playwright'), fs=require('node:fs'), {pathToFileURL}=require('node:url'), assert=require('node:assert/strict')
const root=process.cwd(),dir=require('node:os').tmpdir()+'/';
async function run(width,height,theme){
 const phone=width<720,tag=width+'x'+height+'-'+theme, errors=[], ok=[];
 const b=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--disable-gpu','--no-zygote','--single-process','--js-flags=--max-old-space-size=300','--disable-dev-shm-usage']});
 const pass=(name,cond)=>{assert.ok(cond,name);ok.push(name);console.log(tag,name)};
 try{
 const p=await b.newPage({viewport:{width,height},colorScheme:theme,isMobile:phone,hasTouch:phone,offline:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(55000);p.on('pageerror',e=>errors.push(e.stack));
 const L=s=>p.locator(s).first(), tap=s=>L(s)[phone?'tap':'click']();
 const shot=async name=>{if(!process.env.CAPTURE_STOPS||name!=="stop")return;await p.waitForTimeout(270);await p.screenshot({path:dir+'pass24-'+tag+'-'+name+'.png',animations:'disabled'})};
 const go=async(route,sel)=>{await p.evaluate(r=>location.hash='#/'+r,route);await p.waitForTimeout(220);await L(sel).waitFor()};
 await p.goto(pathToFileURL(root+'/pages/home/'+(phone?'phone':'desktop')+'.html').href,{timeout:60000});
 await p.waitForFunction(()=>window.SH&&window.P13);await p.waitForTimeout(350);
 const deck=await p.evaluate(()=>[...document.querySelectorAll('.w-rows>.w-row')].slice(0,3).map(e=>e.dataset.k));
 pass('shelf order',deck[1]==='home:ptoks'&&deck[2]==='home:trios')
 const plate=L('.s-token');await plate.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'})); await shot('pt')
 pass('Paint & 24H NAV',await plate.evaluate(e=>getComputedStyle(e).backgroundImage.includes('gradient')&&!!e.querySelector('svg.nav-tape path')&&e.innerText.includes('2× LOL')))
 const card=L('.s-home .s-box');await card.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));await p.waitForTimeout(300);
 const rect=await card.evaluate(e=>{const box=e.getBoundingClientRect(),b=e.querySelector('.s-actions button'),q=b.getBoundingClientRect();return [box.x,box.right,innerWidth,e.scrollWidth-e.clientWidth,q.bottom-box.bottom,q.width,q.height, b.textContent,e.textContent]})
 console.log(rect.slice(0,8));pass('pack fits',rect[0]>=0&&rect[1]<=width+1&&rect[3]<=1&&rect[4]<=0&&rect[6]>=43);
 pass('pack note and Add agree',rect[8].split(rect[7].match(/\$[\d,.]+/)[0]).length>=3);await shot('pack');
 await go('perps','.g22-tile'); await shot('grid')
 const grid=await p.locator('.g22-tile').evaluateAll(a=>a.map(e=>({v:+e.dataset.volume,t:e.innerText,line:!!e.querySelector('svg path')})))
 pass('twelve rendered tiles',grid.length===12&&grid.every(e=>e.line&&e.t.includes('%')&&!e.t.includes('object Object')))
 pass('volume sorted',grid.every((x,i)=>!i||grid[i-1].v>=x.v));
 pass('readable picker',await L('.g22>header>a').evaluate(e=>!['rgb(255, 255, 255)','transparent'].includes(getComputedStyle(e).color)||matchMedia('(prefers-color-scheme: dark)').matches))
 pass('no rankings',!/leader(?:board)|prizes|(?:300|200|120) LOL/i.test(await p.locator('body').innerText()));
 await tap('.g22-tile[href="#/perps/BTC"]');await L('#graph svg').waitFor();
 pass('BTC 5 to 40',await L('#lev').inputValue()==='5' && await L('#lev').getAttribute('max')==='40');
 await shot('trade')
 const previous=await L('#graph svg').getAttribute('aria-label');
 await tap('[data-cmd="overlay:EMA"]');await p.waitForTimeout(100)
 pass('EMA redraw',previous!==await L('#graph svg').getAttribute('aria-label'));
 await tap('[data-cmd="overlay:RSI"]');pass('RSI', (await L('#graph svg').innerText().catch(()=>L('#graph svg').textContent())).includes('RSI'))
 await tap('[data-cmd="style:swing"]');await tap('[data-cmd="interval:14400"]');
 pass('4h swing',await L('[data-cmd="interval:14400"]').getAttribute('aria-pressed')==='true')
 await tap('[data-cmd="replay"]');await L('#plot22 svg').waitFor();const t1=await L('#time22').innerText();
 await tap('#step22');pass('one minute',t1!==await L('#time22').innerText());
 await tap('#tf22 button[value="15"]');await tap('#play22');await p.waitForTimeout(500);await tap('#play22');
 pass('replay and pause',await L('#play22').innerText()==='Play'&&await L('#tf22 button[value="15"]').getAttribute('aria-pressed')==='true')
 await shot('replay');await tap('[data-cmd=dismiss]');await tap('#pick');await L('.choice').waitFor();
 const order=await p.locator('.choice').evaluateAll(a=>a.map(e=>+e.dataset.volume));
 console.log('catalog',order.length);pass('descending selector',order.length>8&&order.every((v,i)=>!i||order[i-1]>=v));
 const beforeSwitch=await p.evaluate(()=>JSON.stringify([U16.account().available(),...['seq','positions','orders','fills','fees','paid','escrow','settled','accrued'].map(k=>U16.account().b[k])]));await tap('[data-cmd="choose:ETH"]');await p.waitForFunction(()=>location.hash==='#/perps/ETH'&&document.querySelector('wl-terminal')?.shadowRoot.querySelector('#lev')?.max==='25')
 pass('one tap ETH',await L('#lev').inputValue()==='5');
 pass('width',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 pass('market switch leaves wallet unchanged',beforeSwitch===await p.evaluate(()=>JSON.stringify([U16.account().available(),...['seq','positions','orders','fills','fees','paid','escrow','settled','accrued'].map(k=>U16.account().b[k])])));
 await go('perps/BTC?state=partial','.stop23');await shot('stop');pass('partial stop',await L('.stop23').isVisible());await tap('.stop23 a');await p.waitForTimeout(250);
 pass('dismiss',!await p.locator('.stop23').count());
 await go('perps?sort=spike','.g22-tile');const spikes=await p.locator('.g22-tile footer span').allTextContents();
 pass('pace',spikes.length>=8&&spikes.every((v,i)=>v.includes('pace')&&(!i||parseFloat(spikes[i-1])>=parseFloat(v))));
 for(const [country,subdivision,sanctioned] of [['US','NM',false],['CA','ON',false],['ZZ','',true]]){
   await p.evaluate(data=>window.WL21=window.WL22=data,{country,subdivision,sanctioned});
   await go('perps','.g22-tile');pass(country+' grid on',!!await p.locator('.g22').count());
   await go('perps/tokens','.s-token');pass(country+' tokens on',!!await p.locator('.s-token').count());
   await go('perps/tokens/iVOL','.s-token');pass(country+' token fees',/0.25%/.test(await p.locator('body').innerText()));if(country==='US')await shot('buybox');
 }
 await p.evaluate(()=>window.WORLD_FEATURES={productGate:true});
 await go('perps','.g22-tile');pass('no browser override',await p.locator('.pause23').count()===0);
 await go('','.wallet-choice');pass('spot unchanged',!!await p.locator('.p-card').count());
 for(const id of ['perps','tokens']){
  await p.goto(pathToFileURL(root+'/pages/not-offered-'+id+'/'+(phone?'phone':'desktop')+'.html').href);
  pass(id+' dormant review',/not offered|unavailable|offered here/i.test(await L('body').innerText()));
 }
 pass('no page errors',!errors.length);
 fs.writeFileSync(dir+'pass24-'+tag+'.result.json',JSON.stringify({tag,ok,errors},null,2));
 }catch(e){console.error('page errors',errors);throw e}finally{await b.close()}
}
const [w,h,t]=process.argv.slice(2);run(+w,+h,t).catch(e=>{console.error(e);process.exitCode=1})
