// Desktop mouse audit. Navigation is setup, clicks counted only on a trusted event and an actual period change.
import {chromium} from 'playwright';import fs from 'node:fs';import {pathToFileURL} from 'node:url';import path from 'node:path';
const [theme='light',chunk='0/1',limit=999]=process.argv.slice(2),[ix,np]=chunk.split('/').map(Number), dir='../../evidence/checks';
const browser=await chromium.launch(),p=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce',colorScheme:theme});
const errors=[],bad=[],out=[],omit=[];
p.on('pageerror',e=>errors.push(String(e)));
await p.goto(pathToFileURL(path.resolve('../..','pages/home/desktop.html')).href);
await p.waitForFunction(()=>document.documentElement.dataset.ready);
let ids=await p.evaluate(async()=>{document.addEventListener('click',e=>{window.hit=e.isTrusted&&e.target.closest('button')?.dataset.a},true);await W.run('who','new');for(const k of ['d','w','m','y'])await W.lines(k,{id:''});return Object.keys(W.byId)});
ids=ids.filter((id,i)=>i%np===ix).slice(0,+limit);
for(const id of ids){
const spans=await p.evaluate(async id=>{await W.goTo('#/coin/'+id);let btns=[...document.querySelectorAll('button[data-act="coin.span"]:enabled')];return btns.sort((a,b)=>Number(a.ariaPressed==='true')-Number(b.ariaPressed==='true')).map(x=>x.dataset.a)},id);
if(spans.length<2){omit.push(id);continue}
for(const a of spans){
let success=false,result;
for(let trial=0;trial<3;trial++){
const pos=await p.evaluate(a=>{window.hit=null;const el=document.querySelector('button[data-act="coin.span"][data-a="'+a+'"]'); if(!el)return null;el.scrollIntoView({block:'center',behavior:'instant'});const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;return [x,y,el.contains(document.elementFromPoint(x,y)),el.ariaPressed]},a);
if(pos&&pos[2]&&pos[3]==='false'){
await p.mouse.click(pos[0],pos[1]);
result=await p.evaluate(a=>[window.hit,document.querySelector('button[data-act="coin.span"][aria-pressed="true"]')?.dataset.a,W.S.route.args[0]],a);
if(result[0]===a&&result[1]===a&&result[2]===id){out.push([id,a]);success=true;break}
}else result=pos;await p.waitForTimeout(50)}
if(!success)bad.push([id,a,result]);
}}
console.log(theme,ids.length,'assets',out.length,'verified',omit.length,'without a period choice',errors.length,'errors',bad.length,'misses',JSON.stringify(bad.slice(0,3)));
if(+limit>900)fs.writeFileSync(dir+'/mouse-'+theme+ix+'.json',JSON.stringify({theme,ids,out,omit,errors,bad}));
await browser.close();
