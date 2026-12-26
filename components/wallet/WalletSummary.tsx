import React from "react"
export interface WalletSummaryProps {available:string,equity:string,after?:string}
export function WalletSummary({available,equity,after}:WalletSummaryProps){
 return <section className="cash48" aria-label="Shared Demo wallet"><div><small>Available</small><strong>${available}</strong></div><div><small>{after?'After this preview':'Total equity'}</small><strong>${after??equity}</strong></div></section>
}
