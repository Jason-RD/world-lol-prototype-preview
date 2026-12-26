// Render the actual guest opening and its first three rows at build time.
// All responsive CSS, brand faces, labels, prices and plotted series come
// from this build. No remote assets, duplicate market fixtures or mock DOM.
import {chromium} from 'playwright';
import {readFileSync,writeFileSync} from 'node:fs';
import {join,resolve} from 'node:path';

import {gzipSync} from 'node:zlib';
const dir=resolve(import.meta.dirname,'../../store');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
try{
  const p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  await p.route('http://build.test/**',route=>route.fulfill({path:join(dir,new URL(route.request().url()).pathname)}));
  await p.goto('http://build.test/index.html');
  await p.waitForFunction(()=>window.SH&&window.P13&&WD.l1&&document.querySelector('.w-row--ptoks .nav-tape'));
  await p.evaluate(()=>document.fonts.ready);
  const doc=await p.evaluate(async()=>{
    const copy=document.body.cloneNode(true);
    for(const n of copy.querySelectorAll('script,wl-signals,.w-rows__end'))n.remove();
    for(const n of copy.querySelectorAll('.w-rows>:not(.w-lensbox)'))
      if(!['home:popular','home:ptoks','home:trios'].includes(n.dataset.k))n.remove();
    if(copy.querySelectorAll('.w-rows>.w-row').length!==3)throw Error('Shelf order changed');
    // Extract only used icons from the store's original 4x4 logo sheets.
    // Use small 2x WebP assets inline to avoid pulling multiple sheets.
    for(const img of copy.querySelectorAll('img[src^="logos/"]')){
      const src=new Image();
      src.src=img.src;
      await src.decode();
      const canvas=document.createElement('canvas');
      const atlas=img.classList.contains('w-coin__s');
      const size=src.naturalWidth/(atlas?4:1);
      const x=atlas?-parseFloat(img.style.left)*size/100:0, y=atlas?-parseFloat(img.style.top)*size/100:0;
      canvas.width=canvas.height=48;
      const ctx=canvas.getContext('2d');
      ctx.imageSmoothingQuality='high';
      ctx.drawImage(src,x,y,size,size,0,0,48,48);
      img.removeAttribute('class');img.removeAttribute('style');
      img.src=canvas.toDataURL('image/webp',.83);
    }
    for(const node of copy.querySelectorAll('[data-at]'))node.removeAttribute('data-at');
    return copy.innerHTML;
  });
  const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#E5203F"><title>world.lol · Demo</title><link rel="icon" href="brand/favicon-16.svg"><link rel="stylesheet" href="store.css"><link rel="stylesheet" href="css/later.css"></head><body>'+doc+'<script src="boot.js"></script></body></html>';
  const scripts=[...readFileSync(join(dir,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g)].map(x=>x[1]);
  writeFileSync(join(dir,'boot.js'),readFileSync(new URL('./intent.js',import.meta.url),'utf8').replace('/*ENTRIES*/[]',JSON.stringify(scripts)));
  writeFileSync(join(dir,'home.html'),html);
  console.log('Guest Home HTML',gzipSync(html,{level:6}).length,'bytes gzipped');
}finally{await browser.close()}
