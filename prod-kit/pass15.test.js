import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as m from './index.js';
import {readFileSync} from 'node:fs';
test('Top ten · detail > catalog, missing is distinct from 0',()=>{
 assert.equal(m.concentration(null,0).pct,0);assert.equal(m.concentration(105,20).pct,20);
 assert.equal(m.concentration(58.45,58.35).pct,58.45);
 assert.equal(m.concentration(null,null),null);
 assert.match(m.tokenIntel({top10:25}),/Spread out/)
});
test('Top ten · thresholds, inclusive upper band',()=>{
 assert.deepEqual([29.99,30,49.99,50,100].map(x=>m.concentration(x).label),['Spread out','Somewhat concentrated','Somewhat concentrated','Concentrated','Concentrated'])
});
const legs=['CAP','SENT','LIT'].map((id,i)=>({id,sym:id,chain:'ethereum',weight:[43,32,25][i],room:[82,160,10477][i],depth:50000}));
test('10× both room and depth, each leg ≥ $5',()=>{
 const p=m.sizePack(legs);assert.equal(p.total,19);assert.deepEqual(p.lines.map(x=>x.usd),[8,6,5]);
 assert.equal(m.sizePack(legs.map(x=>({...x,room:x.weight*10}))).total,100);
 assert.equal(m.sizePack(legs.map(x=>({...x,depth:49}))).total,0)
});
test('Pack fail-closed when stale, duplicated, zero or unquoted',()=>{
 for(const bad of [{id:'SENT'},{weight:0},{weight:NaN},{depth:null},{room:Infinity},{room:0},{inCart:5}]){
  assert.equal(m.sizePack([{...legs[0],...bad},...legs.slice(1)]).lines.length,0)
 }
});
test('Wallet contract limits and chain passed end to end',()=>{
 const w={portfolio:legs.map(x=>({chain:'ethereum',usd:x.weight*100,contract:x.id,token:x.id}))};
 const opts={resolve:(chain,id)=>({id,sym:id,sale:true,safety:{state:'passed',validUntilMs:3}}),now:1};
 assert(!m.walletModel(w,opts).pack.length);
 opts.limits=(c,k)=>{assert.equal(k,'ethereum');return legs.find(l=>l.id===c.id)};
 assert.doesNotMatch(m.walletPage(w,opts),/data-pack/);assert.match(m.walletPage(w,opts),/Fewer than three/)
});
test('Paper rank changes with session fills and has valid wallet links',()=>{
 const b=m.traderBoard(m.sampleTraders,[25,10]);assert.equal(b[0].volume,7000);assert.ok(b.every(x=>!('prize' in x)));
 assert.match(m.rankPanel([8000]),/data-mine15><strong>1/);
 assert.doesNotMatch(m.rankPanel([],m.sampleTraders,[300,200,120]),/tiers|prize|LOL/i);
 assert.throws(()=>m.traderBoard([...m.sampleTraders,...m.sampleTraders],[]));
 assert.throws(()=>m.traderBoard([{name:'x',address:'bad<>',chain:'base',fills:[1]}],[]));
 assert.throws(()=>m.traderBoard([{name:'x',address:'ok',chain:'base',fills:[-1]}],[]))
});
test('Whale pressure uses dollars, no invented shares',()=>{
 assert.equal(m.pressure(1,3),25);assert.equal(m.pressure(0,0),null);assert.equal(m.pressure(-1,0),null);
 assert.match(m.pressurePanel([{id:'A',sym:'A',long:3,short:1,stock:true}],true),/75% long/)
});
test('Margin presets and leverage respect cap',()=>{
 assert.equal(m.sizePreset(10000,5),500);assert.throws(()=>m.sizePreset(10000,85));
 assert.deepEqual([1,7,50].map(n=>m.boundLev(n,40)),[1,7,40])
});
const market={symbol:'BTC',allowed:true,mark:46000,cap:40,maintenance:.0125,venueRate:.00045,builderRate:.001,observedAt:10,validUntil:30};
const spec={market,stake:100,lev:5,side:1};
test('Paper preview costs reconcile and liquidation is directional',()=>{
 const x=m.paperQuote(spec,20);assert.equal(x.era1Lol,49.64);assert(x.liquidation<market.mark);
 assert(Math.abs(x.venueFee+x.builderFee+x.margin-x.stake)<1e-8);
 assert(m.paperQuote({...spec,side:-1},20).liquidation>market.mark)
});
test('Reject stale, unsupported, out-of-band and invalid controls',()=>{
 for(const bad of [{validUntil:20},{allowed:false},{builderRate:.0011},{cap:3},{mark:0}]){
  assert.throws(()=>m.paperQuote({...spec,market:{...market,...bad}},20))
 }
 for(const x of [{lev:-1},{side:2},{stop:1},{win:45000},{stake:Infinity}])assert.throws(()=>m.paperQuote({...spec,...x},20))
});
test('D25 · mixed volume, 56.25 LOL exact, 10% friends separate',()=>{
 const r=m.rebatePlan({other:'125',meme:'25',theirOther:'125',theirMeme:'25',era:'1'});
 assert.equal(r.yourFee,562500n);assert.equal(r.yours,56250000n);assert.equal(r.theirs,r.yours);assert.equal(r.bonus,5625000n)
});
test('D49 · cross era, shared referral cap',()=>{
 const r=m.issue(2000000n,1,110000000n,true);
 assert.equal(r.era,2);assert.equal(r.shopper,150000000n);assert.equal(r.bonus,15000000n);assert.equal(r.room,m.ERA15-55000000n);
 assert.equal(m.issue(1000000n,1,0n).shopper,50000000n);
 assert.equal(m.issue(1000000n,6,m.ERA15).shopper,3125000n)
});
test('No invalid financial inputs or HTML injection',()=>{
 for(const s of ['-1','1e3','NaN','1.005','<svg>','1,0'])assert.throws(()=>m.feeMicros(s,25));
 assert.doesNotMatch(m.flywheel({...m.example15,other:'" onclick="alert(1)'}),/onclick/);
 assert.match(m.rebateResults(m.example15),/125 LOL/)
});
