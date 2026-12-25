// Supplement to A95–97. Verify the visible orders against the benchmark’s inputs.
const path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),{chromium}=require(require.resolve('playwright',{paths:[root+'/source']}));
const exposures=require('../ai-formula/exposures.json');
(async()=>{
 const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
 const rows=['theme,id,tag,visible_y,header_px,header_pct,shelf_3_lead,shelf_4_lead'];
 for(const theme of ['light','dark']){
  const p=await b.newPage({viewport:{width:390,height:664},isMobile:true,hasTouch:true,colorScheme:theme,reducedMotion:'reduce',offline:true});
  p.setDefaultTimeout(8500);
  await p.goto(pathToFileURL(root+'/pages/home/phone.html').href);
  await p.waitForFunction(()=>window.P13&&window.SH);await p.waitForTimeout(450);
  for(const x of exposures){
   if(x.id!=='new'){
     await p.locator('.wallet-choice').first().tap();
     await p.locator('.pw-item [data-a="'+x.id+'"]').tap();
     await p.waitForFunction(id=>W.S.who===id&&!W.S.over,x.id)
   }
   await p.waitForFunction(()=>document.querySelector('.w-row--ptoks .s-token')&&document.querySelector('.w-row--trios .s-box'));
   await p.waitForTimeout(210);
   const r=await p.evaluate(()=>{
    const g=s=>document.querySelector(s),el=g('.tag15'),box=el?.getBoundingClientRect();
    const tag=el?.innerText||'Guest',y=box?.top||0,h=g('.w-head').offsetHeight;
    const lead=W.byId[g('.w-row--ptoks .s-token').dataset.coin].sym;
    const three=JSON.parse(g('.w-row--trios .s-box [data-act=trio]').dataset.a).map(x=>W.byId[x.id].sym);
    return {tag,y,h,share:h*100/innerHeight,lead,three,vis:!!el?.contains(document.elementFromPoint(box.x+8,box.y+8))}
   });
   console.log(theme,x.id,r.tag,r.lead,...r.three);
   assert.equal(r.vis,x.id!=='new');assert(r.share<=20);assert.equal(r.lead,x.lead);assert.deepEqual(r.three,x.packs[0]);
   rows.push([theme,x.id,r.tag,r.y,r.h,r.share.toFixed(2),r.lead,r.three.join(' ')].join(','))
  }
  await p.close()
 }
 fs.writeFileSync(root+'/evidence/checks/first-screen.csv',rows.join('\n')+'\n')
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
