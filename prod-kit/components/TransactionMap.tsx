'use client'
import {useEffect,useState} from 'react';
import {bestQuote} from '../checkout.js'
export type OrderLine={id:string;asset:string;address:string;chain:string;cents:number;allowed:boolean;ensemble?:boolean}
export type Funding={key:string;chain:string;asset:string;spendableCents:number;stable:boolean}
export type Candidate={
 quoteId:string;cartVersion:string;expiresMs:number;delivery:(Omit<OrderLine,'id'|'allowed'>&{lineId:string;minOutAtoms:string})[];
 sources:{key:string;debitCents:number}[];storeCents:number;gasCents:number;bridgeCents:number;totalCents:number;lolHundredths:number;
 prompts:{id:string;network:string;account:string}[];steps:{id:string;kind:string;provider:string;network:string;lineIds:string[];promptId?:string;source:string}[]
}
export type ReviewProps={cartVersion:string;lines:OrderLine[];funds:Funding[];restricted:boolean;candidates:Candidate[];override?:string}
const cash=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(n/100);
export function TransactionMap(props:ReviewProps){
 const [now,setClock]=useState<number|null>(null);
 useEffect(()=>{const tick=()=>setClock(Date.now());tick();const t=setInterval(tick,500);return()=>clearInterval(t)},[]);
 if(now===null)return <p role="status">Checking route times…</p>;
 const q:Candidate|null=bestQuote(props.candidates,{...props,now},props.override);
 if(!q)return <p role="alert">Refresh the route and check your balances.</p>;
 return <section className="wl-review" aria-label="Order review">
  <h2>One order · {q.delivery.length} coins</h2>
  <ul>{q.delivery.map(x=><li key={x.lineId}>{x.asset} on {x.chain} · {cash(x.cents)} · at least {x.minOutAtoms} base units to <code>{x.address}</code></li>)}</ul>
  <dl>{([['Store fee',q.storeCents],['Network',q.gasCents],['Bridge',q.bridgeCents],['Total',q.totalCents]] as const).map(([name,n])=><div key={name}><dt>{name}</dt><dd>{cash(n)}</dd></div>)}</dl>
  <p>{q.lolHundredths/100} LOL estimated · {Math.ceil((q.expiresMs-now)/1000)} seconds left</p>
  <details open><summary>Transaction map · {q.prompts.length} signatures</summary>
  <ol>{q.steps.map(s=><li key={s.id}>{s.kind.replaceAll('_',' ')} · {s.provider} on {s.network} · {s.promptId?'Signature '+(q.prompts.findIndex(p=>p.id===s.promptId)+1):'Automatic'}</li>)}</ol></details>
  <button disabled>Buying opens soon</button>
 </section>
}
