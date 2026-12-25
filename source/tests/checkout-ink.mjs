// Run from source/tests. Clips never include the rounded, intentionally open corners.
import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const browser=await chromium.launch(), observations=[],errors=[];
try{
 for(const colorScheme of ['light','dark']){
  const p=await browser.newPage({viewport:{width:390,height:844},colorScheme,reducedMotion:'reduce',hasTouch:true,isMobile:true,offline:true});
  p.setDefaultTimeout(10000);
  p.on('pageerror',e=>errors.push(String(e)));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
  await p.goto(pathToFileURL(path.resolve('../../pages/home/phone.html')).href);
  await p.locator('.wallet-choice').click();
  await p.locator('[data-act=who][data-a=buyer]').click();
  const q=p.locator('#find');await q.fill('sol 100, eth, wif 25, link 25');await q.press('Enter');
  await p.waitForFunction(()=>W.S.cart.length===4);
  await p.locator('.w-tray a[href="#/checkout"]').first().click();
  const bar=p.locator('.w-cobar');await bar.waitFor();await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(260);
  const label=await bar.innerText();
  assert(label.includes('181.64')&&label.includes('62.5 LOL'),label);
  for(const pos of ['top','middle','end']){
   if(pos!=='top')await p.evaluate(end=>{const e=document.querySelector('.wl');e.scrollTop=end?e.scrollHeight:e.scrollHeight/2},pos==='end');
   await p.waitForTimeout(140);
   const info=await bar.evaluate(el=>{
    const s=getComputedStyle(el),r=el.getBoundingClientRect(),e=document.createElement('div');
    e.id='ink-control';Object.assign(e.style,{position:'fixed',top:r.top+'px',height:r.height+'px',left:'0',right:'0',pointerEvents:'none',zIndex:parseInt(s.zIndex)-1});
    el.before(e);
    return {background:s.backgroundColor,opacity:s.opacity,blend:s.mixBlendMode,filter:s.backdropFilter,offset:document.querySelector('.wl').scrollTop};
   });
   assert.equal(info.background,'rgb(27, 26, 31)');assert.equal(info.opacity,'1');assert.equal(info.blend,'normal');assert.equal(info.filter,'none');
   assert(pos==='top'?info.offset===0:info.offset>0);
   const bb=await bar.boundingBox(),x=Math.ceil(bb.x),y=Math.ceil(bb.y),w=Math.floor(bb.width),h=Math.floor(bb.height)-1;
   async function capture(color){
    await p.locator('#ink-control').evaluate((e,c)=>e.style.background=c,color);
    const snap=(x,y,width,height)=>p.screenshot({clip:{x,y,width,height},animations:'disabled'});
    return {leftToRight:await snap(x+1,y+25,w-2,h-50),center:await snap(x+25,y+1,w-50,h-2),outside:await snap(0,y+29,4,4)};
   }
   const a=await capture('#fff'),b=await capture('#000');
   const proof={colorScheme,pos,...info,label,controlChanged:!a.outside.equals(b.outside),acrossUnchanged:a.leftToRight.equals(b.leftToRight),centerUnchanged:a.center.equals(b.center)};
   await p.locator('#ink-control').evaluate(e=>e.remove());observations.push(proof);console.log(proof);
   assert(proof.controlChanged&&proof.acrossUnchanged&&proof.centerUnchanged);
  }
  await p.close();
 }
 assert.deepEqual(errors,[]);
 fs.writeFileSync('../../evidence/checks/checkout-ink.json',JSON.stringify({observations,errors},null,2));
}finally{await browser.close()}
