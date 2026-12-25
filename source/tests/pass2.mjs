// Run inside tests/ with Playwright and Chromium. Uses the official file:// wrappers at real viewport widths.
import {chromium} from 'playwright';import fs from 'node:fs';import {pathToFileURL} from 'node:url';import path from 'node:path';
const [mode='all',size='1440',theme='light']=process.argv.slice(2);
const root=path.resolve('../..'), dir=root+'/screenshots/'+size+'-'+theme,report=root+'/evidence/checks/pass2-'+mode+'-'+size+'-'+theme+'.json', url=pathToFileURL(path.resolve(root,'pages/home',+size===390?'phone.html':'desktop.html')).href;
fs.mkdirSync(dir,{recursive:true});const b=await chromium.launch(),p=await b.newPage({viewport:{width:+size,height:+size===390?844:900},reducedMotion:'reduce',colorScheme:theme}),checks=[],errors=[];
p.setDefaultTimeout(8500);p.on('pageerror',e=>errors.push(e.stack?.slice(0,350)||String(e)));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,180))});p.on('requestfailed',r=>errors.push(r.url().split('/').slice(-2).join('/')));
const e=(fn,arg)=>p.evaluate(fn,arg),wait=ms=>p.waitForTimeout(ms),loc=s=>p.locator(s).filter({visible:true}).first(),act=(name,arg)=>'[data-act="'+name+'"]'+(arg==null?'':'[data-a="'+arg+'"]'),click=async s=>{await loc(s).click();await wait(140)},tap=(a,v)=>click(act(a,v)),check=(title,v,msg)=>{checks.push([title,!!v,msg]);if(!v)throw Error(title+' '+msg)},text=async(s='#main')=>loc(s).innerText(),snap=async(name,sel)=>{
await wait(220);await e(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images).filter(x=>x.loading!=='lazy').map(x=>x.decode().catch(()=>{})))});
const w=await e(()=>document.documentElement.scrollWidth);check('width '+name,w<=+size,w);
if(mode!=='check'){if(sel)await loc(sel).screenshot({path:dir+'/'+name+'.png'});else await p.screenshot({path:dir+'/'+name+'.png'})}};
const go=async route=>{await p.goto(url+'#/'+route);await p.waitForFunction(r=>W.S.route.name===(r==='perps/tokens'?'ptoks':r.split(/[/?]/)[0]||'home'),route);await wait(280);await e(()=>scrollTo({top:0,behavior:'instant'}))};
const who=async a=>{await tap('demo.people');await click('#over '+act('who',a));check('persona '+a,(await e(()=>W.S.who))===a)};
const display=async a=>{await tap('display',a);await p.waitForFunction(n=>W.S.display===n,a)};
const list=async()=>{const f=loc('#find');await f.click();await f.fill('sol 100, eth, wif 25');await wait(220);await f.press('Enter');await wait(300);
check('typed list',(await e(()=>W.S.cart.map(x=>x.usd).join(',')))==='100,25,25')};
async function sign(){
 await loc('#over [data-act="sig.next"]').waitFor();
 let n=0;for(let i=0;i<35;i++){let done=await e(()=>W.S.route.name!=='checkout');if(done)break;
 let l=loc('#over [data-act="sig.next"]:enabled,#over [data-act="sig.yes"]:enabled');if(await l.count()){let a=await l.getAttribute('data-act');if(a==='sig.yes')n++;await l.click({timeout:2400})}
 await wait(350)}
 await wait(900);check('signatures → order',n>0&&await e(()=>W.S.route.name!=='checkout'),n);
 await p.waitForFunction(()=>document.querySelector('#main h1')?.innerText.includes('all in your wallet'),null,{timeout:20000});
 check('all three deliveries settled',(await text()).match(/landed on/g)?.length===3,(await text()).slice(0,390));
 check('receipt reward',(await text()).includes('56.25'),(await text()).slice(0,120))
}
async function plan(){
 await go('checkout');await loc('.m-change').waitFor();
 await click('.m-more[data-k="sources"] summary');
 const s=loc('.m-source:nth-of-type(2) select');const opts=await s.locator('option').evaluateAll(l=>l.map(a=>a.value));let k=opts.find(a=>a==='usdc-base')||opts.find(a=>a.includes('base'));
 await s.selectOption(k);await wait(300);let plan=await e(()=>W.S.payPlan);
 check('funding split',new Set(Object.values(plan)).size>=2&&Object.values(plan).includes(k),JSON.stringify(plan));check('preview fractional',/56\.25/.test(await text('.m-change')));
 await e(()=>scrollTo({top:0,behavior:'instant'}));await snap('05b-funding');
 await e(()=>document.querySelector('.m-change').scrollIntoView({block:'center',behavior:'instant'}));await snap('05-checkout');await snap('05a-portfolio-delta','.m-change');
}
try{
await p.goto(url);await p.waitForFunction(()=>document.documentElement.dataset.ready);await wait(520);
if(mode!=='pay'){
await snap('01-home'); await tap('pulse','home:1');check('7d switch',await p.locator('.p-picks>article[data-span=w]').count()===5);await tap('pulse','home:0');
await go('c/memes');await snap('02-memes');await tap('pulse','memes:1');check('1h memes',await e(()=>W.S.times.memes===1));
await go('');await display(1);await snap('03-table');await p.reload();await loc('.m-table').waitFor();check('persistent full table',await e(()=>W.S.display===1));await tap('mx','sort|vol');check('sort by volume',await e(()=>W.S.market.home.sort==='vol'));await tap('mx','reset|');
await display(2);await snap('04-mini');await go('search?q=eth');check('mini ETH first',await e(()=>document.querySelector('.m-block')?.dataset.coin==='ethereum'));await display(1);
await go('search?q=xrp');check('table XRP first',await e(()=>document.querySelector('.m-table tbody tr')?.dataset.coin==='ripple'));await display(0);
await go('');}
await who('buyer');await list();await go('coin/aave');await tap('direct');await loc('[data-act=resumeCart]').waitFor();
check('Buy Now isolated',await e(()=>W.S.cart.length===1&&W.S.cart[0].id==='aave'));await tap('resumeCart');check('earlier cart restored',await e(()=>W.S.cart.length===3));await plan();
if(!await loc('[data-act="co.sign"]').count())console.log((await text()).slice(-1350));await tap('demo.people');await tap('demo.check','1');await p.keyboard.press('Escape');await p.waitForTimeout(180);await tap('co.sign');await loc('#sellgate [data-act="co.sign"]').waitFor();check('unread → retry',(await text('#sellgate')).includes('Couldn’t check'));
await click('#sellgate [data-act="co.sign"]');await sign();await e(()=>scrollTo(0,0));await snap('07-receipt');await who('holder');await go('portfolio');check('same wallet valuation',await e(()=>Number(document.querySelector('.balance-number').innerText.replace(/[^0-9.]/g,''))===Math.round(W.walletSum()*100)/100 && !/open P&L|[+-]\d+\.\d+% (24H|7D)/i.test(document.querySelector('main').innerText)));await snap('06-portfolio');await tap('pf.split','coins');check('coin allocation selected',await e(()=>document.querySelector('[data-act="pf.split"][data-a="coins"]').ariaPressed==='true'));await snap('06a-asset-allocation');
if(mode!=='pay'){
 for(const [r,n] of [['research','08-market-share'],['research/pairs','09-pairs'],['research/scan','10-improving'],['research/winners','11-winners'],['research/rank','12-rank'],['launch','13-launch'],['guide','14-guides'],['ledger','15-ledger'],['coin/1inch','16-1inch'],['perps','17-perps'],['perps/tokens','18-ensemble']]){await go(r);await snap(n);check('content '+r,(await text()).length>115)}
}
if(mode!=='shots'){
await go('');await who('buyer');await list();await go('checkout');await tap('demo.people');await tap('demo.check','2');await p.keyboard.press('Escape');await p.waitForTimeout(180);await tap('co.sign');await loc('[data-act="co.removeFail"]').waitFor();check('red reason',/rejected/.test(await text('#sellgate')));await tap('co.removeFail');check('drop failed leg only',await e(()=>W.S.cart.length===2&&W.S.declines.solana));await go('coin/solana');check('failed offer blocked',!await loc('[data-act="coin.add"]').count());
await go('');await who('holder');await who('buyer');let id=await e(()=>{let a=W.coins.filter(c=>c.on&&c.sale&&!c.stock&&!c.hp&&!c.fails&&!c.pegged&&W.maxOf(c)>=250).sort((a,b)=>a.pool-b.pool);W.S.cart=a.slice(1,21).map(c=>({id:c.id,usd:5}));return a[0].id});
await go('coin/'+id);await loc('[data-in="coin.type"]').fill('250');await wait(300);let q=(await text('.w-buy__q')).replace(/\s+/g,' '),num=s=>Number(s?.replaceAll(',','')),got=num(q.match(/about ([\d,.]+)/)?.[1]),least=num(q.match(/At least.*?([\d,.]+) [A-Z0-9]/)?.[1]),plain=await e(i=>250/W.byId[i].px,id);check('D2b: net quote',least<got&&got<plain*.998,[got,least,plain,q.slice(0,130)]);await tap('coin.add');check('E6: 20 lines',await e(()=>W.S.cart.length===20&&W.S.fresh?.note?.includes('20')));
}
check('no browser errors',!errors.length,errors);console.log('passed',checks.length)
}catch(err){let last=await e(()=>[location.hash,W.S.who,document.querySelector('#over').innerText.slice(0,180),document.querySelector('#main').innerText.slice(0,280)]).catch(()=>{});errors.push([err.message.slice(0,300),err.stack.slice(-190),last]);console.log(JSON.stringify(errors).slice(-960));process.exitCode=1}
finally{fs.writeFileSync(report,JSON.stringify({mode,size,theme,checks,errors},null,1));await b.close()}
