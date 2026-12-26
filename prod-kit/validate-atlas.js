// Check the Lane 5 handoff before building. The indexer is the source of truth
// for event extraction. This guard verifies the exact directed projection.
import {key} from './holder-maps/public/model.mjs';
function check(x,msg){if(!x)throw new Error(msg)}
export function validateAtlas(db){
 check(db?.schema===1&&Array.isArray(db.tokens)&&db.tokens.length,'Expected a holder snapshot');
 const contracts=new Set(),accounts=new Set(),ids=new Set(),events=new Set();
 const byKind={direct:0,shared:0,external:0};
 let balances=0;
 for(const t of db.tokens){
  const label=t.id;
  const ensure=(x,msg)=>check(x,label+' · '+msg);
  ensure(t.id&&t.contract&&t.chain,'asset identity');
  const contract=key(t.chain,t.contract);
  ensure(!ids.has(t.id)&&!contracts.has(contract),'ambiguous contract');
  ids.add(t.id);contracts.add(contract);
  ensure(Number.isSafeInteger(t.count)&&t.count>=t.rows.length&&t.rows.length,'holder count');
  ensure(t.sources.some(s=>/count/i.test(s.field))&&t.sources.every(s=>/^https:\/\//.test(s.url)&&Number.isFinite(Date.parse(s.observedAt))),'sources');
  const ranked=new Set();
  for(const r of t.rows){
   ensure(r.address&&!ranked.has(r.address),'repeated rank');
   accounts.add(key(t.chain,r.address));ranked.add(r.address);
   ensure(typeof r.balance==='string'&&Number(r.balance)>=0,'balance');
   balances++;
  }
  const seen=new Set();
  for(const {from,to,kind,proof:p} of t.edges){
   ensure(from&&to&&from!==to,'two distinct endpoints');
   const both=ranked.has(from)&&ranked.has(to);
   ensure(Object.hasOwn(byKind,kind)&&(both||ranked.has(from)||ranked.has(to))&&both===(kind==='direct'),'rank endpoints');
   if(kind==='shared')ensure(!ranked.has(from)&&new Set(t.edges.filter(a=>a.from===from&&ranked.has(a.to)).map(x=>x.to)).size>=2,'shared sender');
   ensure(p?.hash&&/^https:\/\//.test(p.url)&&p.url.includes(p.hash)&&p.source&&(Number(p.raw)>0||(p.approx===true&&p.source==='Lane 3 · Ethplorer'&&Number(p.amount)>0)),'transaction proof');
   ensure(p.block!=null||Number.isFinite(Date.parse(p.time)),'transaction locator');
   const event=[from,to].join(':');
   ensure(!seen.has(event),'duplicate pair');
   seen.add(event);events.add(p.hash);byKind[kind]++;
  }
 }
 for(const w of db.wallets)accounts.add(key(w.chain,w.address));
 return {maps:ids.size,profiles:accounts.size,balances,transactions:events.size,byKind};
}
