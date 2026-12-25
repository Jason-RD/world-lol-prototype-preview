from playwright.sync_api import sync_playwright
# Supplemental table coverage. Run from the package root after installing Python Playwright.
import os
from pathlib import Path as P
import json
os.chdir(P(__file__).resolve().parent.parent/'source')
pw=sync_playwright().start()
b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
def start(w=390,h=844,r='',theme='light'):
 global p,E,L,tap,wait,go
 p=b.new_page(is_mobile=w<720,has_touch=w<720,viewport=dict(width=w,height=h),color_scheme=theme,reduced_motion='reduce',offline=True)
 E=p.evaluate;L=p.locator;wait=p.wait_for_timeout
 p.set_default_timeout(2300);p.on('pageerror',lambda e: print('ERR',e,e.stack[:200]))
 p.goto(P('../pages/home/'+('phone' if w<720 else 'desktop')+'.html').resolve().as_uri()+'#/'+r)
 def tap(s,i=0):
  a=L(s).nth(i);a.tap() if w<720 else a.click();wait(275)
 def go(s):E("s=>location.hash='#/'+s",s);wait(430)
 wait(620)

theme=os.getenv('THEME','light')
start(390,664,theme=theme)
tap('[data-act=display][data-a="1"]')
L('.m-table tbody tr').first.wait_for()
print(E('()=>[W.S.route.name, W.S.market,document.querySelectorAll(".m-table tbody tr").length]'))
data=[]
for per in range(3):
 E("i=>{W.S.market.home={n:800}; W.S.times.home=i; W.draw(true)}",per)
 wait(360)
 res=E('''()=>{
 const g=document.querySelector(".m-table"),items=[...g.querySelectorAll("tbody tr")],edge=g.getBoundingClientRect().right-1; const bad=[],overlap=[];
 const inside=(a)=>{const r=document.createRange();r.selectNodeContents(a);const b=r.getBoundingClientRect(),c=a.getBoundingClientRect();return b.width>0&&b.left>=c.left-.6&&b.right<=Math.min(edge,c.right)+.6&&b.top>=c.top-.6&&b.bottom<=c.bottom+.6};
 for(const row of items){const [coin,pr,chg]=row.cells;const s=coin.querySelector("a b"),add=coin.querySelector(".m-compact button");if(!inside(pr)||!inside(chg))bad.push([row.dataset.coin,pr.textContent,chg.textContent]);if(!inside(s)||(add&&s.getBoundingClientRect().right>add.getBoundingClientRect().left+.5))overlap.push([row.dataset.coin,s.textContent])}
 return {head:g.querySelector("th:nth-child(3)").innerText,bad,overlap,n:items.length}
}''')
 print(res['head'],res['n'],len(res['bad']),len(res['overlap']),res['bad'][:2],res['overlap'][:3])
 data.append(res)
P('../evidence/checks/full-table-'+theme+'.json').write_text(json.dumps(data,indent=2))
p.close();b.close();pw.stop()
assert all(r['n']>=600 and not r['bad'] and not r['overlap'] for r in data)
