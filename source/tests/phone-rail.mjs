// Real Chromium touch input on the offline Home rail. The amount stress tests
// use the app setter to measure each label without changing a shopper's cart.
import {chromium} from 'playwright';
import {writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const b=await chromium.launch(),out=[],errors=[];
try{
 for(const [width,height] of [[360,780],[375,812],[390,844],[393,852],[414,896]]){
  for(const colorScheme of ['light','dark']){
   const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,offline:true,reducedMotion:'reduce',colorScheme});
   p.on('pageerror',e=>errors.push(String(e)));
   p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
   p.on('requestfailed',r=>errors.push(r.url().split('/').at(-1)));
   await p.goto(pathToFileURL(resolve('../../pages/home/phone.html')).href);
   await p.waitForFunction(()=>window.W&&document.documentElement.dataset.ready);
   await p.evaluate(()=>document.fonts.ready);
   const rail=p.locator('.p-picks'),rec={width,height,colorScheme};
   const metrics=()=>rail.evaluate(el=>{
    const r=[...el.children].map(c=>c.getBoundingClientRect());
    return {cue:innerWidth-r[2].left,offset:el.scrollLeft,overflow:document.documentElement.scrollWidth-innerWidth,second:r[1].right};
   });
   rec.start=await metrics();
   rec.amounts=await p.evaluate(()=>{
    const sizes=[];
    for(const amt of [5,10,25,50,100]){
     W.ACT.amt(amt);W.draw(true);
     const buttons=[...document.querySelectorAll('.p-picks .w-add')];
     sizes.push({amt,n:buttons.length,maxExtra:Math.max(...buttons.map(x=>x.scrollWidth-x.clientWidth)),minHeight:Math.min(...buttons.map(x=>x.offsetHeight)),sample:buttons[0]?.getAttribute('aria-label')});
    }
    W.ACT.amt(25);W.draw(true);return sizes
   });
   const cdp=await p.context().newCDPSession(p),box=await rail.boundingBox(),y=Math.round(box.y+104);
   const send=(type,x)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:x?[{x,y}]:[]});
   await send('touchStart',width-60);
   for(let i=1;i<=8;i++){await send('touchMove',Math.round(width-60-i*28));await p.waitForTimeout(20)}
   await send('touchEnd');await p.waitForTimeout(440);
   rec.after=await metrics();
   rec.safe=await p.evaluate(()=>!W.S.over&&!W.S.cart.length&&W.S.route.name==='home');
   rec.ok=rec.safe&&rec.start.cue>=20&&rec.start.cue<=36&&rec.start.second<width&&!rec.start.overflow&&!rec.after.overflow&&rec.after.offset>100&&rec.amounts.every(a=>a.n===5&&a.maxExtra<=0&&a.minHeight>=44&&a.sample.includes('$'+a.amt));
   out.push(rec);console.log(width,colorScheme,rec.start.cue,rec.after.offset,rec.ok,rec.amounts.filter(a=>a.maxExtra>0));
   await p.close();
  }
 }
}finally{await b.close();writeFileSync('../../evidence/checks/phone-rail.json',JSON.stringify({out,errors},null,2))}
if(errors.length||out.length!==10||out.some(x=>!x.ok))process.exitCode=1;
