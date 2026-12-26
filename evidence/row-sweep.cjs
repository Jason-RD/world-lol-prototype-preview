// A real document pass separate from A80's programmatic catalogue sweep.
const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),{chromium}=require(require.resolve('playwright',{paths:[root+'/source']}));
(async()=>{
 const browser=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
 const rows=['viewport,theme,page,window,rows,first_signal,first_items,hydrated_first_and_last,overflow'];
 const cats=require(root+'/ai-formula/snapshot.json').cats.concat('ptoks');
 for(const [width,height,theme] of [[390,664,'light'],[390,664,'dark'],[1440,900,'light'],[1440,900,'dark']]){
  const p=await browser.newPage({viewport:{width,height},isMobile:width<720,hasTouch:width<720,colorScheme:theme,offline:true,reducedMotion:'reduce'});
  p.setDefaultTimeout(8000);const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto(pathToFileURL(root+'/pages/home/'+(width<720?'phone':'desktop')+'.html').href+'#/');
  await p.waitForFunction(()=>window.SH&&window.P13);
  for(const k of cats){
   if(typeof p.requestGC==="function")await p.requestGC();
   await p.evaluate(page=>location.hash='#/'+(page==='home'?'':page==='ptoks'?'perps/tokens':'c/'+page),k);
   const s='wl-signals[data-page="'+k+'"]';
   const target=p.locator(s);
   await target.waitFor({state:'attached'});
   await target.evaluate(x=>x.scrollIntoView({behavior:'instant'}));
   await target.locator('.f-loaded').first().waitFor();
   for(const w of ['memes','solana-memes'].includes(k)?['5m','15m','1h','6h','24h','7d','30d']:['1h','24h','7d','30d']){
    const data=await target.evaluate((el,w)=>{
     el.querySelector('[data-win="'+w+'"]').click();
     const all=[...el.querySelectorAll('.f-row')],first=all[0];
     all.at(-1).scrollIntoView({block:'center',behavior:'instant'});
     return [all.length,first.dataset.row,first.querySelectorAll('.p-card,.f-nav,.l4-quarter').length]
    },w);
    await p.waitForFunction(sel=>document.querySelector(sel+' .f-row:last-child.f-loaded .f-content article'),s);
    const extra=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    assert(data[0]>=20&&data[2]>=3&&extra<=1,[k,w,data,extra].join(' '));
    rows.push([width+'x'+height,theme,k,w,...data,true,extra].join(','))
   }
  }
  assert.deepEqual(errors,[]);console.log(width+'x'+height,theme,'25 pages including short windows');await p.close()
 }
 fs.writeFileSync(root+'/evidence/checks/row-sweep.csv',rows.join('\n')+'\n');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
