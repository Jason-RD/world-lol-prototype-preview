// No implicit network work or HTML from data providers.
export const escapeText=value=>String(value??'').replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]));
export const usd=n=>Number.isFinite(n)?n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:Math.abs(n)<1?8:2}):'Not checked';
export const percent=p=>Number.isFinite(p)?(p>0?'+':'')+p.toFixed(2)+'%':'—';
export function eligible(c,now=Date.now()){
 return !!(c?.id&&c.sale===true&&!c.stock&&!c.counsel&&!c.blocked&&!c.restricted&&c.safety?.state==='passed'&&Number.isFinite(c.safety.validUntilMs)&&c.safety.validUntilMs>now)
}
export function trace(points,maxGap=Infinity){
 const l=(points||[]).filter(x=>Array.isArray(x)&&Number.isFinite(x[0])&&Number.isFinite(x[1])&&x[1]>0);
 if(l.length<2||l.some(([t],i)=>i&&t<=l[i-1][0]))return '';
 const start=l[0][0],dt=l.at(-1)[0]-start,lo=Math.min(...l.map(x=>x[1])),hi=Math.max(...l.map(x=>x[1]));
 const d=l.map(([t,n],i)=>(i&&t-l[i-1][0]<=maxGap?'L':'M')+((t-start)*300/dt).toFixed(2)+' '+(hi===lo?90:135-90*(n-lo)/(hi-lo)).toFixed(2)).join('');
 return d.includes('L')?d:''
}
export function card(c,{window='24h',now=Date.now()}={}){
 const q=c.windows?.[window],path=trace(q?.points,q?.maxGapMs);
 const logo=/^[\w.-]+\.(png|webp|jpg|svg)$/i.test(c.logo)?'<img alt="" src="./logos/'+c.logo+'" width="32" height="32">':'';
 const url=c.ensemble?'perps/tokens/'+encodeURIComponent(c.sym):'coin/'+encodeURIComponent(c.id);
 return `<article class="wl-card" data-key="${escapeText(c.id)}"><a href="#/${escapeText(url)}">${path?`<svg viewBox="0 0 300 180" preserveAspectRatio="none" aria-label="Price history"><path d="${path}" vector-effect="non-scaling-stroke"/></svg>`:'<small>History unavailable</small>'}<b>${logo}${escapeText(c.sym)}</b><strong>${usd(c.px)}</strong><span>${escapeText(window.toUpperCase())} · ${percent(q?.change)}</span><small>Volume ${usd(q?.volume)} · Pool ${usd(c.pool)}</small></a>${eligible(c,now)?`<button data-quick="${escapeText(c.id)}" aria-label="Add ${escapeText(c.sym)}">+</button>`:''}</article>`
}
export function mount(root,{getToken,onAdd}){
 const ctrl=new AbortController();
 root.addEventListener('click',e=>{
  const id=e.target.closest('[data-quick]')?.dataset.quick;if(!id)return;
  const token=getToken(id);
  if(eligible(token)&&token.id===id)onAdd(token)
 },{signal:ctrl.signal});
 return {dispose:()=>ctrl.abort(),render(rows,window){
  const byId=new Map([...root.children].map(n=>[n.dataset.row,n]));
  rows.forEach((r,i)=>{
   let n=byId.get(r.id);
   if(!n){n=root.ownerDocument.createElement('section');n.dataset.row=r.id}
   const html='<h2>'+escapeText(r.title)+'</h2><div class="wl-track">'+r.items.map(x=>getToken(x.id)).filter(Boolean).map(c=>card(c,{window})).join('')+'</div>';
   if(n._render!==html){n.innerHTML=html;n._render=html}
   if(n!==root.children[i])root.insertBefore(n,root.children[i]||null);
   byId.delete(r.id)
  });
  for(const n of byId.values())n.remove()
 }}
}
