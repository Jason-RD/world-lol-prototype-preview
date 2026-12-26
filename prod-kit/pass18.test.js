import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mapQueries as Q,validateAtlas,drawHolderMap} from './index.js';
const read=f=>JSON.parse(readFileSync(new URL(f,import.meta.url)));
const db=read('holder-maps/public/snapshot.json');
test('rank and evidence inventory',()=>assert.deepEqual(validateAtlas(db),{
 maps:65,profiles:1260,balances:1490,transactions:295,byKind:{direct:33,external:230,shared:44}
}));
const corrupt=(name,fn,re)=>test(name,()=>{const a=structuredClone(db);fn(a.tokens);assert.throws(()=>validateAtlas(a),re)});
corrupt('no source',ts=>ts[0].sources=[],/sources/);
corrupt('count missing',ts=>ts[0].count=null,/holder count/);
corrupt('cross-asset substitution',ts=>ts.push(ts[0]),/ambiguous/);
corrupt('no edge URL',ts=>ts[0].edges[0].proof.url='',/proof/);
corrupt('self link',ts=>{let x=ts[0].edges[0];x.to=x.from},/distinct/);
corrupt('no second recipient',ts=>{const t=ts.find(x=>x.edges.some(e=>e.kind==='shared'));t.edges=[t.edges.find(x=>x.kind==='shared')]},/shared sender/);
corrupt('no unranked pair',ts=>{let x=ts[0].edges[0];x.from='a';x.to='b'},/rank endpoints/);
corrupt('no repeated arrow',ts=>ts[0].edges.push(ts[0].edges[0]),/duplicate pair/);
test('50 markets and 13 explicit backfills',()=>{
 assert.equal(db.tokens.filter(t=>t.top50).length,50);
 const a=db.tokens.filter(t=>t.backfill).map(t=>t.symbol.toUpperCase()).sort();
 assert.deepEqual(a,'HYPE PONS NIL PNUT KNTQ MOW CASHCAT BREV AI OUSD FEUSD XTEN PURR'.split(' ').sort());
});
test('measured supply and native observation stay separate',()=>{
 const [wrapper,native]=['hyperliquid','native-hype'].map(id=>db.tokens.find(t=>t.id===id));
 assert.equal(wrapper.measured,'WHYPE');assert.equal(native.measured,'HYPE');
 assert.notEqual(wrapper.contract,native.contract);assert.notEqual(wrapper.count,native.count)
});
test('only source-backed lines on the small and large plots',()=>{
 for(const t of db.tokens)for(const mobile of [true,false]){
  const s=drawHolderMap(t,{mobile});
  assert.equal(s.match(/class="edge /g)?.length||0,t.edges.length);
  assert.equal(s.match(/data-rank=/g).length,t.rows.length);
  assert.doesNotMatch(drawHolderMap(t,{mobile,links:false}),/class="edge /)
 }
});
test('six chain boards exclude labeled contracts and never merge addresses across chains',()=>{
 assert.equal(Object.keys(Q.chains).flatMap(c=>Q.leaderRows(db,c)).length,831);
 for(const c of Object.keys(Q.chains)){const l=Q.leaderRows(db,c);assert(l.every(r=>r.chain===c&&!r.excluded));assert.equal(l.length,new Set(l.map(r=>r.address)).size)}
});
test('every ranked observation opens the same asset first',()=>{
 for(const t of db.tokens)for(const r of t.rows){
 const p=Q.profile(db,t.chain,r.address,t.id);
 assert.equal(p.positions[0].contract,t.contract);assert.equal(p.positions[0].balance,r.balance)
 }
});
