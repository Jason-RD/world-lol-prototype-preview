import React from "react"
import type {Market} from '../../types'
import {amount,compact,change} from '../../types'
export type MarketTileProps={item:Market,href:string,root:string}
export function MarketTile({item:m,href,root}:MarketTileProps){
 const marks=m.bars.map(x=>x[4]),min=Math.min(...marks),span=Math.max(...marks)-min
 const line=marks.map((v,i)=>[i*260/(marks.length-1),68-60*(v-min)/(span||1)].join(',')).join(' ')
 const delta=change(m)
 return <a className={'mkt48 '+(delta>=0?'up48':'dn48')} href={href}><div className="row48"><img width="34" height="34" src={root+'assets/logos/'+m.logo+'.webp'} alt=""/><b>{m.symbol}</b><small>{m.cap}× max</small></div>
 <div className="row48"><strong>{amount(marks[marks.length-1]!)}</strong><span className="move48">{delta>0?'+':''}{delta.toFixed(2)}%</span></div>
 <svg viewBox="0 0 260 78" role="img" aria-label={m.symbol+' · hourly closes'}><path d="M0 40H260" stroke="var(--rule48)" strokeDasharray="3 4"/><polygon points={'0,78 '+line+' 260,78'} fill="currentColor" opacity=".07"/><polyline points={line} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round"/></svg>
 <div className="row48"><small>Est. volume</small><b>{compact(m.volume)}</b></div></a>
}
