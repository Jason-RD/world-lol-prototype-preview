import React from 'react'
import type {Market,WalletView} from './types'
import {compact,change} from './types'
import {ShopHeader,WalletSummary,MarketTile,MarketPicker,CandleChart,LeverageControl,StopStatus,PerpTokenCard} from './shared'

export interface PerpsDeskProps {
 markets:readonly Market[]
 wallet:WalletView
 view:'grid'|'chart'|'partial'|'orders'|'limit'|'swing'
 symbol?:string
 root?:string
 size?:'phone'|'desktop'
}
export default function PerpsDesk({markets,wallet,view,symbol='BTC',root='./',size='desktop'}:PerpsDeskProps) {
 const page=(id:string)=>root+'pages/'+id+'/'+size+'.html'
 const desk=(sym:string)=>page(sym==='BTC'?'perps':'perps-'+sym.toLowerCase())
 const list=[...markets].sort((a,b)=>b.volume-a.volume||a.symbol.localeCompare(b.symbol))
 const m=list.find(x=>x.symbol===symbol)
 if(!m)return <p>Market snapshot unavailable. <a href={page('market-grid')}>See all markets</a></p>
 const delta=change(m)
 const grid=view==='grid',swing=view==='swing'
 return <div className="d48"><ShopHeader root={root} size={size} view="Perps"/>
 <main className="wrap48">
 <div className="toolbar48"><nav aria-label="Perp views" className="seg48"><a href={page('market-grid')} aria-current={grid?'page':undefined}>Market grid</a><a href={desk(symbol)} aria-current={grid?undefined:'page'}>Advanced</a></nav>
 <a className="sub48" href={page('positions')}>Open orders →</a></div>
 {grid?<><div className="title48"><div><h1>Perp markets</h1><p>Estimated 24h volume · Highest first · Dec 25 UTC</p></div><MarketPicker root={root} items={list} path={desk}/></div>
 <section className="grid48" aria-label="Perpetual markets">{list.map(row=><MarketTile key={row.symbol} item={row} href={desk(row.symbol)} root={root}/>)}</section><p>Each tile compares the first and last hourly close. Choose a market to open its chart. No orders are sent.</p>
 </>:<>
 <div className="ticker48"><MarketPicker root={root} items={list} path={desk} selected={m.symbol}/>
 <div><small>24h change</small><b className={delta>=0?'up48':'dn48'}>{delta>0?'+':''}{delta.toFixed(2)}%</b></div>
 <div><small>Est. volume</small><b>{compact(m.volume)}</b></div>
 <div><small>Funding / h</small><b>{(m.funding*100).toFixed(5)}%</b></div></div>
 {(view==='partial'||view==='orders')&&<StopStatus state="partial" symbol={symbol} ordersHref={view==='orders'?'#open-orders':page('positions')}/>}
 {view==='orders'&&<section className="panel48" id="open-orders"><h2>Open orders</h2><div className="row48"><b>BTC · Limit</b><span>Partly filled</span><span>Stop pending</span></div><p>Design example · Check the confirmed position size before relying on a stop.</p></section>}
 <div className="layout48">
 <section data-swing={swing?'yes':'no'} className="panel48 graph48">
 <div className="row48"><div className="seg48">{['Day','Swing'].map((t,i)=><button key={t} type="button" aria-pressed={swing===(i===1)} data-horizon={i===1?'yes':'no'}>{t}</button>)}</div><span className="sub48">Dec 25 · Replay</span></div>
 <CandleChart bars={m.day} interval="1m" symbol={m.symbol}/>
 <CandleChart bars={m.swing} interval="1h" symbol={m.symbol}/>
 <div className="legend48" role="group" aria-label="Indicators"><b>Indicators</b><label><input type="checkbox" data-line="ema48" defaultChecked/> EMA 12</label><label><input type="checkbox" data-line="sma48"/> MA 20</label><label><input type="checkbox" data-line="vol48" defaultChecked/> Volume</label></div>
 <p>Recorded candles · The day and swing views end at different times. Market changes only update the display.</p></section>
 <aside className="panel48 ticket48"><div className="row48"><h2>Order preview</h2><span className="demo48">Demo</span></div>
 <WalletSummary available={wallet.available} equity={wallet.equity}/>
 <div className="row48"><b>{view==='limit'||view==='partial'||view==='orders'?'Limit':'Market'}</b><span>{symbol} · Long</span></div>
 <LeverageControl cap={m.cap}/>
 <div className="row48"><span>Builder fee per fill</span><b>0.10%</b></div>
 <p>Every fill earns Demo LOL on the fee world.lol collects. Leverage increases the risk of loss.</p>
 <a className="cta48" href={page(view==='partial'?'positions':'partial-stop')}>{view==='partial'?'Review open orders':'Preview a partial fill'}</a>
 <small>Design preview · No real funds</small></aside></div></>}
 <section className="tokens48"><div><h2>Perp Tokens</h2><p>Ensemble manages leverage. No liquidation management for you. You can still lose your entire position.</p><a className="sub48" href={page('perp-tokens')}>Compare all →</a></div>
 <PerpTokenCard symbol="iVOL" exposure="6× long BTC" tone="blue" href={page('ivol')}/><PerpTokenCard symbol="VOL" exposure="6× short BTC" tone="ink" href={page('vol')}/><PerpTokenCard symbol="BEAR" exposure="2× short basket" tone="red" href={page('bear')}/></section>
 <p>world.lol charges 0.25% each way. Earn 2× LOL on buys and 1× on sells. Ensemble charges 0.10% on deposit and 0.30% on withdrawal separately.</p>
 </main></div>
}
export {PerpsDesk}

