import React from "react"
export type FeeBreakdownProps={side:'deposit'|'withdrawal',amount:string,shop:string,external:string,credit:string}
export function FeeBreakdown({side,amount,shop,external,credit}:FeeBreakdownProps){
 const buy=side==='deposit'
 return <section className="fees48"><h3>{buy?'Buy':'Sell'} · ${amount}</h3><dl>
 <div><dt>world.lol · 0.25%</dt><dd>${shop}</dd></div>
 <div><dt>Ensemble {side} · {buy?'0.10%':'0.30%'}</dt><dd>${external}</dd></div>
 <div><dt>{buy?'2×':'1×'} Demo LOL</dt><dd>{credit} LOL</dd></div></dl><p>Only the shop fee counts for LOL. The Ensemble charge is included in the {buy?'deposit':'withdrawal'} amount.</p></section>
}
