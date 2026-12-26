// Server-only price discovery. Never forward a provider's signing payload to the UI.
export type Vendor = 'Relay'|'LI.FI'|'Jupiter'|'1inch';
export type Asset = {network:string; family:'evm'|'solana'; address:string; relayId?:number; lifiId?:number; evmId?:number};
export type RequestLine = {src:Asset; dst:Asset; sender:string; recipient:string; atoms:string; slippageBps:number};
export type Keys = Partial<Record<Vendor,string>>;
export type Observation={provider:Vendor;amountIn:string;amountOut:string;vendorFloor:string|null;observedMs:number;expiresMs:number};
type Transport=typeof fetch;
function check(v:unknown,label='Invalid request'):asserts v { if(!v)throw new Error(label) }
function units(s:unknown):string {
 check(typeof s==='string'&&/^[1-9]\d{0,77}$/.test(s),'Invalid atomic quantity');
 return s;
}
const chain=(n?:number)=>{check(n&&Number.isSafeInteger(n)&&n>0,'Chain unavailable');return n};
function valid(s:string,a:Asset){
 return a.family==='evm'?/^0x[\da-fA-F]{40}$/.test(s):/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(s)
}
const eq=(a:Asset,s:unknown)=>typeof s==='string'&&(a.family==='evm'?s.toLowerCase()===a.address.toLowerCase():s===a.address);
export function providers({src,dst}:RequestLine):Vendor[]{
 if(src.network===dst.network)return src.family==='solana'?['Jupiter']:['1inch'];
 return ['Relay','LI.FI']
}
export async function observe(provider:Vendor,r:RequestLine,keys:Keys,send:Transport=fetch):Promise<Observation>{
 const {src,dst,sender,recipient,atoms,slippageBps}=r;
 check(providers(r).includes(provider)&&valid(src.address,src)&&valid(dst.address,dst)&&valid(sender,src)&&valid(recipient,dst));
 check(Number.isSafeInteger(slippageBps)&&slippageBps>=0&&slippageBps<=10000);
 check(src.network!==dst.network||src.family===dst.family&&!eq(src,dst.address));
 const amount=units(atoms), headers:Record<string,string>={accept:'application/json'};
 const token=keys[provider];
 if(provider!=='LI.FI')check(token,'Missing server credential');
 let url:string,body:string|undefined;
 if(provider==='Relay'){
  url='https://api.relay.link/quote/v3'; headers['x-api-key']=token!;headers['content-type']='application/json';
  body=JSON.stringify({user:sender,recipient,originChainId:chain(src.relayId),destinationChainId:chain(dst.relayId),originCurrency:src.address,destinationCurrency:dst.address,tradeType:'EXACT_INPUT',amount,slippageTolerance:String(slippageBps)})
 }else if(provider==='LI.FI'){
  if(token)headers['x-lifi-api-key']=token;
  url='https://li.quest/v1/quote?'+new URLSearchParams({fromChain:String(chain(src.lifiId)),toChain:String(chain(dst.lifiId)),fromToken:src.address,toToken:dst.address,fromAmount:amount,fromAddress:sender,toAddress:recipient,slippage:String(slippageBps/10000)})
 }else if(provider==='Jupiter'){
  headers['x-api-key']=token!;
  url='https://api.jup.ag/swap/v2/order?'+new URLSearchParams({inputMint:src.address,outputMint:dst.address,amount,slippageBps:String(slippageBps)})
 }else{
  headers.Authorization='Bearer '+token;check(chain(src.evmId)===chain(dst.evmId));
  url='https://api.1inch.com/swap/v6.1/'+src.evmId+'/quote?'+new URLSearchParams({src:src.address,dst:dst.address,amount,includeTokensInfo:'true'})
 }
 const observedMs=Date.now(),expiresMs=observedMs+15_000;
 const response=await send(url,{method:body?'POST':'GET',body,headers,redirect:'error',cache:'no-store',signal:AbortSignal.timeout(6000)});
 check(response.ok,'Provider unavailable');
 const json=await response.json();
 check(json&&!json.error&&Date.now()<expiresMs,'No current quote');
 let out:string,floor:string|null=null;
 switch(provider){
  case 'Relay':{
   const {currencyIn:i,currencyOut:o}=json.details||{};
   check(i?.currency.chainId===src.relayId&&o?.currency.chainId===dst.relayId&&eq(src,i.currency.address)&&eq(dst,o.currency.address)&&units(i.amount)===amount,'Relay route mismatch');
   out=units(o.amount);floor=units(o.minimumAmount);break
  }
  case 'LI.FI':{
   const a=json.action;
   check(a?.fromChainId===src.lifiId&&a.toChainId===dst.lifiId&&eq(src,a.fromToken.address)&&eq(dst,a.toToken.address)&&units(a.fromAmount)===amount,'LI.FI route mismatch');
   out=units(json.estimate.toAmount);floor=units(json.estimate.toAmountMin);break
  }
  case 'Jupiter':
   check(eq(src,json.inputMint)&&eq(dst,json.outputMint)&&units(json.inAmount)===amount,'Jupiter route mismatch');
   out=units(json.outAmount);floor=json.otherAmountThreshold?units(json.otherAmountThreshold):null;break;
  case '1inch':
   check(eq(src,json.srcToken?.address)&&eq(dst,json.dstToken?.address),'1inch route mismatch');
   out=units(json.dstAmount);break
 }
 if(floor!==null)check(BigInt(floor)<=BigInt(out),'Floor exceeds estimate');
 return {provider,amountIn:amount,amountOut:out,vendorFloor:floor,observedMs,expiresMs}
}
export async function observeCart(lines:RequestLine[],keys:Keys,send:Transport=fetch){
 check(lines.length>=1&&lines.length<=20);
 const observations:Observation[][]=[];
 // Bound the number of open connections even for a full cart.
 for(let i=0;i<lines.length;i+=4){
  observations.push(...await Promise.all(lines.slice(i,i+4).map(async line=>{
   const options=await Promise.allSettled(providers(line).map(p=>observe(p,line,keys,send)));
   return options.flatMap(x=>x.status==='fulfilled'?[x.value]:[])
  })))
 }
 return observations.map(a=>a.filter(x=>x.expiresMs>Date.now()))
}
