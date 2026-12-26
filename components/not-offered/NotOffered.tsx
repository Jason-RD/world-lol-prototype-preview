import React from "react"
export interface NotOfferedProps {product:'Perps'|'Perp Tokens',spotHref:string}
export function NotOffered({product,spotHref}:NotOfferedProps){
 return <section className="panel48 off48"><span className="demo48">Preview only</span><h1>{product} aren’t offered here</h1><p>You can still browse spot coins and review your portfolio.</p><a className="cta48" href={spotHref}>Shop Spot</a></section>
}
