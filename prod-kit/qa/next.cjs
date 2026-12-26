const {chromium}=require('playwright'),{spawn}=require('node:child_process'),assert=require('node:assert/strict');
(async()=>{
 const port=process.env.TEST_PORT||'4386',url='http://127.0.0.1:'+port;
 const srv=spawn(process.execPath,['node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p',port],{stdio:'inherit',env:{...process.env,NEXT_TELEMETRY_DISABLED:'1'}});
 let b;
 try{
  b=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined});
  for(let n=0;n<80;n++){if(await fetch(url).then(r=>r.ok).catch(()=>false))break;await new Promise(ok=>setTimeout(ok,150))}
  const raw=require('../source/gen/coins.json');let windows=0,min=Infinity;
  for(const slug of [...raw.slugs,...raw.chains]){
   const list=['memes','solana-memes'].includes(slug)?['5m','15m','1h','6h','24h','7d','30d']:['1h','1d','7d','30d'];
   for(const w of list){
    const res=await fetch(url+'/api/category/'+slug+'?window='+w);
    assert.equal(res.status,200,slug+' '+w);const j=await res.json();assert.ok(j.rows.length>=20,slug+' '+w);
    const eligible=new Set(j.assets.map(c=>c.id));for(const row of j.rows){
     assert.ok(row.items.length>=3&&row.items.every(x=>eligible.has(x.id)&&Number.isFinite(x.signal)));
     if(row.id==='spike')assert.ok(row.items.every(x=>x.pace>=1.5&&(w!=='1h'||x.volume>=10000)))
    }
    min=Math.min(min,j.rows.length);windows++;
   }
  }
  console.log('Category API',windows,'windows, minimum',min,'rows');assert.equal(windows,98);
  for(const route of ['/api/category/bogus','/api/category/ai?window=2h'])assert.equal((await fetch(url+route)).status,404);
  assert.ok([503,401].includes((await fetch(url+'/api/quote',{method:'POST'})).status));
  for(const w of [390,1440]){
   const p=await b.newPage({viewport:{width:w,height:w===390?664:900}});p.setDefaultTimeout(12000);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto(url+'/category/defi');const frame=p.frameLocator('iframe');await frame.locator('.p-picks').first().waitFor();
   await frame.locator('.p-picks [data-testid=cart-add]').first().click();await frame.locator('.notice').first().waitFor();
   await p.goto(url+'/checkout');await frame.locator('.tx-map').first().waitFor();
   assert.deepEqual(errors,[]);console.log('Next.js category to checkout',w,'OK');await p.close()
  }
 }finally{await b?.close();srv.kill()}
})().catch(e=>{console.error(e);process.exitCode=1})
