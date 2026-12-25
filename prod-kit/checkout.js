// UI boundary. Takes authenticated route candidates from the store server.
// Never derives payable amounts or signatures from token display prices.
import {escapeText as e,usd} from './storefront.js';
const need=(ok,msg)=>{if(!ok)throw new TypeError(msg)};
const cents=n=>Number.isSafeInteger(n)&&n>=0;
const id=s=>typeof s==='string'&&s.length>0&&s.length<=256;
const steps=new Set(['approve','permit','swap','bridge','deposit','order_box','slice','deliver','redeem','refund']);
const unique=a=>a.every(id)&&new Set(a).size===a.length;
function total(xs){return xs.reduce((s,x)=>{need(cents(x)&&cents(s+x),'Invalid cents');return s+x},0)}
export function verifyQuote(q,{now=Date.now(),cartVersion,lines,funds,restricted=false}){
 need(id(q.quoteId)&&q.cartVersion===cartVersion&&id(cartVersion),'Cart changed');
 need(Number.isSafeInteger(q.expiresMs)&&q.expiresMs>now,'Expired quote');
 need(lines.length>0&&lines.length<=20&&unique(lines.map(l=>l.id)),'Bad cart');
 const targets=new Map(lines.map(l=>[l.id,l]));
 need(q.delivery.length===lines.length&&unique(q.delivery.map(s=>s.lineId)),'Missing delivery');
 for(const x of q.delivery){
  const l=targets.get(x.lineId);
  need(l?.allowed===true&&!(restricted&&l.ensemble)&&x.chain===l.chain&&x.address===l.address&&id(x.address)&&x.asset===l.asset&&id(l.asset)&&x.cents===l.cents&&l.cents>=(l.ensemble?1000:500),'Invalid destination or amount');
  need(/^[1-9][0-9]*$/.test(x.minOutAtoms)&&typeof x.minOutAtoms==='string','Missing minimum')
 }
 need(q.sources.length>0&&q.sources.length<=2&&unique(q.sources.map(s=>s.key)),'Invalid split');
 for(const s of q.sources){
  const h=funds.find(f=>f.key===s.key);
  need(h&&id(h.chain)&&id(h.asset)&&!lines.some(l=>l.asset===h.asset),'Invalid funding asset');
  need(cents(h.spendableCents)&&s.debitCents>0&&s.debitCents<=h.spendableCents,'Insufficient funds');
 }
 const debit=total(q.sources.map(s=>s.debitCents));
 need(debit===q.totalCents&&debit===total([...lines.map(x=>x.cents),q.storeCents,q.gasCents,q.bridgeCents]),'Bill mismatch');
 need(cents(q.lolHundredths),'Missing reward');
 need(q.steps.length>0&&unique(q.steps.map(s=>s.id))&&unique(q.prompts.map(s=>s.id)),'Duplicate or missing step');
 const required=new Set(),reached=new Set(),funded=new Set();
 for(const s of q.steps){
  need(steps.has(s.kind)&&id(s.network)&&id(s.provider)&&s.lineIds.length&&s.lineIds.every(x=>targets.has(x)),'Unknown step');
  need(q.sources.some(x=>x.key===s.source),'Unknown funding source');
  funded.add(s.source);
  if(s.kind==='deliver')for(const line of s.lineIds){need(s.network===targets.get(line).chain,'Wrong network');reached.add(line)}
  if(s.kind==='deposit')need(s.network==='hyperevm'&&s.lineIds.every(k=>targets.get(k).ensemble),'Unexpected deposit');
  if(s.promptId!=null){need(id(s.promptId),'Invalid signature');required.add(s.promptId)}
 }
 need(reached.size===lines.length&&funded.size===q.sources.length,'Incomplete route');
 need(required.size>0&&required.size===q.prompts.length&&q.prompts.every(p=>required.has(p.id)&&id(p.account)&&id(p.network)),'Signature set mismatch');
 return q
}
export function bestQuote(quotes,ctx,override){
 const byKey=k=>ctx.funds.find(f=>f.key===k);
 const local=q=>q.delivery.every(d=>q.sources.some(s=>{
  const f=byKey(s.key);return f.chain===d.chain&&f.stable===true&&q.steps.some(t=>t.kind==='deliver'&&t.source===s.key&&t.lineIds.includes(d.lineId))
 }));
 const usable=quotes.filter(q=>{try{verifyQuote(q,ctx);return true}catch{return false}});
 if(override!=null)return usable.find(q=>q.quoteId===override)??null;
 usable.sort((a,b)=>a.sources.length-b.sources.length||Number(local(b))-Number(local(a))||a.bridgeCents+a.gasCents-b.bridgeCents-b.gasCents||a.totalCents-b.totalCents||a.prompts.length-b.prompts.length||a.quoteId.localeCompare(b.quoteId));
 return usable[0]??null
}
export function transactionMap(quote,ctx){
 const q=verifyQuote(quote,ctx),n=q.prompts.length;
 const actions=q.steps.map(s=>{
  const k=q.prompts.findIndex(p=>p.id===s.promptId);
  return `<li>${e(s.kind.replace('_',' '))} · ${e(s.provider)} on ${e(s.network)} · ${k<0?'Automatic':'Signature '+(k+1)}</li>`
 });
 return `<details><summary>Transaction &amp; Signature Map · ${n} signature${n===1?'':'s'}</summary><ol>${actions.join('')}</ol></details><p>You pay ${usd(q.totalCents/100)} · ${q.lolHundredths/100} LOL</p>`
}
