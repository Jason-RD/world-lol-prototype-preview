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
  await show('lol','.earn15','109-calculator',true);
  await show('perps','.hub15','110-hub');
  assert.deepEqual(errors,[]);await p.close();console.log(width,height,theme,'3 clean views')
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
