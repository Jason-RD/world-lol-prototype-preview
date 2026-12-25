from playwright.sync_api import sync_playwright
from pathlib import Path as P
import os,json
with sync_playwright()as pw:
 b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM']} if 'CHROMIUM'in os.environ else {}))
 for w in [390,1440]:
  p=b.new_page(viewport=dict(width=w,height=844 if w==390 else 900),is_mobile=w==390,reduced_motion='reduce')
  p.goto(P('pages/home/'+('phone'if w==390 else 'desktop')+'.html').resolve().as_uri())
  p.wait_for_selector('.p-picks')
  r=p.evaluate("""async()=>{await W.need('js/market');await document.fonts.ready;const bad=[],box=document.querySelector('.p-picks'),rows=W.coins;let count=0;
    for(const span of ['d','w','m','y']){
     for(let i=0;i<rows.length;i+=80){
      box.innerHTML=rows.slice(i,i+80).map(c=>W.tile(c,{span})).join('');
      for(const el of box.children){
       count++;
       for(const selector of ['.p-quote','.p-window','.p-stats']){
        const q=el.querySelector(selector),more=q.scrollWidth-q.clientWidth;
        const diff=q.lastElementChild.getBoundingClientRect().right-el.getBoundingClientRect().right;
        if(diff>0.5||more>7)bad.push([el.dataset.coin,span,selector,more,diff,q.textContent]);
       }
      }
     }
    }
    return {count,bad}}""")
  print(w,r['count'],len(r['bad']),r['bad'][:5],flush=True)
  P('evidence/checks/fit-'+str(w)+'.json').write_text(json.dumps(r))
  p.close()
 b.close()
