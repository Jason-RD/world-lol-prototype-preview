// A copied ticket is just a draft. Never carry a limit, TP/SL, position ID or approval.
export const examples=Object.freeze([
 {side:1,amount:100,leverage:5},{side:-1,amount:50,leverage:2},{side:1,amount:25,leverage:3}
].map(Object.freeze));
export function copyTicket(id,book){
 if(!/^[0-2]$/.test(String(id))||book!=='paper')throw new RangeError('Only practice tickets can be copied');
 const r=examples[Number(id)];
 return {m:'BTC',side:r.side,lev:r.leverage,stake:r.amount,type:'mkt',lim:0,win:null,stop:null}
}
