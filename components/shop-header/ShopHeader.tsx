import React from "react"
export type ShopHeaderProps={root:string,view:'Spot'|'Perps'|'Perp Tokens'|'Cart'|'Portfolio',size?:'desktop'|'phone'}
export function ShopHeader({root,view,size='desktop'}:ShopHeaderProps){
 const path=(id:string)=>root+'pages/'+id+'/'+size+'.html'
 return <header className="top48"><a aria-label="world.lol home" href={path('home')}><img className="brand48" alt="world.lol" src={root+'assets/brand/world-lol-wordmark-light.svg'}/></a>
 <nav aria-label="Shop">{([['Spot','home'],['Perp Tokens','perp-tokens'],['Perps','market-grid'],['Portfolio','your-coins'],['Cart','cart']] as const).map(([title,id])=><a key={id} aria-current={title===view?'page':undefined} href={path(id)}>{title}</a>)}</nav><span className="demo48">Demo</span><button type="button" data-theme-toggle="" aria-label="Toggle light and dark theme">◐</button></header>
}
