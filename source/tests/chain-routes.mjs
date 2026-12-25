// From source/tests. Exercise all chain hero windows and actual cross-listing adds offline.
import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const browser=await chromium.launch(), windows=[],routes=[],errors=[];
try{
 for(const width of [390,1440])for(const colorScheme of ['light','dark']){
  const m=width===390,root=pathToFileURL(path.resolve('../../pages/home',m?'phone.html':'desktop.html')).href;
  for(const k of ['solana','ethereum','bnb','base','hyperevm','robinhood']){
   const p=await browser.newPage({viewport:{width,height:m?844:900},colorScheme,reducedMotion:'reduce',hasTouch:m,isMobile:m,offline:true});
   p.setDefaultTimeout(9800);
   p.on('pageerror',e=>errors.push(String(e)));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});p.on('requestfailed',r=>errors.push(r.url().split('/').pop()));
   await p.goto(root+'#/c/'+k);await p.waitForFunction(()=>document.documentElement.dataset.ready&&window.WD?.rooms&&window.WMarket);
   const tiles=p.locator('.p-picks [data-testid=coin-card]');
   const start=await tiles.evaluateAll(a=>a.map(e=>e.dataset.coin));
   for(const i of [1,2,0]){
    const choice=p.locator('.p-time button').nth(i);await choice.click();
    await p.waitForFunction(i=>document.querySelectorAll('.p-time button')[i].getAttribute('aria-pressed')==='true',i);
    const ids=await tiles.evaluateAll(a=>a.map(e=>e.dataset.coin));
    const text=await p.locator('.p-copy').innerText();
    const data=await p.evaluate(({ids,k})=>ids.map(id=>{const c=W.byId[id];return {id,listed:c.chains.includes(k),home:c.home===k,networks:c.chains.length}}),{ids,k});
    const last=data.findIndex(d=>!d.home);
    const item={width,colorScheme,k,period:await choice.textContent(),ids,text};windows.push(item);
    assert(ids.length===5&&new Set(ids).size===5&&data.every((d,n)=>d.listed&&(last===-1||n<last||!d.home&&d.networks>1))&&!/(undefined|NaN|Infinity)/.test(text),JSON.stringify(item));
    if(!i)assert.deepEqual(ids,start);
   }
   for(const [i,id] of start.entries()){
    const line=await tiles.nth(i).evaluate((e,k)=>{const c=W.byId[e.dataset.coin],room=W.roomOn(c,k),expected=room>=25?k:c.home;return {symbol:c.sym,home:c.home,room,expected,copy:e.querySelector('.w-tile__hook').textContent,expectedCopy:'To '+W.CHAIN[expected],badge:e.querySelector('.w-coin__on').getAttribute('alt')}},k);
    if(line.home===k)continue;
    console.log(width,colorScheme,k,id,line.copy,line.expectedCopy);
    assert.equal(line.copy,line.expectedCopy);
    await tiles.nth(i).locator('.w-add').click();
    await p.mouse.move(2,1);await p.waitForFunction(id=>W.S.cart.some(x=>x.id===id),id);
    const cart=await p.evaluate(id=>({to:W.landOf(W.byId[id]),amount:W.S.cart.find(x=>x.id===id).usd}),id);
    assert.equal(cart.to,line.expected);assert.equal(cart.amount,25);
    routes.push({width,colorScheme,k,id,...line,...cart});
   }
   await p.close();
  }
 }
 assert.equal(windows.length,72);assert.equal(routes.length,20);assert.deepEqual(errors,[]);
 fs.writeFileSync('../../evidence/checks/chain-routes.json',JSON.stringify({windows,routes,errors},null,1));
 console.log(windows.length,'timeframe actions,',routes.length,'cross-listing adds,',errors.length,'errors');
}finally{await browser.close()}
