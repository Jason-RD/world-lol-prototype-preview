export type Bar=[utcMinute:number,open:number,high:number,low:number,close:number,volume:number]
export interface Market {symbol:string,logo:string,volume:number,funding:number,cap:number,bars:Bar[],swing:Bar[],day:Bar[]}
export interface WalletView {available:string,equity:string}
export const amount=(x:number)=>'$'+x.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:x<1?6:x<100?4:2})
export const compact=(x:number)=>'$'+(x>=1e9?(x/1e9).toFixed(2)+'B':(x/1e6).toFixed(2)+'M')
export const change=(m:Market)=>100*(m.bars[m.bars.length-1]![4]/m.bars[0]![4]-1)
