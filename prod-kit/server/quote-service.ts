import {observeCart, type Asset, type Keys, type RequestLine} from './providers.ts';
type Leg={from:string;to:string;atoms:string;sender:string;recipient:string;slippageBps:number};
export type Policy={assets:Record<string,Asset>; keys:Keys; maxBps:number};
export async function quoteService(input:Leg[],policy:Policy,send:typeof fetch=fetch){
 if(!Number.isInteger(policy.maxBps)||!Array.isArray(input)||!input.length||input.length>20)throw new TypeError('Order size');
 const lines:RequestLine[]=input.map(x=>{
  if(!Object.hasOwn(policy.assets,x.from)||!Object.hasOwn(policy.assets,x.to)||x.slippageBps>policy.maxBps)throw new TypeError('Unsupported request');
  return {src:policy.assets[x.from],dst:policy.assets[x.to],sender:x.sender,recipient:x.recipient,atoms:x.atoms,slippageBps:x.slippageBps}
 });
 const offers=await observeCart(lines,policy.keys,send);
 return {indicative:true,payable:false,complete:offers.every(options=>options.length>0),offers}
}
