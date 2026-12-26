import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {holderIndex as H,copyDesk,categoryPolicy,walletPack,hedgeSize,lintD55,orderBox} from './index.js';
const json=path=>JSON.parse(readFileSync(new URL(path,import.meta.url)));
const input=name=>json('inputs/17/'+name+'.json');
const base={raw:input('fallback-433'),extra:input('additional'),sources:input('explorer'),observed:input('bitquery'),sourcePacket:json('source/gen/intel16.json')};
const set=H.projectEvidence(base),all=Object.values(set.assets),maps=all.filter(x=>x.rows.length);
const bad=(fn,why)=>{const fixture=structuredClone(base);fn(fixture);assert.throws(()=>H.projectEvidence(fixture),why)};
test('433 catalog records and separate native asset',()=>{assert.equal(base.raw.length,433);assert.equal(all.length,434);assert(set.assets['native-hype']);assert.equal(set.assets.hyperliquid.wrapped,true)});
test('13 public count reads, bound to contract and chain',()=>{
 const found=all.filter(x=>x.count);
 assert.equal(found.length,13);
 for(const a of found){const src=base.sources[a.id];assert.equal(a.count,src.count);assert.equal(a.chain,src.chain);assert.equal(a.countUrl,src.url)}
});
test('no count on explorer substitution',()=>bad(f=>f.sources.nillion.address='0xinvalid',/source identity/));
test('no counts imported between networks',()=>bad(f=>f.sources.pons.chain='wrong',/source identity/));
test('address joins preserve base58 case and fold EVM case',()=>{
 assert.equal(H.accountKey('base','0xAB'),H.accountKey('base','0xab'));
 assert.notEqual(H.accountKey('base','0xAB'),H.accountKey('ethereum','0xAB'));
 assert.notEqual(H.accountKey('solana','AB'),H.accountKey('solana','ab'));
});
test('37 top-address maps, rows and reverse index reconcile',()=>{
 assert.equal(maps.length,37);assert.equal(maps.reduce((n,t)=>n+t.rows.length,0),389);
 assert.equal(Object.keys(set.accounts).length,331);
 for(const [key,rows] of Object.entries(set.accounts))for(const [id,i] of rows){
  const t=set.assets[id];assert.equal(H.accountKey(t.chain,t.rows[i].address),key)
 }
});
test('all fourteen extensions are observations without transfer lines',()=>{assert.equal(base.observed.length,14);for(const x of base.observed){const t=set.assets[x.id];assert.equal(t.rows.length,10);assert.deepEqual(t.links,[]);assert.equal(t.url,x.url)}});
test('reject holder rows from a different asset',()=>bad(f=>f.observed[2].address='0xdead',/snapshot mismatch/));
test('reject duplicate holdings',()=>bad(f=>{const r=f.observed[0].rows;r[0][1]=r[1][1]},/Invalid address/));
test('reject invalid supply shares',()=>bad(f=>f.observed[0].rows[0][3]=101,/Invalid address/));
test('transfer pairs scoped to ENA and ONDO only',()=>{
 assert.deepEqual(maps.filter(t=>t.links.length).map(t=>t.symbol).sort(),['ENA','ONDO']);
 assert.equal(maps.flatMap(t=>t.links).length,19);
});
test('reject unreferenced transfer pairs',()=>bad(f=>f.raw.find(t=>t.id==='ethena').holders.links[0].url='',/Unsupported edge/));
test('six-chain ranking resolves all entries',()=>{const rows=input('whale-leaderboard').filter(t=>set.accounts[H.accountKey(t.chain,t.address)]);assert.equal(rows.length,173);assert.equal(new Set(rows.map(x=>x.chain)).size,6)});
test('copying creates an independent unsigned practice ticket',()=>{
 const first=copyDesk.copyTicket('1','paper');first.lev=100;
 assert.deepEqual(copyDesk.copyTicket(1,'paper'),{m:'BTC',side:-1,lev:2,stake:50,type:'mkt',lim:0,win:null,stop:null})
});
test('invalid setup and live copying blocked',()=>{assert.throws(()=>copyDesk.copyTicket(-1,'paper'));assert.throws(()=>copyDesk.copyTicket(1,'live'))});
test('Packs skip shallow pools and recheck room with existing cart',()=>{
 const lines=['CAP','SENT','LIT','ENA','SHIB'].map((id,i)=>({id,chain:'base',weight:1,room:500,depth:600,coin:{sale:true,on:true,line:8,pool:i<2?999999:1e6}}));
 assert.deepEqual(walletPack(lines).lines.map(x=>x.id),['LIT','ENA','SHIB']);lines[2].inCart=1;assert.equal(walletPack(lines).lines.length,0);
});
test('VOL suggestion bounds agree across funding helpers',()=>{
 for(const x of [76437.24,200,0,11.22,91034.02])for(const cart of [0,12,7670]){
  const a=hedgeSize(1e8,x,cart,25000);assert.equal(a,categoryPolicy.hedgeUsd(1e8,x,25000,cart));
  assert(!a||a+cart<=x*0.1);
 }
 assert.equal(hedgeSize(1e8,76437.24),7640);
});
test('performance language is rejected even after Unicode normalization',()=>{
 for(const text of ['+64.5% in 7 days','＋６４.５％ in 7 days','up 3%','rose by 7%'])for(const k of ['copy','story','summary'])assert(lintD55(text,k).length,text);
 assert.deepEqual(lintD55('Top 10 · 17.85% · Spread out','copy'),[])
});
test('Turtle conserves an uneven quote and excludes Ensemble',()=>{
 const q={id:'a',mode:'turtle',totalCents:100003,feeUnits:251,count:4,startMs:1,expiresMs:1e8};
 const r=orderBox.slicePlan(q);assert.equal(r.slices.reduce((n,x)=>n+x.cents,0),100003);assert.throws(()=>orderBox.slicePlan({...q,ensemble:true}));
});
