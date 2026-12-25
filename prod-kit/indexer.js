import {isPerp,validate} from './policy.js';
import {concentration} from './holder.js';
export function indexIntel(packet,coins){
 const addresses=Object.create(null),pulses=Object.create(null),ids=new Set();
 const tokens=packet.tokens.map(row=>{
  const t=structuredClone(row);
  if(ids.has(t.symbol))throw Error('Duplicate detail identity');
  ids.add(t.symbol);
  if(isPerp(t)){delete t.xNarrativeDraft;t.xFeed=[]}
  for(const h of t.holders?.topHolders||[]){
   const key=h.walletPage.split('?')[0];
   if(!key.startsWith('#/wallet/')||!key.endsWith('/'+h.address))throw Error('Invalid wallet path');
   (addresses[key]??=[]).push({symbol:t.symbol,rank:h.rank})
  }
  return validate(t)
 });
 for(const c of coins){
  if(Object.hasOwn(pulses,c.id))throw Error('Duplicate coin');
  const t=tokens.find(t=>t.catalogId===c.id);
  pulses[c.id]={top:concentration(t?.holders?.top10SharePct,c.top10),holders:Number.isSafeInteger(c.holders)&&c.holders>0?c.holders:null}
 }
 return {tokens,wallets:packet.wallets,builtAtMt:packet.builtAtMt,addresses,pulses}
}
