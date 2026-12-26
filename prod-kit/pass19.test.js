import {test} from 'node:test';
import assert from 'node:assert/strict';
import {tokenIntel,walletPage} from './intel.js';
import {position} from './position.js';
import {traderBoard,rankPanel,sampleTraders} from './godcandle.js';
for(const [symbol,measured] of [['BTC','WBTC'],['SOL','WSOL'],['ETH','WETH']]){
 test('Wrapper is scoped and ambiguous totals stay hidden on '+symbol,()=>{
 const t={symbol,holderCount:1234,top10:58,holders:{topHolders:[{address:'demo-any',label:'Treasury'}]}};
 assert.doesNotMatch(tokenIntel(t),/1234|Treasury|oncentrated/);
 const txt=tokenIntel({...t,measured});
 assert.ok(txt.includes('1234 '+measured+' holders · Wrapper only'));assert.doesNotMatch(txt,/oncentrated|demo-any/);
 })
}
for(const [sym,vaultSize,expected] of [['iVOL',28878.9,2880],['VOL',76437.24,7640],['BULL',38777.2,3870],['BEAR',22129.59,2210],['iBULL',53094.56,5300],['iBEAR',25108.69,2510]]){
 test('Historical replay clips '+sym+' at whole $10 increments',()=>{
 const token={sym,vaultSize,lev:2,side:-1,of:[['bitcoin',100]]},marks={baselineNavPerShareUsd:1,endNavPerShareUsd:2};
 const p=position({token,marks,amount:1e5});assert.equal(p.principal,expected);assert(p.capped&&10*expected<=vaultSize);
 })
}
test('Legacy ranking options cannot issue awards',()=>{
 const r=traderBoard(sampleTraders,[300,200,120]);
 assert.equal(r[0].volume,7000);assert.doesNotMatch(JSON.stringify(r),/prize|award/i);
 assert.doesNotMatch(rankPanel([],sampleTraders,[300,200,120]),/prize|tiers|award|LOL/i)
})
test('Pack CTA uses merged quote including reserve and skips thin pools',()=>{
 const w={portfolio:['CAP','SENT','LIT','ENA','SHIB'].map((id,i)=>({chain:'ethereum',usd:5000-100*i,contract:id,token:id}))};
 const opts={resolve:(_,id)=>({id,sym:id,pool:id==='CAP'||id==='SENT'?900:2e6,sale:true,on:true,line:8,safety:{state:'passed',validUntilMs:250}}),now:100,limits:()=>({depth:2e6,room:1e4})};
 assert.doesNotMatch(walletPage(w,opts),/data-pack/);
 const h=walletPage(w,{...opts,quoteMerged:lines=>{assert.deepEqual(lines.map(x=>x.id),['LIT','ENA','SHIB']);return{totalCents:10706}}});
 assert.match(h,/Shop 3 of their coins · Cart total \$107\.06/);
})
