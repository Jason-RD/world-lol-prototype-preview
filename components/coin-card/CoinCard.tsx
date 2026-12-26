import React from "react"
export interface CoinCardProps {symbol:string, network:string, amount:string,logo:string,detail?:string}
export function CoinCard({symbol,network,amount,logo,detail}:CoinCardProps){
 return <div className="coin48"><img alt="" width="36" height="36" src={logo}/><div><strong>{symbol}</strong><small>{network}</small></div><div><b>{amount}</b>{detail&&<small>{detail}</small>}</div></div>
}
