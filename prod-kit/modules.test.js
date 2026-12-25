import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as m from './index.js';
const cfg=JSON.parse(readFileSync(new URL('./storefront-formula-v1.1.json',import.meta.url)));
const token={id:'btc1',sym:'BTC',sale:true,px:123,chains:['base'],home:'base',cats:['blue-chips'],safety:{state:'passed',validUntilMs:99}};
const c={now:10,cartVersion:'cart17',lines:[{id:'L1',asset:'btc',address:'demo-recipient',cents:10000,chain:'base',allowed:true}],funds:[{key:'A',chain:'base',asset:'usdc',stable:true,spendableCents:12000},{key:'B',chain:'ethereum',asset:'eth',spendableCents:15000}]};
const step=(id,kind,source='A',promptId='P')=>({id,kind,source,network:'base',provider:'Demo',lineIds:['L1'],promptId});
const q={quoteId:'demo-q',cartVersion:'cart17',expiresMs:50,delivery:[{lineId:'L1',asset:'btc',address:'demo-recipient',chain:'base',cents:10000,minOutAtoms:'7'}],sources:[{key:'A',debitCents:10030}],storeCents:25,gasCents:5,bridgeCents:0,totalCents:10030,lolHundredths:2500,prompts:[{id:'P',network:'base',account:'Demo'}],steps:[step('1','swap'),step('2','deliver','A',null)]};
const b={...q,quoteId:'cross',sources:[{key:'B',debitCents:10030}],steps:[step('3','bridge','B'),step('4','deliver','B',null)]};
const two={...q,quoteId:'split',sources:[{key:'A',debitCents:6000},{key:'B',debitCents:4030}],steps:[...q.steps.slice(0,1),step('3','bridge','B','S'),q.steps[1],step('4','deliver','B',null)],prompts:[...q.prompts,{id:'S',network:'ethereum',account:'Demo'}]};
test('Local stable preferred',()=>assert.equal(m.bestQuote([b,q],c),q));
test('Explicit override never silently substituted',()=>{assert.equal(m.bestQuote([b,q],c,'cross'),b);assert.equal(m.bestQuote([q],c,'stale'),null)});
test('Two-source fallback',()=>assert.equal(m.bestQuote([two,b,q],{...c,funds:c.funds.map(s=>({...s,spendableCents:6500}))}),two));
test('Counts actual prompts',()=>{assert.match(m.transactionMap(q,c),/1 signature</);assert.match(m.transactionMap(two,c),/2 signatures</)});
for(const [k,d] of Object.entries({stale:{expiresMs:10},version:{cartVersion:'bad'},amount:{totalCents:555},negative:{gasCents:-1},unsafe:{gasCents:2**54},prompt:{prompts:[]},delivery:{delivery:[]},slippage:{delivery:[{...q.delivery[0],minOutAtoms:'0'}]},route:{steps:[step('5','swap')]},destination:{delivery:[{...q.delivery[0],address:'other'}]},dupe:{sources:[q.sources[0],q.sources[0]]}}))
 test('Decline '+k,()=>assert.equal(m.bestQuote([{...q,...d}],c),null));
test('No chart across missing intervals',()=>assert.equal(m.trace([[1,2],[8,4]],1),''));
test('Safe output, no buy on unknown or expired safety',()=>{assert(m.card(token,{now:10}).includes('data-quick'));assert(!m.card({...token,sym:'<img>'},{now:99}).includes('<img>'));assert(!m.card({...token,safety:null}).includes('data-quick'))});
test('No legal hold bypass',()=>assert(!m.eligible({...token,stock:true},10)));
test('Holder pulse requires coverage',()=>{const h={walletClass:'unlabeled_wallet',balanceTokens:8,flow7d:{coverageComplete:true,netTokens:-2}};assert.equal(m.pulse(h),'Trimming');assert.equal(m.pulse(h,30),'Not checked');assert.equal(m.pulse({...h,isContract:true}),'Excluded')});
test('Untrusted feed URLs blocked',()=>assert(!m.tokenIntel({xFeed:[{url:'javascript:foo'}]}).includes('javascript:')));
test('Cannot form pack from one repeated contract',()=>assert.deepEqual(m.walletModel({portfolio:Array(4).fill({contract:'demo',usd:1100})},{now:10,resolve:()=>token}).pack,[]));
test('Exposure uses basket weights and direction',()=>{let p=m.position({token:{of:[['bitcoin',50]],lev:3,side:-1},marks:{baselineNavPerShareUsd:5,endNavPerShareUsd:2},amount:1200,basis:'btc'});assert.equal(p.principal,400);assert.equal(p.btc,-600);assert.equal(p.marked,160)});
test('Missing NAV yields no projection',()=>assert.equal(m.navStats([]),null));
test('Filtering and order',()=>{const a=Array.from({length:8},(_,i)=>({...token,sym:'A'+i,id:'A'+i,d1:i,dex:1000+i,mcap:2000}));let l=m.buildRows(a,cfg,{order:['flow'],owned:['A7'],unowned:true});assert.equal(l[0].id,'flow');assert.equal(l[0].items[0].id,'A6')});
test('Default cold state',()=>{const p=m.profileWallet({connected:false,holdings:[],chains:[],activity30d:{}});assert.equal(p.connected,false)});
test('Unmapped positions suppress recommendations',()=>{
 const x=m.profilePlan({wallet:{connected:true,holdings:[{amount:1}]},resolveGroup:()=>null});
 assert.equal(x.state,'incomplete');assert.deepEqual(x.packs,[])
});
test('Known addresses are grouped before candidate ranking',()=>{
 const wallet={id:'unit',connected:true,holdings:[{amount:1,assetId:'bitcoin',symbol:'WBTC',usd:1500,chain:'ethereum',kind:'blue'}],activity30d:{},recentViews:[],chains:['ethereum']};
 const x=m.profilePlan({wallet,catalog:{coins:[{...token,assetId:'bitcoin'}],perpTokens:[]},resolveGroup:t=>t.assetId,now:10});
 assert.equal(x.state,'connected');assert.deepEqual(x.suggestions,[]);assert.equal(x.plan.perpTokenUpsell.show,false)
});
test('No output promises when NAV unavailable',()=>{
 assert.equal(m.position({token:{of:[['bitcoin',100]],lev:6,side:-1},marks:null,amount:125}),null)
});
test('Incomplete metadata suppresses the position model',()=>{
 assert.throws(()=>m.position({token:{of:[],lev:6,side:1},amount:125}))
});
