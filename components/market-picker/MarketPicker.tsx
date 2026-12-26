import React from "react"
import type {Market} from '../../types'
import {compact} from '../../types'
export interface MarketPickerProps {items:readonly Market[],selected?:string,path:(symbol:string)=>string,root:string}
export function MarketPicker({items,selected,path,root}:MarketPickerProps){
 const list=[...items].sort((a,b)=>b.volume-a.volume||a.symbol.localeCompare(b.symbol))
 return <details className="pick48"><summary>{selected?<><img width="31" height="31" alt="" src={root+'assets/logos/'+list.find(m=>m.symbol===selected)?.logo+'.webp'}/>{selected} <span>Perp</span></>:'All markets'} <span>⌄</span></summary>
 <div className="choices48"><small>Estimated volume · 24h ↓</small>{list.map(m=><a key={m.symbol} href={path(m.symbol)} aria-current={selected===m.symbol?'page':undefined}><img width="22" height="22" alt="" src={root+'assets/logos/'+m.logo+'.webp'}/><b>{m.symbol}</b><span>{compact(m.volume)}</span></a>)}</div></details>
}
