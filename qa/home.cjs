'use strict';
const {resolve,join}=require('node:path'),assert=require('node:assert/strict');
const root=resolve(process.argv[2]);
const {chromium}=require(require.resolve('playwright',{paths:[__dirname,join(root,'source'),root]}));
(async()=>{
 const fs=require('node:fs'),{gzipSync}=require('node:zlib'),path=require('node:path');
 const server=require('node:http').createServer((req,res)=>{
   const name=decodeURIComponent(new URL(req.url,'http://localhost/').pathname);
   const f=path.resolve(root,'store',name==='/'?'home.html':name.slice(1)),ext=path.extname(f).slice(1);
   if(!f.startsWith(path.resolve(root,'store')+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);res.end();return}
   let bytes=fs.readFileSync(f);
   if(['html','css','js','svg','json'].includes(ext)){
     bytes=gzipSync(bytes,{level:9});res.setHeader('Content-Encoding','gzip')
   }
   res.writeHead(200,{'Content-Type':({html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2',webp:'image/webp',svg:'image/svg+xml',png:'image/png',json:'application/json'})[ext]||'application/octet-stream','Content-Length':bytes.length});res.end(bytes);
 });
 await new Promise((ok,no)=>server.once('error',no).listen(0,'127.0.0.1',ok));
 const {port}=server.address();
 try{
  for(const [width,height] of [[390,664],[390,844],[393,852],[1440,900]])for(const theme of ['light','dark']){
   if(process.argv[3] && process.argv[3]!==width+'x'+height+'-'+theme) continue;
   const phone=width<720,b=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--disable-gpu','--single-process','--no-zygote','--num-raster-threads=1','--js-flags=--max-old-space-size=300']});
   try{
    const p=await b.newPage({viewport:{width,height},hasTouch:phone,isMobile:phone,colorScheme:theme,reducedMotion:'reduce'});
    const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(!r.ok())errors.push(r.url())});
    await p.goto('http://127.0.0.1:'+port+'/',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
    async function paint(){
     const cards=await p.evaluate(()=>[...document.querySelectorAll('.w-row--ptoks .w-tile.s-token')].map(c=>{
      const css=getComputedStyle(c),texts=['.s-id','.s-symbol','.s-nav','.pt-size','.nav-mark'];
      const lum=rgb=>{
       const ch=rgb.match(/[\d.]+/g).slice(0,3).map(n=>+n/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
       return ch[0]*.2126+ch[1]*.7152+ch[2]*.0722
      };
      const ratios=texts.flatMap(t=>(css.backgroundImage.startsWith('radial-gradient')?['--deep','--glow']:['--pt53-a','--pt53-b']).map(col=>{
        const a=lum(getComputedStyle(c.querySelector(t)).color),b=lum(css.getPropertyValue(col));
        return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)
      }));
      return [c.dataset.coin,/^(radial|linear)-gradient/.test(css.backgroundImage),Math.min(...ratios)]
     }));
     assert.equal(cards.length,6);
     assert.ok(cards.every(a=>a[1]),JSON.stringify(cards));return Math.min(...cards.map(a=>a[2]))
    }
    const contrast=await paint();
    const {files,lead,popular,shelves,active}=await p.evaluate(()=>({
     files:['navigation','resource'].flatMap(k=>performance.getEntriesByType(k)).map(e=>({file:new URL(e.name).pathname,bytes:e.encodedBodySize,transfer:e.transferSize})),
     lead:document.querySelectorAll('.p-picks .p-card').length,
     popular:document.querySelectorAll('.w-row--popular .p-card .w-spark__l').length,
     shelves:[...document.querySelectorAll('.w-rows>.w-row')].map(n=>n.dataset.k),active:!!window.W
    }));
    assert.equal(active,false);assert.equal(lead,5);assert.equal(popular,12);
    assert.deepEqual(shelves,['home:popular','home:ptoks','home:trios']);
    assert(files.every(e=>e.bytes>0));assert(files.some(e=>e.file.endsWith('.woff2'))&&files.some(e=>e.file.endsWith('.webp')));
    const total=files.reduce((n,x)=>n+x.bytes,0),transfer=files.reduce((n,x)=>n+x.transfer,0);
    assert(!files.some(e=>e.file.includes('lines-m')));
    const size=await p.locator('.s-token .pt-size').first().evaluate(e=>[e.clientWidth,e.scrollWidth,e.clientHeight,e.closest('.s-token').getBoundingClientRect().bottom-e.getBoundingClientRect().bottom]);

    let pixels=null;
    if(await p.locator('#guest-style').count()){
     const snap=()=>p.screenshot({animations:'disabled',fullPage:true});
     const geometry=()=>p.evaluate(()=>[...document.querySelectorAll('body *')].map(el=>{
       const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height]
     }));
     await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(n=>n.complete&&n.naturalWidth).map(n=>n.decode()));});
     await geometry();await snap();const before=await snap(),boxes=await geometry();
     await p.evaluate(css=>{
      const later=document.createElement('style');later.id='reference-61';later.textContent=css;
      document.head.append(later);
      document.querySelector('#guest-style').disabled=true
     },fs.readFileSync(path.join(root,'store/css/later.css'),'utf8'));
     await p.evaluate(()=>document.fonts.ready);
     await geometry();await snap();const reference=await snap();
     assert.deepEqual(await geometry(),boxes,'Element geometry changed');
     await p.evaluate(()=>{document.querySelector('#guest-style').disabled=false;document.getElementById('reference-61').remove()});
     pixels=await p.evaluate(async pair=>{
       const decode=async url=>{
        const image=new Image();image.src='data:image/png;base64,'+url;await image.decode();
        const canvas=document.createElement('canvas'),w=canvas.width=image.naturalWidth,h=canvas.height=image.naturalHeight;
        const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);
        return {w,h,bytes:ctx.getImageData(0,0,w,h).data}
       };
       const [a,b]=await Promise.all(pair.map(decode));
       if(a.w!==b.w||a.h!==b.h)throw Error('Page dimensions changed');
       let peak=0,changed=0;
       for(let k=0;k<a.bytes.length;k+=4){
         const d=Math.max(...[0,1,2,3].map(i=>Math.abs(a.bytes[k+i]-b.bytes[k+i])));
         if(d)changed++;
         if(d>peak)peak=d
       }
       return {peak,changed,area:a.w*a.h}
     },[before,reference].map(b=>b.toString('base64')));
     // The software renderer rounds blended colors slightly differently across identical captures.
     assert(pixels.peak<=3&&pixels.changed<=pixels.area*0.001,'Home raster '+width+' '+theme+' '+JSON.stringify(pixels));

    }
    const click=s=>p.locator(s).first()[phone?'tap':'click']({timeout:22000});
    await click('.wallet-choice');await click('.pw-item [data-act=who][data-a=btc_hodler]');
    await p.waitForFunction(()=>W.S.who==='btc_hodler'&&document.querySelectorAll('.w-row--popular .p-card .w-spark__l').length===12&&!document.querySelector('.pending14')&&document.querySelectorAll('.w-rows>.w-row').length>3,null,{timeout:22000});
    const count=await p.evaluate(async()=>{
     const images=[...document.querySelectorAll('.w-row--popular .p-id .w-coin__f img')];
     for(const el of images)el.loading='eager';
     await Promise.all(images.map(e=>e.decode()));return images.length
    });
    const after=await paint();assert.equal(count,12);assert.deepEqual(errors,[]);
    console.log(JSON.stringify({width,height,theme,total,contrast,after,transfer,size,files,pixels}));
    if(pixels)assert(await p.evaluate(()=>!document.getElementById('guest-style')&&[...document.styleSheets].some(s=>s.href?.endsWith('/css/later.css'))));
    assert(after>=4.5&&contrast>=4.5);assert(total<=165000,'Home exceeds 165000');
   }finally{await b.close()}
  }
 }finally{server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

