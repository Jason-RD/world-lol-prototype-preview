// node verify.mjs PATCHED_ROOT OUTPUT [--static]
// Uses the rendered store. No signing, account calls or trade actions.
import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const [root,out='results',mode]=process.argv.slice(2);
const live=mode!=='--static';
const url=pathToFileURL(fs.realpathSync(path.join(root,'store',live?'index.html':'home.html'))).href;
fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:process.env.SINGLE_PROCESS?['--single-process','--no-zygote','--disable-gpu','--disable-dev-shm-usage']:[]});
const data={mode:live?'app':'prerender',pages:[],errors:[],engine:browser.version()};
const save=()=>fs.writeFileSync(path.join(out,data.mode+'.json'),JSON.stringify(data,null,2)+'\n');
const ratio=(a,b)=>{
 const lum=x=>x.match(/\d+/g).slice(0,3).reduce((t,n,i)=>{
  const u=Number(n)/255;
  return t+[.2126,.7152,.0722][i]*(u<=.04045?u/12.92:((u+.055)/1.055)**2.4)
 },0);
 const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)
};
try{
 const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce',offline:true,javaScriptEnabled:live,hasTouch:true,deviceScaleFactor:1});
 p.on('pageerror',e=>data.errors.push(e.message));
 p.setDefaultTimeout(20000);
 if(live)await p.addInitScript(()=>{window.WL22={country:'US'}});
 await p.goto(url);
 const shelf='.w-row--ptoks';
 await p.waitForSelector(shelf+' .s-token .pt53-rebate',{state:'attached'});
 await p.evaluate(()=>document.fonts.ready);
 if(live) await p.waitForFunction(()=>window.W&&window.SH&&window.P13);
 for(const [width,height] of [[390,844],[1440,900],[393,852],[320,740]]){
  await p.setViewportSize({width,height});
  for(const scheme of ['light','dark']){
   await p.emulateMedia({colorScheme:scheme});
   await p.evaluate(theme=>{document.documentElement.dataset.theme=theme},scheme);
   await p.waitForTimeout(45);
   await p.locator(shelf).first().evaluate(el=>{
    const y=innerWidth<720?191:164;
    scrollTo(0,el.getBoundingClientRect().top+scrollY-y);
    el.querySelector('.w-row__track').scrollLeft=0;
   });
   await p.waitForTimeout(95);
   const results=await p.locator(shelf).first().evaluate(el=>{
    const one=s=>el.querySelector(s);
    const overlaps=(a,b)=>a.left<b.right-.5&&a.right>b.left+.5&&a.top<b.bottom-.5&&a.bottom>b.top+.5;
    const head=one('.w-row__why'),cards=[],track=one('.w-row__track');
    const box=(e)=>e.getBoundingClientRect();
    const initial=[...el.querySelectorAll('.s-token')].filter(t=>box(t).left>=-1&&box(t).right<=innerWidth+1).length;
    const headingOverlap=overlaps(box(head),box(one('.w-tool--all')));
    for(const tile of el.querySelectorAll('.s-token')){
     track.scrollTo({left:track.scrollLeft+box(tile).x-box(track).x-16,behavior:'instant'});
     const {backgroundImage,color}=getComputedStyle(tile);
     const pick=s=>tile.querySelector(s),id=tile.dataset.coin,tb=box(tile);
     const ink=box(pick('.pt53-rebate')),add=box(pick('.p-plus'));
     const flags=[];
     if(!backgroundImage.startsWith('linear-gradient'))flags.push('background');
     if((!pick('.pt53-rebate').innerText.includes('2× LOL')||!pick('.pt53-rebate').innerText.includes('1× sell'))||getComputedStyle(pick('.pt53-rebate')).visibility!=='visible')flags.push('rebate');
     if(add.width<44||add.height<44)flags.push('tap area');
     if(!pick('.w-tile__look').hash.includes('/perps/tokens/'))flags.push('route');
     if(overlaps(ink,add)||overlaps(ink,box(pick('.s-id')))&&ink.top<box(pick('.s-id')).bottom-1)flags.push('badge & controls');
     const sy=pick('.s-symbol'),range=document.createRange();range.selectNodeContents(sy);
     if(overlaps(ink,range.getBoundingClientRect()))flags.push('badge & symbol');
     const plot=box(pick('.nav-tape path'));
     if(overlaps(plot,box(pick('.nav-marks')))||overlaps(plot,box(pick('.s-nav'))))flags.push('chart & labels');
     for(const n of tile.querySelectorAll('.s-id,.s-nav,.nav-mark,.pt53-rebate,.pt-size,.p-plus')){
      const r=box(n);
      if(r.x<tb.x-1||r.right>tb.right+1||r.bottom>tb.bottom+1||r.y<tb.y-1||!r.width||r.height<1||n.scrollWidth>n.clientWidth+1)flags.push(n.className+' clipped');
     }
     cards.push({id,backgroundImage,color,flags,cardWidth:tb.width,addWidth:add.width})
    }
    track.scrollTo({left:0,behavior:'instant'});
    return {initial,text:head.innerText,headingOverlap,overflow:document.body.scrollWidth>innerWidth,cards}
   });
   for(const card of results.cards){
    const stops=card.backgroundImage.match(/rgb\([^)]+\)/g)||[];
    card.minContrast=Math.floor(Math.min(...stops.map(s=>ratio(s,card.color)))*100)/100;
    if(stops.length!==2||card.minContrast<4.5) card.flags.push('contrast');
   }
   console.log(data.mode,width,scheme,results.cards.length,results.headingOverlap,results.cards.filter(c=>c.flags.length).map(c=>[c.id,c.flags]));
   data.pages.push({width,height,scheme,...results});save();
   if([390,1440].includes(width)&&!process.env.NO_PHOTOS){
    await p.waitForTimeout(90);
    await p.screenshot({path:path.join(out,data.mode+'-'+width+'-'+scheme+'.png'),animations:'disabled'});
   }
  }
 }
 if(live){
  data.geo=await p.evaluate(()=>{
   if(typeof W.restrictedHere!=='function')return 'Legacy build';
   return [{country:'US'},{country:'CA',subdivision:'ON'},{sanctioned:true}].map(f=>{
     window.WL22=f;const off=W.restrictedHere();window.WL_GEO_BLOCK_ENABLED=true;
     const on=W.restrictedHere();delete window.WL_GEO_BLOCK_ENABLED;return {f,off,on}
   })
  });
  if(Array.isArray(data.geo))assert.ok(data.geo.every(v=>!v.off&&!v.on));
 }
 assert.deepEqual(data.errors,[]);
 for(const page of data.pages){
  if(page.width>=1200)assert.equal(page.initial,6);
  if(page.width>=390)assert.ok(page.initial>=2);
  assert.equal(new Set(page.cards.map(c=>c.id)).size,6);
  assert.ok(!page.headingOverlap&&!page.overflow);
  for(const fee of ['0.25%','0.10%','0.30%'])assert.ok(page.text.includes(fee));
  for(const c of page.cards)assert.deepEqual(c.flags,[],c.id+' at '+page.width);
 }
 data.passed=true;console.log('PASS')
}finally{save();await browser.close()}

