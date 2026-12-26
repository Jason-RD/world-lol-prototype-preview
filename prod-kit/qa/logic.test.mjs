import test from 'node:test'
import assert from 'node:assert/strict'
import {tokenIntel,buildRows,walletModel} from '../index.js'
import {compileFormula} from '../compiler.js'
import {hedgeUsd,spikeHour,violations,editorial,packEligible} from '../category-policy.js'
import {slicePlan,advance} from '../order-box.js'
import formula from '../storefront-formula-v1.1.json' with {type:'json'}
import {observe,observeCart} from '../server/providers.ts'
import {quoteService} from '../server/quote-service.ts'
import {POST} from '../app/api/quote/route.ts'
import {renderToStaticMarkup} from 'react-dom/server'
import {createElement} from 'react'
import * as esbuild from 'esbuild'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url';
import {unlinkSync} from 'node:fs'
const cfg=compileFormula(formula)
test('45 filters and thresholds reject code, permissive floors, repeated IDs and claims',()=>{
 assert.ok(cfg.filters.length>=20);
 for(const fn of [x=>x.thresholds.hourUsd=9999,x=>x.thresholds.pace=1.49,x=>x.minimum=2,x=>x.filters[0][2]='alert(1)',x=>x.filters[0][1]='Guaranteed profit',x=>x.filters.push(x.filters[0]),x=>x.windows['7d'][0]='__proto__']){
  const d=structuredClone(cfg);fn(d);assert.throws(()=>compileFormula(d))
 }
})
test('spike requires both thresholds inclusive, stable order and no two-card rows',()=>{
 const a=Array.from({length:6},(_,i)=>({id:String(i),sym:'x'+i,cats:['ai'],chains:['ethereum'],px:5,pool:3e6,pace_h1:i===5?1.499:1.5,usd_h1:i===4?7:i===3?9999:10000}));
 const get=x=>buildRows(x,cfg,{window:'1h',order:[]}).find(x=>x.id==='spike');
 assert.deepEqual(get(a).items.map(x=>x.id),['0','1','2']);assert.equal(get(a.slice(1)),undefined);assert.equal(a.filter(spikeHour).length,3)
})
test('VOL limits live size, remaining room, cart and invalid inputs',()=>{
 for(const [args,want] of [[[74800,76437.24],6235],[[740000,76437.24],7640],[[740000,50100],5010],[[740000,76437.24,25000,7000],640],[[74800,76437,700],700],[[740000,NaN],0],[[119,1e6],0],[[4000,null],0]])assert.equal(hedgeUsd(...args),want)
})
test('D55 checks narrative vs market data and hides unrelated instruments',()=>{
 for(const s of ['+64.5% in seven days','Up 22 percent','Price about $49.4K','＋１２％','65 pct','USD 400','yield','guaranteed return','8% APY','Pass 12'])assert.equal(editorial(s,'summary'),'');
 for(const s of ['LOL price is $8','$4 per LOL','Fox vault','Turtle vault','Draft from captured posts'])assert.ok(violations(s).length);
 assert.equal(violations('0.25% store fee · 25 LOL').length,0);
 assert.equal(tokenIntel({symbol:'iVOL',xFeed:[{text:'Buy now'}]}),'');assert.equal(tokenIntel({}),'')
})
test('Backfill on shelf exclusion or missing contract evidence',()=>{
 const seq=['CAP','SENT','LIT','ONDO','ZRO','ENA','SHIB'],w={portfolio:seq.map((token,i)=>({token,contract:token,chain:'ethereum',usd:10000-i}))};
 const opts={resolve:(k,id)=>({id,sym:id,sale:true,line:8,on:id!=='ONDO',px:1,pool:['CAP','SENT','ZRO'].includes(id)?1000:2e6,safety:{state:'passed',validUntilMs:4}}),limits:()=>({room:5000,depth:1e5}),now:3};
 assert.deepEqual(walletModel(w,opts).pack.map(x=>x.id),['LIT','ENA','SHIB']);
 assert.deepEqual(walletModel(w,{...opts,now:5}).pack,[]);assert.equal(packEligible({}),false)
})
const slow={id:'box1',mode:'turtle',feeUnits:25731,totalCents:100001,count:7,startMs:1,expiresMs:1000,everyMs:20,impactBps:40};
const ev=(b,type='fill',data={})=>({id:'id'+b.revision,key:b.slices[b.next]?.key,cents:b.slices[b.next]?.cents,type,at:b.slices[b.next]?.at??200,revision:b.revision,sellChecked:true,freshUntil:999,impactBps:20,...data})
test('Turtle conserves every cent and fractional fee, retries are idempotent',()=>{
 let b=slicePlan(slow);
 for(let i=0;i<slow.count;i++){const e=ev(b);b=advance(b,e);assert.equal(advance(b,e),b)}
 assert.equal(b.paidFees,slow.feeUnits);assert.equal(b.state,'complete');assert.equal(b.unspent,0);
 for(const x of [{totalCents:99999},{count:300},{ensemble:true},{expiresMs:5},{mode:'fox'}])assert.throws(()=>slicePlan({...slow,...x}))
})
test('Order Box rejects late or unsafe events and exposes the remainder for cancellation',()=>{
 let b=slicePlan(slow);
 for(const c of [{freshUntil:1},{sellChecked:false},{key:'bad'},{revision:2},{cents:2}])assert.throws(()=>advance(b,ev(b,'fill',c)));
 b=advance(b,ev(b));b=advance(b,ev(b,'fill',{impactBps:50}));assert.equal(b.state,'paused');assert.throws(()=>advance(b,ev(b)));
 assert.equal(advance(b,ev(b,'cancel')).refundableCents,slow.totalCents-b.slices[0].cents);
 assert.equal(advance(b,ev(b,'resume',{at:1001})).state,'expired')
})
test('Fox decoys are fee-free and hit a hard budget before reverting to Turtle',()=>{
 let b=slicePlan({...slow,mode:'fox',foxBudgetCents:50,foxShare:20});
 b=advance(b,ev(b,'decoy',{volume:2000,cost:30}));assert.equal(b.paidFees,0);
 assert.equal(b.unspent,b.totalCents);b=advance(b,ev(b,'decoy',{volume:2000,cost:21}));
 assert.equal(b.mode,'turtle');assert.equal(b.extraCost,30)
})
const E=i=>({network:'chain'+i,family:'evm',address:'0x'+String(i).repeat(40),relayId:i,lifiId:i,evmId:i});
const Sol=i=>({network:'solana',family:'solana',address:String(i).repeat(32)});
const r=(src,dst)=>({src,dst,sender:src.address,recipient:dst.address,atoms:'10000',slippageBps:25});
const cross=r(E(1),E(2)),local=r(E(1),{...E(1),address:E(2).address}),sol=r(Sol(2),Sol(3));
const keys={Relay:'test','LI.FI':'test','1inch':'test',Jupiter:'test'};
const relay={details:{currencyIn:{currency:{chainId:1,address:E(1).address},amount:'10000'},currencyOut:{currency:{chainId:2,address:E(2).address},amount:'9910',minimumAmount:'9900'}}};
const lifi={action:{fromChainId:1,toChainId:2,fromToken:E(1),toToken:E(2),fromAmount:'10000'},estimate:{toAmount:'9910',toAmountMin:'9900'}};
const fixtures=[
 ['Jupiter',sol,{inputMint:Sol(2).address,outputMint:Sol(3).address,inAmount:'10000',outAmount:'9910'},'api.jup.ag'],
 ['1inch',local,{srcToken:local.src,dstToken:local.dst,dstAmount:'9910'},'api.1inch.com'],
 ['Relay',cross,relay,'api.relay.link'],['LI.FI',cross,lifi,'li.quest']
];
for(const [name,input,response,host] of fixtures)test(name+' request and response contract, no signing data',async()=>{
 const seen=[];const x=await observe(name,input,keys,async(url,opts)=>{
  seen.push(url);assert.equal(new URL(url).hostname,host);assert.equal(opts.redirect,'error');
  assert.ok((opts.body||url).includes('10000'));assert.equal(opts.method,name==='Relay'?'POST':'GET');
  return Response.json({...response,transaction:'ignored'})
 });
 assert.equal(x.amountOut,'9910');assert.ok(!('transaction'in x));assert.equal(seen.length,1);
 await assert.rejects(observe(name,input,keys,async()=>Response.json({})));
 await assert.rejects(observe(name,{...input,atoms:'1.1'},keys,async()=>Response.json(response)))
})
test('Server refuses unconfigured access, foreign asset IDs and mixed route outputs',async()=>{
 const res=await POST(new Request('https://localhost/api/quote',{method:'POST'}));assert.ok([401,503].includes(res.status));
 const assetPolicy={maxBps:25,assets:{a:E(1),b:E(2)},keys};
 await assert.rejects(quoteService([{from:'other',to:'b'}],assetPolicy));
 const out=await quoteService([{from:'a',to:'b',...cross}],assetPolicy,async url=>Response.json(url.includes('relay')?relay:lifi));
 assert.ok(!out.payable&&out.complete&&out.offers[0].length===2);
 const mutated=structuredClone(relay);mutated.details.currencyOut.currency.chainId=4;
 assert.deepEqual(await observeCart([cross],keys,async()=>Response.json(mutated)),[[]])
})
test('React host and route review render with no unsafe handoff',async()=>{
 for(const name of ['Storefront','TransactionMap']){
  const file=new URL('./.test-'+name+'.cjs',import.meta.url);
  try{
   await esbuild.build({entryPoints:['components/'+name+'.tsx'],bundle:true,platform:'node',format:'cjs',jsx:'automatic',external:['react','react/jsx-runtime'],outfile:fileURLToPath(file)});
   const component=createRequire(import.meta.url)(fileURLToPath(file))[name];
   const html=renderToStaticMarkup(createElement(component,{entry:{page:'c',slug:'defi'}}));
   assert.match(html,name==='Storefront'?/store\/index.html#\/c\/defi/:/Checking route times/);
  }finally{unlinkSync(file)}
 }
})
