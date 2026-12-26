// Verify equal, legible historical controls and dollar-for-dollar reconciliation
// with an existing cart and insufficient native gas in the Demo wallet.
const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('fs'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),{chromium}=require(require.resolve('playwright',{paths:[root+'/source']}));
const wallet=require('../../source/gen/intel16.json').wallets.find(x=>x.walletId==='multi-token-rotator');
async function check(width,theme){
 const k=width+'-'+theme,phone=width===390;
 const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/tmp/chromium',args:['--disable-gpu','--no-zygote','--single-process']});
 try{
 const p=await browser.newPage({viewport:{width,height:phone?664:900},isMobile:phone,hasTouch:phone,offline:true,reducedMotion:'reduce',colorScheme:theme});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(5500);
 const el=s=>p.locator(s).first(),tap=s=>el(s)[phone?'tap':'click']();
 await p.goto(pathToFileURL(path.join(root,'pages/home/'+(phone?'phone':'desktop')+'.html')).href+'#/perps/tokens/VOL');
 await el('.windows19').waitFor();await p.evaluate(()=>document.fonts.ready);
 const a=await p.locator('.windows19 button').evaluateAll(bs=>bs.map(b=>{
  const r=document.createRange();r.selectNode(b.firstChild);
  return [b.ariaPressed,b.offsetWidth,b.firstChild.textContent,r.getBoundingClientRect().bottom,b.querySelector('b').getBoundingClientRect().top,b.scrollWidth-b.offsetWidth]
 }));
 assert.equal(a.length,4);assert.equal(a[0][0],'true');assert.deepEqual(a.map(x=>x[2]),['24H','7D','30D','Sep 30']);
 assert(a.every(x=>Math.abs(a[0][1]-x[1])<=1&&x[3]<=x[4]&&x[5]<=1),JSON.stringify(a));
 await el('.sim-report').screenshot({path:path.join(__dirname,k+'-sim.png')});
 await tap('.wallet-choice');await tap('[data-act=who][data-a=buyer]');await p.waitForFunction(()=>W.S.who==='buyer'&&!W.S.over);
 await p.evaluate(r=>{
  // Force the D32 reserve case before navigating. Keep stable funding available.
  W.S.wallet.money=W.S.wallet.money.filter(x=>!['ethereum','solana','binancecoin','hyperliquid'].includes(x.id));
  W.S.cart=[{id:'chainlink',usd:25}];location.hash=r+'?from=ONDO'
 },wallet.route);
 const btn=el('.ip-pack button');await btn.waitFor();await p.waitForTimeout(450);
 const offer=await el('.ip-pack').innerText();
 assert.match(offer,/stays in your wallet/);assert.match(offer,/Includes your current cart/);
 await tap('.ip-pack button');await p.waitForFunction(()=>W.S.cart.length===4);
 await p.evaluate(()=>location.hash='#/checkout');await el('.tx-map').waitFor();
 const [all,held,n]=await p.evaluate(()=>{const q=WP.order();return [W.cents(q.total),W.cents(q.keep),q.coins]});
 assert.equal(n,12500);assert(offer.includes('Cart total '+all)&&offer.includes(held+' stays in your wallet'),offer+' vs '+all+'/'+held);
 assert.deepEqual(errors,[]);console.log(k, 'PASS four windows and merged bill',all,'including',held,'reserve')
 }finally{await browser.close()}
}
(async()=>{for(const width of [390,1440])for(const theme of ['light','dark'])if(!process.env.ONLY||process.env.ONLY===width+'-'+theme)await check(width,theme)})().catch(e=>{console.error(e);process.exit(1)})
