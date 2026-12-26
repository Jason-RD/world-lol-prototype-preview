import React from 'react'
import type {WalletView} from './types'
import {ShopHeader,WalletSummary,FeeBreakdown,CoinCard,NotOffered,PackCard,PerpTokenCard} from './shared'
export interface PreviewProps {scene:string,root:string,size:'phone'|'desktop',wallet:WalletView}
export function Views({scene,root,size,wallet}:PreviewProps){
 const link=(id:string)=>root+'pages/'+id+'/'+size+'.html'
 const isPack=scene.startsWith('pack-'),off=scene.startsWith('not-offered'),product=scene==='not-offered-perps'?'Perps':'Perp Tokens'
 const pack=[{symbol:'SOL',amount:'50.00'},{symbol:'JUP',amount:'25.00'},{symbol:'PUMP',amount:'25.00'}]
 const mark=(name:string)=>root+'assets/logos/'+name+'.webp'
 return <div className="d48"><ShopHeader root={root} size={size} view={isPack?'Cart':off?product:scene==='fees'?'Perp Tokens':'Portfolio'}/><main className="wrap48 narrow48">
 {off?<NotOffered product={product} spotHref={link('home')}/>:scene==='fees'?<>
 <h1>Perp Token fees</h1><p>On the world.lol fee, a Perp Token buy earns 2× Demo LOL and a redemption earns 1×. The two examples use the same $100 amount and the first Demo era.</p>
 <div className="duo48"><FeeBreakdown side="deposit" amount="100.00" shop="0.25" external="0.10" credit="50"/><FeeBreakdown side="withdrawal" amount="100.00" shop="0.25" external="0.30" credit="25"/></div>
 <p>Before network costs, a $100 purchase costs $100.25 and $99.90 goes into the product. A $100 gross redemption leaves $99.45 after both fees. These examples exclude changes in price.</p>
 <div className="duo48"><PerpTokenCard symbol="iVOL" exposure="6× long BTC" href={link('ivol')} tone="blue"/><PerpTokenCard symbol="VOL" exposure="6× short BTC" href={link('vol')} tone="ink"/></div>
 <a className="sub48" href={link('perp-tokens')}>All Perp Tokens →</a></>:isPack?<>
 <h1>{scene==='pack-cart'?'Your Solana pack':'Check out'}</h1><p>Three spot coins · One chain · Demo only</p>
 <div className="duo48"><section className="panel48"><h2>Three coins</h2>
 {pack.map((m,i)=><CoinCard key={m.symbol} symbol={m.symbol} network={i===2?'Top eligible Solana trend':'Solana'} amount={'$'+m.amount} logo={mark(['solana','jupiter-exchange-solana','pump-fun'][i]!)}/>)}
 <p>Two qualifying holdings. PUMP fills the third slot because it was the highest eligible Solana trend neither wallet held.</p></section>
 <section className="panel48 stack48"><h2>Order preview</h2><div className="row48"><span>Spot coins</span><b>$100.00</b></div><div className="row48"><span>world.lol · 0.25%</span><b>$0.25</b></div><div className="row48"><span>Network</span><b>$0.03</b></div><div className="row48"><b>Cart total</b><b>$100.28</b></div><WalletSummary {...wallet} after="4,039.72"/>
 {scene==='pack-cart'?<a className="cta48" href={link('pack-checkout')}>Check out · $100.28</a>:<><p>One signature in the Demo example. No transaction is sent.</p><a className="cta48" href={link('wallet-pack')}>Back to the pack</a></>}</section></div></>:<>
 <h1>Your coins</h1><p>One Demo wallet for Spot, Perp Tokens and Perps. On Perp Tokens, the 0.25% shop fee earns 2× LOL on buys and 1× on sells. Ensemble charges 0.10% to deposit or 0.30% to withdraw separately.</p>
 <WalletSummary {...wallet}/><div className="duo48"><section className="panel48 stack48"><h2>Portfolio breakdown</h2><div className="row48"><span>Available stablecoins</span><b>$4,140.00</b></div><div className="row48"><span>Spot coins</span><b>$1,727.59</b></div><div className="row48"><a href={link('perp-tokens')}>Perp Tokens</a><b>$0.00</b></div><div className="row48"><a href={link('market-grid')}>Perps margin</a><b>$0.00</b></div><div className="row48"><span>Open P&amp;L</span><b>$0.00</b></div><a className="cta48" href={link('cart')}>Preview a mixed cart</a></section><PackCard lines={pack} total="100.28" autoFilled href={link('pack-cart')}/></div>
 <p>These screens share a fixed example balance. Cart previews show the remaining cash without changing any holdings.</p></>}
 </main></div>
}

