import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as w from './index.js';
import {lintRelease} from './d55.mjs';
import {readFileSync} from 'node:fs';
const load=f=>JSON.parse(readFileSync(new URL(f,import.meta.url)));
for(const [type,phrase] of [['summary','+64.5% in 7 days'],['summary','up 33 percent'],['summary','up ４％'],['summary','2x last week'],['copy','Earn 18%'],['copy','50 APY'],['copy','LOL price target'],['copy','risk-free'],['bill','LOL = $5'],['story','BTC traded at $49K']])
 test('Publication gate rejects '+phrase,()=>assert(lintRelease([{kind:type,text:phrase}]).length));
test('Fee tiers allowed as facts',()=>assert.equal(lintRelease([{kind:'copy',text:'1% memes, 0.25% other coins'}]).length,0));
test('All active Ensemble feeds suppressed',()=>{
 for(const symbol of ['iVOL','VOL','BULL','BEAR','iBULL','iBEAR']){
  const t={symbol,xFeed:[{text:'blocked'}],xNarrativeDraft:{whatXIsSaying:['+20%']}};
  assert.throws(()=>w.validate(t));assert(!w.tokenIntel(t).includes('blocked'));assert.equal(w.indexIntel({tokens:[t]},[]).tokens[0].xFeed.length,0)
 }
});
test('Indexer across catalog and shared addresses',()=>{
 const g=load('./source/gen/coins.json'),rows=g.rows.map(r=>Object.fromEntries(g.col.map((k,i)=>[k,r[i]])));
 const data=w.indexIntel(load('./source/gen/intel16.json'),rows);
 assert.equal(Object.keys(data.pulses).length,732);
 assert.equal(Object.keys(data.addresses).length,39);
 assert.equal(rows.filter(c=>c.sale&&(data.pulses[c.id].holders||data.pulses[c.id].top)).length,420);
 assert.throws(()=>w.indexIntel(data,[rows[0],rows[0]]));
});
test('Hedge size respects updated capacity and cart',()=>{
 assert.equal(w.hedgeSize(74820,76437.24),6235);assert.equal(w.hedgeSize(740000,76437.24),7640);assert.equal(w.hedgeSize(740000,41237,450),3670);
 for(const x of [0,null,undefined,NaN,-1])assert.equal(w.hedgeSize(17000,x),0)
});
test('Wallet copy uses shared Home filters then 10x route check',()=>{
 const list=['thin','blocked','lit','ena','shib','next'].map((id,i)=>({coin:{on:i!==1,pool:i===0?50000:2e6,line:8,sale:true},id,chain:'ethereum',weight:20,room:800,depth:2000000}));
 const x=rows=>w.walletPack(rows).lines.map(l=>l.id);
 assert.deepEqual(x(list),['lit','ena','shib']);list[2].room=499;assert.deepEqual(x(list),['ena','shib','next']);list[3].inCart=31;assert.deepEqual(x(list),[])
});
const q=(at,mid=100,funding=0)=>({at,mid,mark:mid,funding});
const order=(action,id='o1',leverage=5)=>({action,leverage,clientOrderId:id,book:'paper'});
const session=(lev=20,extra={})=>{const a=w.paperAccount({cash:100});a.tick(q(0));a.submit({...order('UP','o1',lev),...extra},0);a.tick(q(300));return a};
test('GodCandle entry 20x and margin',()=>{
 const x=w.preview({mid:100,cash:100,lev:20});assert(Math.abs(x.liq-97.435897)<.00001);assert(Math.abs(x.margin+x.fee-100)<1e-6);assert.equal(w.preview({mid:100,cash:10000}).value,3750)
});
test('Mid-mark guard, delayed first tick, stale recovery',()=>{
 const a=w.paperAccount();a.tick(q(0));a.submit(order('UP'),0);assert.equal(a.tick(q(299)),'waiting');assert.equal(a.tick({...q(300),mid:101}),'PAUSED_PRICE');assert.equal(a.tick(q(400),3400),'PAUSED_PRICE');assert.equal(a.tick(q(3500)).kind,'open')
});
test('Single journal flip, order replay and rate limit',()=>{
 const a=session();assert.equal(a.submit(order('UP'),400).status,'filled');assert.throws(()=>a.submit(order('DOWN','o2'),500),/RATE/);
 a.submit(order('DOWN','o2'),1000);const x=a.tick(q(1300));assert.equal(x.kind,'flip');assert(x.entryFee>0&&x.exitFee>0);assert.equal(x.creditedLol,0);assert.equal(a.state().events.length,2)
});
test('Stop executes at first valid tick after delay',()=>{
 const a=session(5,{stop:98});a.tick(q(400,97));assert.equal(a.tick(q(699,97)),'waiting');assert.equal(a.tick(q(700,97)).kind,'stop')
});
test('Gap cannot leave negative cash',()=>{
 const a=session();a.tick(q(450,90));const x=a.tick(q(750,90));assert.equal(x.kind,'liquidation');assert.equal(a.state().cash,0);assert.equal(x.previewLol,0)
});
test('Only paying side pays higher funding, at UTC boundary once',()=>{
 for(const [funding,mult] of [[-.0001,.00002],[0,.00002],[.00001,.00002],[.0003,.0003]]){
  const a=session(5);a.tick(q(36e5,100,funding));a.tick(q(36e5+100,100,funding));
  const h=a.state().events.filter(x=>x.kind==='hold');assert.equal(h.length,1);assert(Math.abs(h[0].fee-mult*500/1.005)<1e-6);assert.equal(h[0].lol,0)
 }
});
test('Daily limit blocks reopen, never close',()=>{
 const a=session(5);a.setLimit(1);a.submit(order('FLAT','z'),1200);assert.equal(a.tick(q(1500,95)).kind,'close');a.submit(order('UP','b'),2300);assert.equal(a.tick(q(2600)),'DAILY_LIMIT')
});
test('Capacity rejects net increasing exposure',()=>{
 const a=w.paperAccount();a.tick(q(0));a.submit(order('UP'),0);assert.equal(a.tick(q(300),300,{gross:44500,net:44500}),'CAPACITY')
});
const start=Date.UTC(2026,11,14),end=start+604800000;
const acct=i=>({book:'live',id:'base/'+i,feesCents:200000,fills:Array.from({length:20},(_,j)=>({id:String(j),at:start+30000*(j+1),heldMs:30000})),periods:[{start,end,open:100,close:200-i}]});
const input={start,priceMicros:100000,netRevenueCents:200000};
test('Eligibility, UTC Monday, duplicates and boundary',()=>{
 assert.equal(w.monday(end-1),start);assert.equal(w.monday(end),end);
 const x=acct(2);x.fills[0].heldMs--;const low=acct(3);low.periods[0].open=1;low.periods[0].close=1;
 assert.equal(w.weeklyBoard([acct(0),{...acct(1),book:'paper'},x,low],input).rows.length,1);
 assert.throws(()=>w.weeklyBoard([acct(0),acct(0)],input));
});
test('Weekly splits, caps, dust and carry',()=>{
 const accounts=Array.from({length:10},(_,i)=>acct(i));const r=w.weeklyBoard(accounts,input);
 assert.deepEqual(r.rows.slice(0,3).map(x=>x.awardMicros),['300000000','200000000','120000000']);
 assert.equal(r.rows[3].awardMicros,r.rows[9].awardMicros);accounts[0].feesCents=100;
 const p=w.weeklyBoard(accounts,input);assert.equal(p.rows[0].awardMicros,'2500000');
 assert.equal(p.rows.reduce((a,x)=>a+BigInt(x.awardMicros),BigInt(p.rolloverMicros)),BigInt(p.poolMicros));
});
test('Time weighting excludes deposit jumps',()=>{
 const a=acct(0);a.periods=[{start,end:start+1000,open:100,close:100},{start:start+1000,end,open:2000,close:2000}];
 assert.equal(w.weeklyBoard([a],input).rows[0].score,0)
});
test('Paper HTTP handler, event subscriber and live denial',async()=>{
 let now=0;const s=w.createPaperAPI({clock:()=>now,weekly:()=>input});let seen=0;const off=s.subscribe(()=>seen++);
 const send=(route,body)=>s.handle(new Request('https://demo.invalid/v1/'+route,body?{method:'POST',body:JSON.stringify(body)}:{}));
 s.tick(q(now));assert.equal((await send('orders',order('UP'))).status,202);
 now=300;s.tick(q(now));off();assert.equal(seen,3);assert.equal((await (await send('account')).json()).pos.side,1);
 assert.equal((await send('orders',{...order('UP'),book:'live'})).status,400);assert.equal((await send('withdrawals',{})).status,403)
});
test('Injected L3 gateway fans out across all requested DEX and bridge names',async()=>{
 const paths=[];
 const request=w.gateway('https://demo.invalid',async(url)=>{paths.push(url.pathname);return Response.json([])});
 const ctx={lines:[{chain:'solana'},{chain:'base'},{chain:'hyperevm',ensemble:true}],funds:[{chain:'solana'},{chain:'base'}]};
 assert.equal(await w.offers(ctx,{request}),null);assert.deepEqual(paths.sort().map(x=>x.split('/').pop()),['1inch','ensemble','jupiter','li.fi','relay']);
 assert.throws(()=>w.gateway('http://bad.invalid'))
});
for(const mode of ['turtle','fox'])test(mode+' conserves cents, reconciles replay and releases only unspent slices',()=>{
 let a=w.schedule({id:'order',mode,cents:100003,slices:4,everyMinutes:15,start:100,foxCapBps:mode==='fox'?2000:0});
 const dispatch={type:'dispatch',key:'order/0',now:100,guardPassed:true,expires:101};
 assert.throws(()=>w.advance(a,{...dispatch,expires:100}));a=w.advance(a,dispatch);a=w.advance(a,{type:'cancel'});
 const tx={type:'settle',key:dispatch.key,tx:'ref'};a=w.advance(a,tx);assert.deepEqual(w.advance(a,tx),a);assert.equal(a.releaseCents+a.legs[0].cents,100003);
 assert.equal(a.sellBackCapCents,mode==='fox'?5000:0)
});

