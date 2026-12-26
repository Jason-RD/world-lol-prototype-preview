// Gross historical share marks. No execution, no derived synthetic history.
export function position({token,marks,amount,basis='cash',fraction=0.5}){
 const w=marks,weight=token.of.find(x=>x[0]==='bitcoin')?.[1]/100;
 const beta=token.lev*token.side;
 if(!Number.isFinite(amount)||amount<=0||amount>1e9||!(fraction>0&&fraction<=1))throw RangeError('Enter an amount from $0.01 to $1 billion.');
 if(!Number.isFinite(beta)||!beta||!(weight>0&&weight<=1))throw RangeError('BTC weight unavailable.');
 if(![w?.baselineNavPerShareUsd,w?.endNavPerShareUsd].every(v=>Number.isFinite(v)&&v>0))return null;
 const requested=basis==='btc'?Math.round(100*amount*fraction/(Math.abs(beta)*weight))/100:amount;
 const hedge=basis==='btc'&&token.sym==='VOL';
 if(hedge&&(!Number.isFinite(token.vaultSize)||token.vaultSize<100))return null;
 const principal=Number.isFinite(token.vaultSize)?Math.min(requested,Math.floor(token.vaultSize/100)*10):requested;
 const units=principal/w.baselineNavPerShareUsd;
 return {principal,capped:principal<requested,units,notional:principal*beta,btc:principal*beta*weight,marked:units*w.endNavPerShareUsd,move:(w.endNavPerShareUsd/w.baselineNavPerShareUsd-1)*100,weight,offset:basis==='btc'?amount+principal*beta*weight:null}
}
