import React from "react"
export interface PerpTokenCardProps {symbol:string, exposure:string, href:string, tone:'red'|'blue'|'ink'}
export function PerpTokenCard({symbol,exposure,href,tone}:PerpTokenCardProps){
 return <a className={'pt48 '+tone} href={href}><small>Buy 2× · Sell 1× LOL</small><strong>{symbol} <span>↗</span></strong><span>{exposure}</span></a>
}
