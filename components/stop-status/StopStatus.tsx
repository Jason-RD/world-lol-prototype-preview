import React from "react"
export type StopStatusProps={state:'partial'|'waiting'|'active',symbol:string,ordersHref:string}
export function StopStatus({state,symbol,ordersHref}:StopStatusProps){
 const partial=state==='partial',active=state==='active'
 return <aside className={'stop48 '+(active?'okay48':'')} role="status"><div className="badge48">{active?'✓':'!'}</div><div><small>{symbol} · {partial?'Partly filled':active?'Stop confirmed':'Waiting for confirmation'}</small>
 <h2>{active?'Your stop is active':'Your stop is not active yet'}</h2>
 <p>{partial?'Part of your order filled. The attached stop does not protect that part yet. Check the open position and the rest of the order.':active?'The stop is confirmed for the displayed position. The fill price may differ from the trigger.':'The stop has been requested. Until it is confirmed, treat the position as unprotected.'}</p><a href={ordersHref}>Review open orders →</a></div></aside>
}
