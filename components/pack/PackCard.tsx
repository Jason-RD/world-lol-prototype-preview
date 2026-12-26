import React from "react"
export interface PackCardProps {lines:readonly {symbol:string,amount:string}[],total:string,href:string,autoFilled?:boolean}
export function PackCard({lines,total,href,autoFilled}:PackCardProps){
 return <section className="panel48 pack48"><small>Solana · Spot pack</small><h2>{autoFilled?'Two picks + a Solana trend':'Three spot picks'}</h2>
 {autoFilled&&<p>PUMP was the top eligible Solana trend missing from both wallets.</p>}
 <div className="thirds48">{lines.map(t=><div key={t.symbol}><b>{t.symbol}</b><small>${t.amount}</small></div>)}</div>
 <a className="cta48" href={href}>Add 3 · Cart total ${total}</a></section>
}