test('Calculator caps BTC-based VOL example without altering cash replay',()=>{
 const z={amount:740000,token:{sym:'VOL',lev:6,side:-1,of:[['bitcoin',100]],vaultSize:76437.24},marks:{baselineNavPerShareUsd:1,endNavPerShareUsd:2}};
 assert.equal(w.position({...z,basis:'btc'}).principal,7640);assert.equal(w.position(z).principal,z.amount);z.token.vaultSize=null;assert.equal(w.position({...z,basis:'btc'}),null)
})
test('Weekly HTTP read returns the same eligible addresses, ranks and capped awards as the calculator',async()=>{
 const accounts=[acct(3),acct(4),{...acct(2),book:'paper'}];
 const api=w.createPaperAPI({weekly:async()=>({...input,accounts})});
 const r=await api.handle(new Request('https://demo.invalid/v1/leaderboard'));
 assert.equal(r.status,200);assert.equal(r.headers.get('cache-control'),'no-store');
 const data=await r.json();assert.equal(data.rows.length,2);assert.deepEqual(data,w.weeklyBoard(accounts,input))
});
test('Unavailable or malformed leaderboard never becomes a fictitious empty distribution',async()=>{
 for(const weekly of [undefined,()=>null,()=>input,()=>({...input,accounts:[{...acct(1),periods:[]}]}),()=>{throw Error('server')} ]){
  const api=w.createPaperAPI({weekly});const r=await api.handle(new Request('https://demo.invalid/v1/leaderboard'));
  assert.equal(r.status,503);assert.equal((await r.json()).rows,undefined);
 }
});
test('Versioned paper routes only and atomic closed weeks with no eligible winners',async()=>{
 const api=w.createPaperAPI({weekly:()=>({...input,accounts:[]})});
 for(const p of ['/orders','/account','/v2/market','/v1/orders/path/extra']){
  assert.equal((await api.handle(new Request('https://demo.invalid'+p))).status,403)
 }
 const data=await (await api.handle(new Request('https://demo.invalid/v1/leaderboard'))).json();
 assert.equal(data.poolMicros,'1000000000');assert.equal(data.poolMicros,data.rolloverMicros);assert.deepEqual(data.rows,[])
});
