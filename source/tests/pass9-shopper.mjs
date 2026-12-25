// Pass 8. Reuse customer journeys and geometry probes from the Pass 7 offline suite.
import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const width=+(process.argv[2]||390),theme=process.argv[3]||'light',phone=width<720,height=phone?844:900;
const name=width+'-'+theme, folder='../../screenshots/'+name, checks=[],errors=[],pages=[];
const url=pathToFileURL(path.resolve('../../pages/home',phone?'phone.html':'desktop.html')).href;
const check=(label,pass,sample)=>{checks.push({label,pass:!!pass,sample});if(!pass)console.log('FAIL',label,JSON.stringify(sample)?.slice(0,240))};
const browser=await chromium.launch(),ctx=await browser.newContext({viewport:{width,height},colorScheme:theme,reducedMotion:'reduce',hasTouch:phone,isMobile:phone}),p=await ctx.newPage();
p.on('console',e=>{if(e.type()==='error')errors.push(e.text().slice(0,160))});p.on('pageerror',e=>errors.push(String(e)));p.on('requestfailed',r=>errors.push(r.url().split('/').slice(-2).join('/')));
p.setDefaultTimeout(9500);fs.mkdirSync(folder,{recursive:true});
const ev=(f,a)=>p.evaluate(f,a),wait=n=>p.waitForTimeout(n),locator=s=>p.locator(s).filter({visible:true}).first(),click=async s=>{await locator(s).click();await wait(40)};
const tap=(a,v)=>click('[data-act="'+a+'"]'+(v==null?'':'[data-a="'+v+'"]'));
const visit=async h=>{await p.goto(url+'#/'+h);await p.waitForFunction(h=>window.W&&document.documentElement.dataset.ready&&W.S.route.name===(h.split('/')[0]||'home')&&(!h.includes('/')||W.S.route.args[0]===h.split('/')[1]),h);await wait(80)};
const snapshot=async n=>{
 await ev(async()=>{await document.fonts.ready;await Promise.race([new Promise(done=>setTimeout(done,400)),Promise.all([...document.images].filter(i=>i.getBoundingClientRect().top<innerHeight&&i.getBoundingClientRect().bottom>0&&i.offsetWidth&&i.getBoundingClientRect().left<innerWidth).map(i=>i.decode().catch(()=>{})))])});
 console.log(n);await p.screenshot({path:folder+'/'+n+'.png'});
};
const list=async()=>{await locator('#find').click();await p.locator('#find').fill('sol 100, eth, wif 25');await tap('find.list');await p.waitForFunction(()=>W.S.cart.length===3)};
const as=async w=>{await tap('demo.people');await tap('who',w);await p.waitForFunction(w=>W.S.who===w,w)};
async function health(label){
 const state=await ev(async()=>{
  const seen=[...document.images].filter(i=>{const r=i.getBoundingClientRect();return r.width&&r.bottom>=0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth});
  await Promise.all(seen.map(i=>i.decode().catch(()=>{})));
  return {overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),broken:[...document.images].filter(i=>(i.complete||seen.includes(i))&&i.getAttribute('src')&&!i.naturalWidth).length,images:seen.length};
 });
 check('Health · '+label,!state.overflow&&!state.broken,state);
}
const ids=sel=>ev(s=>[...document.querySelectorAll(s)].map(x=>x.dataset.coin),sel);
const head='.p-picks [data-testid="coin-card"]', hIds=()=>ids(head);
const modes=['.p-picks','.m-table','.m-blocks'];
async function mode(n){await tap('display',n);await locator(modes[n]).waitFor()}
const fold=async who=>{
 if(!phone)return;
 const r=await ev(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),a=q('.w-youb .w-btn--main'),nav=q('.w-tabs').top;
 return {y:scrollY,top:a.top,bottom:a.bottom,nav,redVisible:Math.max(0,Math.min(nav,a.bottom)-a.top),text:document.querySelector('.w-youb .w-btn--main').innerText}});
 check('Fund button at y=0 · '+who,r.y===0&&r.text.includes('Check out')&&(r.top>=r.nav||r.bottom<=r.nav),r);
 await ev(()=>document.querySelector('.w-youb .w-btn--main').scrollIntoView({block:'center'}));await wait(150);
 const visible=await ev(()=>{const btn=document.querySelector('.w-youb .w-btn--main'),r=btn.getBoundingClientRect();return r.bottom<document.querySelector('.w-tabs').getBoundingClientRect().top&&r.top>document.querySelector('.w-head').getBoundingClientRect().bottom&&btn.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))});
 check('Fund button reached by scrolling · '+who,visible);
 await ev(()=>scrollTo(0,0));await wait(140);
};
try{
 await visit('');await locator(head).waitFor();
 const cold=await hIds();check('Initial Home · five ranked cards',cold.length===5,cold);
 check('Cold tiles omit history',!await p.locator('[data-k="home:keep"]').count()&&!/Keep shopping|The coins you look at wait here/.test(await p.locator('#main').innerText()));
 check('Shopper copy without override',await locator('.p-picks').getAttribute('aria-label')==='Breakouts today'&&!/Store picks|By score/.test(await p.locator('#main').innerText()));
 check('First visible tile matches score leader',await ev(()=>Math.abs(parseFloat(getComputedStyle(document.querySelector('.p-picks')).paddingLeft)+document.querySelector('.p-picks').getBoundingClientRect().left-document.querySelector('.p-picks article').getBoundingClientRect().left)<2));
 if(phone){
  const geom=await ev(()=>{const el=document.querySelector('.p-picks'),cards=[...el.children].map(e=>e.getBoundingClientRect());return {peek:innerWidth-cards[2].left,secondRight:cards[1].right,w:cards[0].width,addFits:[...el.querySelectorAll('.w-add')].every(b=>b.scrollWidth<=b.clientWidth&&b.offsetHeight>=44)}});
  check('Home third-card cue and add buttons',geom.peek>=28&&geom.peek<=36&&geom.secondRight<width&&geom.addFits,geom);
  await ev(()=>{const rail=document.querySelector('.p-picks');rail.scrollTo({left:rail.scrollWidth,behavior:'instant'})});await wait(100);
  check('Home can reach the fifth full tile',await ev(()=>document.querySelector('.p-picks article:last-child').getBoundingClientRect().right<=innerWidth));
  await ev(()=>document.querySelector('.p-picks').scrollTo({left:0,behavior:'instant'}));await wait(100);
 }
 await snapshot('01-home');await health('initial Home');
 for(const [q,method] of [['eth','Escape'],['xrp','erase'],['eth','clear']]){
  await p.locator('#find').click();await p.locator('#find').fill(q);
  await locator('#find-box .w-find__row').waitFor();
  check(q+' first',await locator('#find-box .w-find__row').getAttribute('data-coin')===(q==='eth'?'ethereum':'ripple'));
  if(method==='Escape')await p.keyboard.press('Escape');else if(method==='erase'){await p.locator('#find').press('ControlOrMeta+a');await p.keyboard.press('Backspace')}else await tap('find.clear');
  await wait(80);
  const free=await ev(()=>!W.S.find&&!W.S.over&&!document.querySelector('#over .w-over,#find-box')&&document.querySelector('#find').value===''&&document.querySelector('#find').getAttribute('aria-expanded')==='false'&&['.wallet-choice','.w-lolchip','.w-cartbtn'].every(s=>{let el=document.querySelector(s),r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}));
  check('Unblocked header after '+method,free);
  await tap('demo.people');await locator('.w-people').waitFor();await p.keyboard.press('Escape');
 }
 await mode(1);await snapshot('22-first-table');await mode(2);await snapshot('23-first-blocks');await mode(0);
 const coins=await ev(()=>W.coins.slice(0,732)),byId=Object.fromEntries(coins.map(c=>[c.id,c])),keys=await ev(()=>['home',...Object.keys(WMarket.rules)]);
 check('Catalogue and page counts',coins.length===732&&keys.length===24,[coins.length,keys.length]);
 await locator('#find').fill('spacex');await locator('#find-box .w-find__row').waitFor();
 const found=await ids('#find-box .w-find__row');
 const listings=coins.filter(c=>c.stock&&/^spacex/i.test(c.name)).map(c=>c.id);
 check('Search retains all SpaceX wrappers',listings.length===6&&listings.every(id=>found.includes(id)),found);
 await snapshot('25-issuers');await p.keyboard.press('Escape');
 await visit('coin/bitcoin');await visit('');await p.reload();await locator('[data-k="home:keep"]').waitFor();
 await ev(()=>document.querySelector('[data-k="home:keep"]').scrollIntoView({block:'center'}));await wait(180);
 check('Returning visitor · BTC in tiles after reload',!!await p.locator('[data-k="home:keep"] [data-coin=bitcoin]').count());await snapshot('21-returning');await mode(1);
 check('Previously seen BTC persists in table',await p.locator('[data-k="home:keep"]').count()===1&&await ev(()=>W.S.recent.includes('bitcoin')));
 await mode(0);await as('buyer');await list();check('Add toast present before routing',!!await locator('.w-tray__new').count());await visit('checkout');await locator('.w-cobar [data-testid="pay"],.w-slip [data-testid="pay"]').waitFor();
 const bar=await ev(()=>{const q=s=>document.querySelector(s),b=q('.w-cobar').getBoundingClientRect(),t=q('.w-tray--note')?.getBoundingClientRect();return {focusInset:getComputedStyle(q('.wl')).scrollPaddingBottom,gap:t?b.top-t.bottom:null,h:b.height,label:q('.w-cobar [data-testid=pay]').textContent.trim(),matching:q('.w-slip [data-testid=pay]').textContent.trim(),reward:q('.w-cobar small').textContent.trim(),padding:getComputedStyle(q('#main')).paddingBottom}});
 check('Live buyer total and fractional rebate',bar.label===bar.matching&&bar.label==='Check & Buy · $153.75'&&bar.reward.includes('56.25'),bar);
 check('Entry cleared add toast',bar.gap===null&&await ev(()=>!document.querySelector('.w-tray')&&!W.S.fresh));
 if(phone)check('Sticky button & scroll padding',bar.h>0&&bar.padding==='156px'&&bar.focusInset==='156px',bar);
 await health('Checkout');
 await snapshot('27-checkout');
 await ev(()=>document.querySelector('#sellgate').scrollIntoView({block:'center'}));await wait(80);
 if(phone){
  const g=await ev(()=>{const q=s=>document.querySelector(s).getBoundingClientRect(),bar=q('.w-cobar').top;return {disclosure:bar-q('#sellgate b').bottom,header:q('#sellgate b').top-q('.w-head').bottom,scrollport:bar-q('.wl').bottom}});
  check('All disclosures clear fixed chrome',Object.values(g).every(n=>n>0),g);
 }
 await snapshot('27-checkout-check');
 if(phone){
  await ev(()=>document.querySelector('#ck-1').closest('section').querySelector('.m-more summary').scrollIntoView({block:'center'}));await wait(100);
  const positions=await ev(()=>{const e=document.querySelector('#ck-1').closest('section').querySelector('.m-more summary'),r=e.getBoundingClientRect(),q=s=>document.querySelector(s).getBoundingClientRect();return {visible:e.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)),text:e.textContent,gap:q('.w-cobar').top-r.bottom,header:r.top-q('.w-head').bottom}});
  check('Funding selector remains clickable',positions.text.startsWith('Choose a balance for each coin')&&positions.visible&&positions.gap>0&&positions.header>0,positions);
  await ev(()=>document.querySelector('.w-slip__paper').scrollIntoView({block:'end'}));await wait(120);
  const lastBill=await ev(()=>{const q=s=>document.querySelector(s).getBoundingClientRect();return {above:q('.w-cobar').top-q('.w-slip__paper').bottom,visible:q('.w-slip__paper').bottom-q('.w-head').bottom}});
  check('Last line of bill is visible above sticky Buy',lastBill.above>0&&lastBill.visible>0,lastBill);
  await snapshot('27-checkout-bill');
  await ev(()=>{const pane=document.querySelector('.wl');pane.scrollTop=pane.scrollHeight});await wait(120);
  const max=await ev(()=>{const pane=document.querySelector('.wl'),q=s=>document.querySelector(s).getBoundingClientRect();return {toEnd:pane.scrollHeight-pane.clientHeight-pane.scrollTop,scrollport:q('.w-cobar').top-q('.wl').bottom,bill:q('.w-cobar').top-q('.w-slip__paper').bottom}});
  check('Bottom of bill clears sticky bar at max scroll',Math.abs(max.toEnd)<=1&&max.scrollport>0&&max.bill>0,max);
  await snapshot('27-checkout-end');
 }
 await click('.m-more[data-k=sources] summary');
 const src=locator('.m-source:nth-of-type(2) select');await src.selectOption('usdc-base');await wait(260);
 const changed=await ev(()=>[...document.querySelectorAll('[data-testid=pay]')].map(c=>c.textContent.trim()));
 check('Funding change reprices both buttons',changed.length===2&&changed[0]===changed[1]&&changed[0]!==bar.label&&changed[0].includes('Check & Buy'),changed);
 await visit('portfolio');await locator('.w-lolbox').waitFor();await wait(220);await fold('buyer');await snapshot('28-portfolio-buyer');
 await visit('');await as('holder');if(!await ev(()=>W.S.cart.length))await list();await visit('portfolio');await locator('.w-lolbox').waitFor();await wait(180);
 await p.locator('.w-tray__new').waitFor({state:'hidden',timeout:8500});
 const dock=await ev(()=>{const q=s=>document.querySelector(s).getBoundingClientRect();return {tray:document.querySelector('.w-tray')?q('.w-tray').top:null,nav:q('.w-tabs').top,card:q('.w-lolbox').bottom,pane:q('.wl').bottom,padding:getComputedStyle(document.querySelector('#main')).paddingBottom}});
 check('Portfolio keeps original three allocations',await ev(()=>W.S.cart.map(c=>c.usd).join()==='100,25,25'));
 await health('Portfolio');
 if(phone)check('Tray suppressed, full allocation visible and header badge retained',dock.tray===null&&dock.card<=dock.nav&&/3/.test(await locator('.w-cartbtn').innerText()),dock);
 else check('Portfolio padding and intact LOL card',dock.padding==='96px'&&dock.tray>dock.pane&&dock.pane>=dock.card,dock);
 await fold('holder');await snapshot('28-portfolio-cart');await ev(()=>[...document.querySelectorAll('.w-tree')].find(el=>el.offsetHeight).scrollIntoView({block:'center'}));await wait(130);
 const tree=await ev(()=>[...document.querySelectorAll('.w-tree')].find(el=>el.offsetHeight).getBoundingClientRect().bottom);
 check('Treemap clears bottom controls',tree<(phone?dock.nav:dock.tray),{tree,...dock});await snapshot('29-treemap-cart');
 await click(phone?'.w-cartbtn':'.w-tray__open');check('Portfolio cart shortcut works',await ev(()=>!!W.S.over||W.S.route.name==='cart'));
 await p.keyboard.press('Escape');await visit('');await as('trouble');await visit('checkout');await wait(220);await health('Trouble checkout');
 check('Trouble wallet automatically uses a funded balance',await ev(()=>WP.canPay(W.S.pay)),await ev(()=>W.S.pay));
 await tap('co.pay','usdc-solana');
 check('Limited wallet recovery',/See what is missing/.test(await locator(phone?'.w-cobar':'.w-slip').innerText()),await locator(phone?'.w-cobar':'.w-slip').innerText());
 const entry=async()=>ev(()=>document.body.hasAttribute('data-docked')?document.querySelector('.wl').scrollTop:scrollY);
 check('Wallet change starts checkout at the top',await entry()===0,await entry());
 await snapshot('29-trouble');
 await click('#fix [data-act="co.pay"]');check('Suggested balance repairs shortage',await ev(()=>WP.canPay(W.S.pay)&&!document.getElementById('fix')));
 await ev(()=>document.querySelector('.w-foot').scrollIntoView({block:'end'}));await wait(100);
 await visit('');await as('buyer');
 await locator('#find').click();await locator('#find').fill('sol 100, eth, wif 25, link 25');await tap('find.list');
 await p.waitForFunction(()=>W.S.cart.length===4);await visit('checkout');await locator('.w-cobar [data-testid="pay"],.w-slip [data-testid="pay"]').waitFor();await wait(160);
 const bill=await locator(phone?'.w-cobar':'.w-slip').innerText();
 check('Changed order starts at the top with the four-coin total',await entry()===0&&bill.includes('181.64')&&bill.includes('62.5 LOL'),{bill,y:await entry()});
 await health('Four-coin checkout');await snapshot('32-checkout-four');
 await visit('cart');await locator('.w-cl').waitFor();
 await tap('drop','chainlink');
 const undo=await ev(()=>{const a=document.querySelector('.w-tray--note'),b=document.querySelector('.w-cobar');return b.offsetWidth?b.getBoundingClientRect().top-a.getBoundingClientRect().bottom:100});
 check('Undo and the cart bar are distinct',undo>0,undo);await snapshot('33-cart-undo');await tap('undo');
 check('Undo restores the order',await ev(()=>W.S.cart.length===4&&Math.round(WP.order().total)===18164&&WP.order().lol===62.5));
 await tap('drop','chainlink');await visit('cart');await locator('.w-cl').waitFor();await snapshot('34-cart');
 await click(phone?'.w-cobar a[href="#/checkout"]':'main a[href="#/checkout"]');await locator('#sellgate').waitFor();
 check('No practice controls in checkout',await ev(()=>!document.querySelector('main .practice-check, main [data-act="demo.check"], main [data-act="co.scenario"]')));
 for(const scenario of [0,1,2]){
   await tap('demo.people');await tap('demo.check',scenario);
   check('Demo selected '+scenario,await ev(v=>W.S.gateCase===v&&document.querySelector('.practice-check [aria-pressed=true]').dataset.a==v,scenario));
   await snapshot('35-demo-'+scenario);await p.keyboard.press('Escape');await wait(200);
   await click('[data-testid=pay]');await locator('#sellgate').waitFor();
   if(scenario===1){
    await locator('#sellgate [data-act="co.sign"]').waitFor();
    check('A timeout blocks signing until retry',await ev(()=>!document.querySelector('#over [data-act="sig.next"]')&&document.querySelector('#sellgate').innerText.includes('Couldn’t check')));
    await snapshot('36-timeout');await click('#sellgate [data-act="co.sign"]');
   }
   if(scenario===2){
    await locator('#sellgate [data-act="co.removeFail"]').waitFor();
    check('A failure blocks signing',await ev(()=>!document.querySelector('#over [data-act="sig.next"]')&&/rejected/.test(document.querySelector('#sellgate').innerText)));
    await tap('co.failure');check('Blocked order points to removal',await ev(()=>document.activeElement.dataset.act==='co.removeFail'));await snapshot('36-failed');await tap('co.removeFail');
    check('Only failed SOL removed, other lines retained',await ev(()=>W.S.declines.solana&&W.S.cart.map(c=>c.id).join()==='ethereum,dogwifcoin'&&W.S.gateCase===0));
   }else{
    await locator('#over [data-act="sig.next"]').waitFor();
    check('Signing preview after '+(scenario?'retry':'pass'),await ev(()=>/passed/i.test(document.querySelector('#sellgate').innerText)));
    await snapshot('36-ready-'+scenario);await p.keyboard.press('Escape');await wait(270);
   }
 }
 await visit('coin/floki');await locator('.w-rule7').waitFor();check('FLOKI rules exclude samples',/3 passed · 1 failed · 3 not checked/.test(await locator('.w-rule7').innerText()));
 await ev(()=>document.querySelector('.w-rule7').scrollIntoView({block:'center'}));await snapshot('37-floki');
 await visit('coin/arbitrum');await locator('.w-depth').waitFor();await ev(()=>document.querySelector('.w-depth').scrollIntoView({block:'center'}));await snapshot('38-arb');
 await visit('');await tap('demo.people');await tap('demo.reset');await wait(360);
 check('Reset clears practice state',await ev(()=>!W.S.gateCase&&!W.S.cart.length&&!W.S.wallet&&!Object.keys(W.S.declines).length));
 await tap('demo.people');await tap('demo.check',1);await tap('who','buyer');
 check('Scenario can be picked before funding',await ev(()=>W.S.gateCase===1));
 await tap('demo.people');await tap('demo.check',0);await p.keyboard.press('Escape');await wait(150);
 await visit('');await tap('demo.people');await click('[data-k=who-trouble] summary');await tap('demo.try','trouble:poor');await locator('#fix').waitFor();
 check('Deliberate shortage example stays short',await ev(()=>!WP.canPay(W.S.pay)&&W.S.pay==='usdc-solana'&&document.querySelector('#fix').innerText.includes('not enough')));
 await health('Demo shortage');

}catch(e){errors.push(e.stack.slice(0,720))}
await browser.close();
const fail=checks.filter(c=>!c.pass);console.log(name,checks.length,'checks',fail.length,'failed',errors);
fs.writeFileSync('../../evidence/checks/shopper-'+name+'.json',JSON.stringify({width,height,theme,checks,errors,pages},null,1));
if(errors.length||fail.length)process.exitCode=1;
