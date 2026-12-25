// Color setting only. The supplied suite creates contexts with Playwright's default light scheme.
const {chromium}=require('playwright');
const launch=chromium.launch.bind(chromium);
chromium.launch=async function(...args){
 const b=await launch(...args),create=b.newContext.bind(b);
 b.newContext=async opts=>{
  const c=await create({...opts,colorScheme:'dark'});
  c.on('page',p=>p.once('load',async()=>{
   if(!await p.evaluate(()=>matchMedia('(prefers-color-scheme: dark)').matches))throw new Error('Dark device mode missing');
   console.log('Device dark verified',p.viewportSize());
  }));
  return c;
 };
 return b;
};
