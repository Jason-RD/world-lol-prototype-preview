export type Scope={id:string;kind:'native'|'representation'|'contract';measured:string;chain:string;contract:string|null}
export type Dot={rank:number;address:string;label:string|null;role:string;share:number|null;balance:string|null;external:boolean;x:number;y:number;r:number;citation:string|null}
export type Link={sender:string;recipient:string;amount:string;url:string;at:string;asset:string;kind:string}
export type Graph={nodes:Dot[];links:Link[];groups:{members:string[]}[];top10:number|null;top50:number|null;approx:boolean}
export type Flow={days:number;id:string;chain:string;contract:string|null;address:string;complete:boolean;balance:number;net:number;at:string;url:string}
export type Measurement={scope:Scope;data_status:'pending_index'|'wrapped_proxy_labeled'|'verified_onchain';count:number|null;at:string|null;graph:Graph|null;activity:Flow[];sources:{name:string;field:string;at:string;url:string}[]}
export type Asset={id:string;symbol:string;name:string;rank:number;px:number;cap:number|null;series:number[][];change:(number|null)[];odd:number;market:{at:string;vol:number;move:number|null;ratio:number|null;buys:number|null;sells:number|null;odd:boolean};measurements:Measurement[];background:string;origin:string|null;ref:string|null;source:string;events:{body:string;kind:string;at:string;url:string}[];posts:{url:string;at:string;name:string;handle:string;likes:number;reposts:number;reason:string}[];trend:{name:string;slug:string;date:string;start:number;end:number}|null;whale:[string,number,number]|null}
export type Wallet={chain:string;address:string;label:string|null;role:string;citation:string|null;observed:{scope:Scope;rank:number;at:string;share:number|null;balance:string|null}[];flows:Flow[];links:(Link&{measured:string;id:string})[];moves:{at:string;amount:number;symbol:string;direction:string;url:string}[];portfolio:{positions:{symbol:string;id:string|null;name:string;cents:number;balance:string;contract:string}[];at:string;url:string}|null}
export type Market={symbol:string;id:string;max:number;change:number;volume:number;bars:[number,number,number,number,number][];at:number}
export type Snapshot={tokens:Record<string,Asset>;wallets:Record<string,Wallet>;images:Record<string,string>;wordmark:string;darkmark:string;revision:string;perps:Market[];products:Record<string,{value:{mark:number[]};source:string;date:string}>}
export const date=(s:string)=>new Date(s).toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'})
export const short=(a:string)=>a.length<16?a:a.slice(0,7)+'…'+a.slice(-5)
export const fmt=(v:number,d=2)=>v.toLocaleString('en-US',{maximumFractionDigits:d})
export const money=(v:number|null)=>v==null?'—':'$'+new Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:2}).format(v)
export const price=(v:number)=>'$'+v.toLocaleString('en-US',v>=1?{minimumFractionDigits:2,maximumFractionDigits:4}:{maximumSignificantDigits:5})
export const pct=(n:number|null)=>n===null?'—':n>0&&n<0.01?'<0.01%':fmt(n)+'%'
export const chain=(c:string):string=>({bnb:'BNB Chain',hyperevm:'HyperEVM',xrpl:'XRP Ledger',xlayer:'X Layer',etc:'Ethereum Classic'} as Record<string,string>)[c]||c.charAt(0).toUpperCase()+c.slice(1)
export const scopeName=(s:Scope)=>s.kind==='native'?'Native '+s.measured:s.measured+' · '+chain(s.chain)+(s.kind==='representation'?' wrapper':'')
export const role=(r:string):string=>({cex_hot:'Exchange hot wallet',service:'Service',contract:'Contract',burn:'Burn address',locked:'Locked',unclassified:'Unclassified'} as Record<string,string>)[r]||r
export function tokenURL(id:string,contract?:string|null){return 'token.html#'+encodeURIComponent(id)+(contract?'?scope='+encodeURIComponent(contract):'')}
export function walletURL(c:string,a:string,s?:Scope){return 'wallet.html#'+c+'_'+a+(s?'?asset='+s.id+'&scope='+(s.contract||'native'):'')}
export function covered(m:Measurement|undefined):m is Measurement{
 if(!m||m.data_status==='pending_index'||!m.sources.length)return false
 const s=m.scope
 if(s.kind==='representation')return !!s.contract&&m.data_status==='wrapped_proxy_labeled'
 return m.data_status==='verified_onchain'&&(s.kind==='native'?s.contract===null:!!s.contract)
}
export const usable=(m?:Measurement)=>covered(m)&&m.count!=null&&Number.isSafeInteger(m.count)&&m.count>=100
export function components(g:Graph,scope:Scope){
 const adj=new Map<string,Set<string>>(),all=new Set(g.nodes.map(x=>x.address))
 for(const l of g.links){
  if(l.asset!==scope.contract||!all.has(l.sender)||!all.has(l.recipient)||l.sender===l.recipient)continue
  for(const [a,b] of [[l.sender,l.recipient],[l.recipient,l.sender]] as const){
   const peers=adj.get(a)||new Set<string>();peers.add(b);adj.set(a,peers)
  }
 }
 const seen=new Set<string>(),groups:string[][]=[]
 for(const start of adj.keys()){
  if(seen.has(start))continue
  const todo=[start],group:string[]=[]
  while(todo.length){const a=todo.pop()!;if(seen.has(a))continue;seen.add(a);group.push(a);todo.push(...adj.get(a)??[])}
  groups.push(group)
 }
 return groups.sort((a,b)=>b.length-a.length)
}
export function flowState(f?:Flow){
 if(!f?.complete||!Number.isFinite(f.net)||!Number.isFinite(f.balance)||f.balance-f.net<0)return 'Not checked'
 const limit=(f.balance-f.net)*.01
 return f.net>limit?'Adding':f.net< -limit?'Trimming':'Holding'
}
export const matchFlow=(list:Flow[],s:Scope,a:string,days:number)=>list.find(f=>f.id===s.id&&f.contract===s.contract&&f.chain===s.chain&&f.address===a&&f.days===days)
export function lookup(s:Snapshot,q:string){
 const k=q.trim().toLowerCase()
 const list=Object.values(s.tokens)
 const grade=(a:Asset)=>[a.symbol.toLowerCase()===k,a.name.toLowerCase()===k,a.symbol.toLowerCase().startsWith(k),a.name.toLowerCase().startsWith(k),(a.name+' '+a.symbol).toLowerCase().includes(k)].indexOf(true)
 return list.filter(a=>grade(a)>=0).sort((a,b)=>grade(a)-grade(b)||a.rank-b.rank)
}
