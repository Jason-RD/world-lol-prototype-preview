// Pure functions. Stable IDs survive category and window changes.
const finite=Number.isFinite;
const ratio=(a,b)=>finite(a)&&b>0?a/b:null;
const clamp=n=>Math.min(1,Math.max(0,n));
const strength=x=>clamp(Math.log1p(Math.max(0,x||0))/24);
const impact=x=>clamp(Math.log1p(Math.abs(x||0))/4);
const tie=(a,b)=>b.volume-a.volume||b.depthUsd-a.depthUsd||a.id.localeCompare(b.id);
function weighted(input,key,low,opt){
 const {score:w}=opt;
 const pool=input.filter(x=>finite(x[key])), actual=pool.filter(x=>x.reference===x.active);
 const a=(actual.length>=opt.minimum?actual:pool).sort((x,y)=>(low?1:-1)*(x[key]-y[key])||tie(x,y));
 let pos=0;
 return a.slice(0,Math.max(opt.minimum,Math.ceil(a.length*opt.breadth))).map((x,i)=>{
  if(i&&a[i-1][key]!==x[key])pos=i;
  const move=key==='change'?impact(x.change):impact(x.change)*.65+.35*(x.change>0);
  return {...x,signal:x[key],score:w.signal*(1-pos/Math.max(1,a.length-1))+w.volume*strength(x.volume)+w.momentum*move+w.affinity*x.affinity}
 }).sort((x,y)=>y.score-x.score||tie(x,y)).slice(0,opt.cap)
}
function arrange(rows,order=[]){
 const index=new Map(order.map((s,i)=>[s,i]));
 return rows.sort((a,b)=>(index.get(a.id)??1e5)-(index.get(b.id)??1e5)||b.priority-a.priority||a.id.localeCompare(b.id))
}
export function buildRows(catalog,opt,{window='24h',order,profile={},blocked=[],owned=[],unowned=false}={}){
 const [move,vol,pace]=opt.windows[window],deny=new Set(blocked),held=new Set(owned);
 const records=[],symbols=new Set();
 for(const c of catalog){
  const id=c.id,key=c.identity||c.sym.toUpperCase();
  if(deny.has(id)||!finite(c.px)||c.px<=0||symbols.has(key)||unowned&&held.has(key))continue;
  symbols.add(key);
  const change=c[move],volume=c[vol]??c.dex??c.vol,tx=finite(c.buys)&&finite(c.sells)?c.buys+c.sells:null;
  const affinity=(c.home===profile.homeChain?0.45:0)+(c.cats.some(k=>profile.interests?.includes(k))?.4:0)+(!held.has(key)?.15:0);
  const sub=(x,y)=>finite(x)&&finite(y)?Math.abs(x-y):null;
  records.push({id,active:window,change,volume,reference:c[vol]==null?'24h':window,depthUsd:c.pool||0,affinity,
   abs:finite(change)?Math.abs(change):null,pool:c.pool,pace:pace&&finite(c[pace])?Math.min(opt.paceCap,c[pace]):null,
   turnover:ratio(volume,c.mcap),flow:ratio(c.buys,tx),trades:tx,ticket:ratio(c.dex,tx),depth:ratio(c.pool,volume),
   venues:c.venues,holders:c.holders,age:c.age,mcap:c.mcap,d1:c.d1,d7:c.d7,d30:c.d30,gap:sub(c.d1,c.d7),trend:sub(c.d7,c.d30),
   backing:ratio(c.pool,c.mcap),fdv:c.fdv,chains:c.chains.length})
 }
 const rows=[];
 for(const [id,title,key,mode] of opt.filters){
  const items=weighted(records,key,mode==='low',opt);
  if(items.length<opt.minimum)continue;
  const mean=items.reduce((n,x)=>n+x.score,0)/items.length;
  const preference=(profile.favorites||[]).includes(id)?.25:0;
  rows.push({id,title,key,items,priority:mean+preference+(id==='flow'?.15:0)})
 }
 return arrange(rows,order)
}
export function navStats(points){
 if(!points||points.length<2||points.some(([t,v],i)=>!finite(t)||!finite(v)||v<=0||i&&t<=points[i-1][0]))return null;
 const start=points[0][1],end=points.at(-1)[1];
 let high=start,low=start,draw=0,total=0,count=0;
 for(let i=1;i<points.length;i++){
  const [t,v]=points[i];high=Math.max(high,v);low=Math.min(low,v);draw=Math.max(draw,1-v/high);
  if(t-points[i-1][0]===3600000){total+=Math.abs(v/points[i-1][1]-1);count++}
 }
 return {start,end,change:100*(end/start-1),range:100*(high/low-1),draw:100*draw,bounce:100*(end/low-1),activity:count?100*total/count:null}
}
export function navRows(tokens,opt,{window='24h',order,preferred,asOf}={}){
 const step=3600000*opt.windows[window][3],rows=[],w=opt.navWeights;
 for(const lag of opt.navOffsets){
  // Overlap long lookbacks so the full 30-day sample fits inside the dated series.
  const to=asOf-lag*Math.min(step,14*86400000),from=to-step;
  const list=tokens.flatMap(c=>{
   const points=c.h.filter(([t])=>t>=from&&t<=to),s=navStats(points);
   return s?[{id:c.id,s,points,volume:0,depthUsd:c.vaultSize,affinity:+(preferred===c.sym)}]:[]
  });
  for(const [key,label] of opt.navMetrics){
   const items=list.filter(x=>finite(x.s[key])).map(x=>{
    const signal=x.s[key],score=w.signal*list.filter(y=>y.s[key]<signal).length/list.length+w.momentum*impact(x.s.change)+w.size*strength(x.depthUsd)+w.affinity*x.affinity;
    return {...x,signal,score}
   }).sort((a,b)=>b.score-a.score||tie(a,b));
   if(items.length>=opt.minimum)rows.push({id:'nav-'+key+lag,key,title:label,from,to,items,priority:items[0].score-lag*.25})
  }
 }
 return arrange(rows,order)
}
