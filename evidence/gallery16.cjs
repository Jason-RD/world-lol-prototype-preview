// Separate captures with no transient message from A103's intentional stale-pack click.
const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),{chromium}=require(require.resolve('playwright',{paths:[root+'/source']}));
(async()=>{
 const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
 try{
 for(const [width,height] of [[390,664],[390,844],[1440,900]])for(const theme of ['light','dark']){
  const phone=width<700,p=await b.newPage({viewport:{width,height},isMobile:phone,hasTouch:phone,colorScheme:theme,reducedMotion:'reduce',offline:true,timezoneId:'America/Denver'});
  const folder=path.join(root,'screenshots',width+'x'+height+'-'+theme);fs.mkdirSync(folder,{recursive:true});
  p.setDefaultTimeout(9000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const show=async(hash,s,name,focus=false)=>{
   await p.goto(pathToFileURL(path.join(root,'pages/home/'+(phone?'phone':'desktop')+'.html')).href+'#/'+hash);
   const loc=p.locator(s).first();await loc.waitFor();
   await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(380);
   if(focus)await loc.evaluate(el=>scrollTo(0,scrollY+el.getBoundingClientRect().top-(innerWidth<720?68:100)));
   await p.waitForTimeout(350);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await p.screenshot({path:path.join(folder,name+'.png')});
  };
  await show('perps?tab=leaders','.rank15','108-fresh-board');
  const contrast=await p.locator('.weekly16 .prizes15>div').first().evaluate(n=>{
   function L(c){const s=c.match(/[0-9.]+/g).slice(0,3).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*s[0]+.7152*s[1]+.0722*s[2]}
   const bg=L(getComputedStyle(n).backgroundColor);
   return [n,n.querySelector('b')].map(x=>(L(getComputedStyle(x).color)+.05)/(bg+.05));
  });
  assert(contrast.every(x=>x>=4.5));
  const cap=async(n,s)=>{
   await p.locator(s).first().evaluate(el=>scrollTo(0,scrollY+el.getBoundingClientRect().top-(innerWidth<720?68:100)));
   await p.waitForTimeout(380);await p.screenshot({path:path.join(folder,n+'.png')})
  };
  await p.locator('.weekly16 summary').click();await cap('124-weekly','.weekly16');
  await p.goto(pathToFileURL(path.join(root,'pages/home/'+(phone?'phone':'desktop')+'.html')).href+'#/perps?tab=quick');
  await p.locator('[data-act=lev16][data-a="20"]').click();
  await p.locator('[data-act=trade16][data-a="UP"]').click();await p.waitForTimeout(950);
  assert.match(await p.locator('.quick16 output').innerText(),/open.*LOL preview/);
  await cap('125-quick',phone?'.quick16 dl':'.quick16');
  console.log(width,height,theme,'label and award ratio',contrast);
  assert.deepEqual(errors,[]);await p.close();console.log(width,height,theme,'3 clean views')
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
