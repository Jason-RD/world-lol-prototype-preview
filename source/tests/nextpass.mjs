// Run from source/tests. Ordinary file URLs, fresh contexts, no scene controls.
import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const out='../../evidence/checks/', url=k=>pathToFileURL(path.resolve('../../pages/home/'+k+'.html')).href;
const b=await chromium.launch(), all=[], failures=[];
const check=(k,test,value)=>{all.push({k,ok:!!test,value});if(!test)failures.push([k,value])};
const noTools=/Scenes to try|Recovery lab|Active holder|New visitor|Funded buyer|Real coins and prices of/iu;
const priceClaims=/open P&L|since the start|profit|\bAPY\b|price gain|\+\$[0-9]|[+−-]\d+(\.\d+)?% (24H|7D)/iu;
for(const w of [390,1440])for(const theme of ['light','dark']){
 const key=w+'-'+theme, dir='../../screenshots/'+key+'/', c=await b.newContext({viewport:{width:w,height:w===390?844:900},colorScheme:theme,reducedMotion:'reduce'}),p=await c.newPage();
 p.setDefaultTimeout(8000);
 p.on('pageerror',e=>failures.push([key,String(e)]));
 const goto=async h=>{await p.goto(url(w===390?'phone':'desktop')+'#/'+h);await p.waitForFunction(()=>window.W&&document.documentElement.dataset.ready);await p.waitForTimeout(300)};
 const snap=async name=>{await p.waitForTimeout(270);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:dir+name+'.png'})};
 const count=s=>p.locator(s).filter({visible:true}).count();
 const act=async (a,arg)=>p.locator('[data-act="'+a+'"]'+(arg?'[data-a="'+arg+'"]':'')).filter({visible:true}).first().click();
 try{
 await goto('');
 check(key+' normal entry',!noTools.test(await p.locator('body').innerText())&&await count('.x-demo,.v-bar')===0&&await count('.wallet-choice')===1);
 await act('demo.people');await p.locator('.w-people').waitFor();
 await snap('19-wallet-options');
 check(key+' 4 wallet choices and 33 examples folded',await count('.w-person')===4&&await count('.example-list[open]')===0&&await p.locator('.example-list li').count()===33);
 await act('who','holder');await goto('portfolio');await p.locator('.balance-number').waitFor();
 const pal=await p.evaluate(()=>['.w-head','.w-lolbox','.w-lolbox .w-btn'].map(s=>getComputedStyle(document.querySelector(s)).backgroundColor));
 check(key+' exact rail, ink card and action colors',String(pal)===String(['rgb(229, 32, 63)','rgb(27, 26, 31)','rgb(204, 26, 54)']),pal);
 for(const mode of ['coins','networks']){
  await act('pf.split',mode);
  const x=await p.evaluate(()=>[...document.querySelectorAll('.balance-fig strong')].reduce((n,v)=>n+parseFloat(v.innerText),0));
  check(key+' neutral '+mode+' allocation sums to 100% within display rounding',Math.abs(x-100)<.26&&!priceClaims.test(await p.locator('main').evaluate(m=>[...m.querySelectorAll('.pf-change')].reduce((text,node)=>text.replace(node.innerText,''),m.innerText))),x);
 }
 const m=await p.evaluate(()=>W.coins.filter(c=>!c.line).map(c=>c.id));
 check(key+' history gaps',m.length===14,m);
 for(const id of m){
   await p.evaluate(async id=>await W.goTo('#/coin/'+id),id);
   const spans=await p.evaluate(()=>[...document.querySelectorAll('button[data-act="coin.span"]')].map(b=>b.dataset.a));
   check(key+' '+id+' periods',spans.length===4,spans);
   for(const span of ['d','w','m','y']){
     await act('coin.span',span);
     const r=await p.evaluate(()=>{let q=document.querySelector('main .w-plot'),g=q.querySelector('.w-plot__in'),m=g.querySelector('[data-history="unread"]');return [q.dataset.span,m?.innerText,g.querySelectorAll('canvas,svg,path').length,g.hasAttribute('data-read'),g.ariaLabel,m?.querySelector('b').getBoundingClientRect().width]});
     check(key+' '+id+' '+span,r[0]===span&&/No history/.test(r[1])&&!r[2]&&!r[3]&&/unavailable/.test(r[4])&&r[5]>20,r);
   }
   if(id==='venom'){await p.evaluate(()=>window.scrollTo(0,0));await snap('20-history-unavailable')}
 }
 await act('demo.people');await act('demo.reset');await p.waitForTimeout(320);check(key+' reset wallet',await p.evaluate(()=>!W.S.wallet&&!W.S.cart.length));
 }catch(e){failures.push([key,e.stack.slice(0,450)])}
 await c.close();
}
const p=await b.newPage({viewport:{width:1440,height:900}});await p.goto(url('phone'),{waitUntil:'commit'});await p.frameLocator('iframe').locator('.wallet-choice').waitFor();check('phone in wide window has no review bar',await p.locator('.v-bar').count()===0&&await p.frameLocator('iframe').locator('.v-bar').count()===0);
await b.close();fs.writeFileSync(out+'nextpass.json',JSON.stringify({all,failures},null,1));
console.log(all.length,'checks',failures.length,'findings',JSON.stringify(failures.slice(0,3)).slice(0,520));if(failures.length)process.exitCode=1;
