import React from "react"
import type {Bar} from '../../types'
import {amount} from '../../types'
export type CandleChartProps={bars:readonly Bar[],symbol:string,interval:'1m'|'1h'}
export function CandleChart({bars,symbol,interval}:CandleChartProps){
 const high=Math.max(...bars.map(b=>b[2])),low=Math.min(...bars.map(b=>b[3])),vol=Math.max(...bars.map(b=>b[5])),step=765/bars.length
 const y=(v:number)=>20+268*(high-v)/(high-low||1)
 const x=(i:number)=>6+step*(i+.5)
 const clock=(b:Bar)=>new Date(b[0]*60000).toISOString().slice(interval==='1m'?11:5,interval==='1m'?16:10)
 let ema=bars[0]![4]
 const series=bars.map((b,i)=>{ema+=(b[4]-ema)*2/13;return x(i)+','+y(ema)}).join(' ')
 const avg=bars.map((b,i)=>i<19?'':x(i)+','+y(bars.slice(i-19,i+1).reduce((s,v)=>s+v[4],0)/20)).join(' ')
 return <figure className="chart48" data-period={interval}><figcaption><strong>{amount(bars[bars.length-1]![4])}</strong> <span>Last close · {interval} · UTC</span></figcaption><div className="plot48">
 <svg viewBox="0 0 780 360" preserveAspectRatio="none" role="img" aria-label={symbol+' candles in UTC'}>
 {[0,1,2,3,4].map(i=><path key={i} d={'M0 '+(20+67*i)+'h780'} stroke="var(--rule48)" strokeDasharray="4 4"/>)}
 {bars.map((b,i)=><g key={b[0]} className={b[4]>=b[1]?'up48':'dn48'}><title>{clock(b)+' · O '+b[1]+' H '+b[2]+' L '+b[3]+' C '+b[4]+' V '+b[5]}</title>
 <path d={'M'+x(i)+' '+y(b[2])+'V'+y(b[3])} stroke="currentColor" strokeWidth="1.5"/><rect fill="currentColor" x={x(i)-step*.34} y={y(Math.max(b[1],b[4]))} width={step*.68} height={Math.max(1.7,Math.abs(y(b[4])-y(b[1])))}/><rect className="vol48" x={x(i)-step*.35} y={360-b[5]*55/(vol||1)} height={b[5]*55/(vol||1)} width={step*.7} fill="currentColor" opacity=".5"/></g>)}
 <polyline className="ema48" points={series} stroke="var(--violet48)" fill="none" strokeWidth="2.4"/>
 <polyline className="sma48" points={avg} stroke="var(--amber48)" fill="none" strokeWidth="2.6"/>
 </svg><div className="scale48">{[0,1,2,3,4].map(i=><span key={i}>{amount(high-(high-low)*i/4)}</span>)}</div></div>
 <div className="row48 axis48">{[0,.33,.66,1].map(i=><small key={i}>{clock(bars[Math.floor(i*(bars.length-1))]!)}</small>)}</div></figure>
}

