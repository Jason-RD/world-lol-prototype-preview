from playwright.sync_api import sync_playwright
# Additional screenshot evidence. No page styling or simulated market values are changed.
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
 p.set_default_timeout(8500);p.on('pageerror',lambda e: print('ERR',e,e.stack[:200]))
 p.goto(P('../pages/home/'+('phone' if w<720 else 'desktop')+'.html').resolve().as_uri()+'#/'+r)
 def tap(s,i=0):
  a=L(s).nth(i);a.tap() if w<720 else a.click();wait(275)
 def go(s):E("s=>location.hash='#/'+s",s);wait(430)
 wait(620)


for theme in ['light','dark']:
 for w,h in [(390,664),(390,844),(1440,900)]:
  start(w,h,theme=theme)
  path=P('../screenshots')/f'{w}x{h}-{theme}'
  def position(selector,y,file):
   L(selector).first.wait_for()
   E("([s,y])=>scrollBy(0,document.querySelector(s).getBoundingClientRect().top-y)",[selector,y])
   wait(310)
   p.screenshot(path=path/(file+'.png'),animations='disabled')
  tap('[data-act=display][data-a="1"]')
  position('.m-table',125,'60-full-rows')
  rect=L('tr[data-coin="ondo-finance"],tr[data-coin="ondo"]' ).first.bounding_box() if L('tr[data-coin="ondo-finance"],tr[data-coin="ondo"]').count() else L('.m-table tr').filter(has_text='ONDO').first.bounding_box()
  assert rect['y']+rect['height']<h-60
  E("""async()=>{await W.run('who','buyer');Object.assign(W.S,{cart:[{id:'solana',usd:100},{id:'ethereum',usd:25},{id:'dogwifcoin',usd:25}],land:{},mode:'now',manualPay:false,payPlan:{},batch:false,fresh:null,over:null});W.draw(true);location.hash='#/checkout'}""")
  L('.tx-map summary').first.wait_for();wait(310)
  tap('.tx-map summary')
  assert L('.tx-map [data-sign]').count()==3
  position('.tx-map',64,'65-prompts')
  E("""()=>{const x=document.querySelector('.tx-map h3:last-of-type');x.scrollIntoView({block:'start',behavior:'instant'});let n=x.parentElement;while(n&&!(n.scrollHeight>n.clientHeight&&['scroll','auto'].includes(getComputedStyle(n).overflowY)))n=n.parentElement;(n||document.scrollingElement).scrollBy(0,-90)}""")
  wait(350)
  p.screenshot(path=path/'65-route.png',animations='disabled')
  print(theme,w,h,round(rect['y']),flush=True)
  p.close()
b.close();pw.stop()
