// Run from source/tests. Only the temporary fixture is changed.
import {chromium} from 'playwright';
import {cpSync,mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
const tmp=mkdtempSync(join(tmpdir(),'world-lol-ranking-')),b=await chromium.launch();
const checks=[],errors=[];
try{
 for(const dir of ['assets','store','pages','tokens'])cpSync('../../'+dir,join(tmp,dir),{recursive:true});
 const file=join(tmp,'store/data/coins.js'),raw=readFileSync(file,'utf8');
 const data=JSON.parse(raw.slice(raw.indexOf('={"at"')+1).trim().replace(/;$/,''));
 const before=data.at,after=new Date(Date.parse(before)+86400000).toISOString();
 const c=Object.fromEntries(data.col.map((key,i)=>[key,i]));
 for(const mode of ['date-only','remove-leader-volume']){
  data.at=after;
  if(mode==='remove-leader-volume')data.rows.find(x=>x[c.id]==='ethena')[c.vol]=0;
  writeFileSync(file,raw.slice(0,raw.indexOf('={"at"')+1)+JSON.stringify(data)+';');
  for(const width of [390,1440]){
   const p=await b.newPage({viewport:{width,height:width===390?844:900},offline:true,reducedMotion:'reduce'});
   p.on('pageerror',e=>errors.push(String(e)));
   p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
   await p.goto(pathToFileURL(join(tmp,'pages/home',width===390?'phone.html':'desktop.html')).href);
   await p.waitForFunction(()=>window.W&&document.documentElement.dataset.ready);
   const state=await p.evaluate(async()=>{
    const first=[...document.querySelectorAll('.p-picks article')].map(x=>W.byId[x.dataset.coin].sym);
    await W.need('js/market');
    return {at:WD.coins.at,first,ranks:Object.fromEntries(['home',...Object.keys(WMarket.rules)].map(k=>[k,WMarket.breakout(k).list.slice(0,5).map(c=>c.sym.toUpperCase())]))};
   });
   const baseline=JSON.parse(readFileSync('../../evidence/checks/pass7-'+width+'-light.json'));
   const matched=baseline.pages.filter(r=>state.ranks[r.k].join()===r.symbols.join()).length;
   const ok=state.at===after&&state.first.join()===state.ranks.home.join()&&(mode==='date-only'?matched===24:state.first[0]==='BTC'&&!state.first.includes('ENA'));
   checks.push({mode,width,original:before,fixture:after,first:state.first,unchangedRanks:matched,ok});
   await p.close();
  }
 }
}finally{
 await b.close();rmSync(tmp,{force:true,recursive:true});
 writeFileSync('../../evidence/checks/rank-sensitivity.json',JSON.stringify({checks,errors},null,2));
}
console.log(checks,errors);
if(checks.length!==4||errors.length||checks.some(c=>!c.ok))process.exitCode=1;
