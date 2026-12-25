# Additional screenshots for order content, region gate and fallback.
from playwright.sync_api import sync_playwright
from pathlib import Path as P
import os,json
records=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM']} if 'CHROMIUM'in os.environ else {}))
 for w in [390,1440]:
  for t in ['dark','light']:
   ph=w==390;dest=P(f'screenshots/{w}-{t}');errs=[]
   p=b.new_page(viewport={'width':w,'height':844 if ph else 900},reduced_motion='reduce',offline=True,has_touch=ph,is_mobile=ph,color_scheme=t)
   p.on('pageerror',lambda err:errs.append(str(err)));p.set_default_timeout(5200)
   p.goto(P('pages/home/'+('phone' if ph else 'desktop')+'.html').resolve().as_uri())
   p.wait_for_function('!!window.SH');E=p.evaluate;wait=p.wait_for_timeout
   def shot(k):wait(310);p.screenshot(path=dest/(k+'.png'),animations='disabled')
   def go(k):
    E('k=>{W.close();W.S.fresh=null;location.hash="#/"+k}',k);wait(440);E("scrollTo(0,0)")
   def press(k):
    a=p.locator(k).first;a.scroll_into_view_if_needed();(a.tap if ph else a.click)();wait(240)
   E("W.run('who','buyer')");go('coin/ethena');shot('60-network-note')
   go('coin/solana');press('[data-act=adjust]');shot('61-pack-edit')
   E("W.run('close')");go('perps/tokens/iBEAR');shot('62-token-detail')
   press('.w-ptbuy [data-act=addUsd]');press('[data-act=agreePT]');wait(220)
   E("W.run('add','solana')");E("W.run('cart.sheet')");shot('63-quote-sheet')
   assert E("document.querySelector('#over').innerText.includes('2× long BTC + ETH + SOL · iBEAR')"),'sheet'
   go('checkout');a=p.locator('.w-cl').filter(has_text='iBEAR').first
   a.scroll_into_view_if_needed();shot('64-checkout-line')
   assert 'Can go to zero' in a.inner_text()
   go('perps/tokens');press('.wallet-choice');shot('65-region-menu')
   press('[data-act=region][data-a="1"]');shot('66-restricted')
   assert E("!document.body.innerText.includes('iBEAR')&&W.S.cart.length===1")
   go('');assert E("!document.querySelector('.w-row--ptoks')&&!document.querySelector('.w-aisles a[href*=tokens]')")
   press('.wallet-choice');press('[data-act=region][data-a="0"]')
   assert E("W.S.cart.length===2")
   go('c/memes');press('.p-time button:first-child');shot('67-two-prices')
   assert E("document.querySelectorAll('.p-activity .s-points').length===5&&!document.querySelector('.p-activity .w-spark__l')")
   assert not errs,errs
   records.append([w,t,'iBEAR sheet, checkout, region switch and 5m endpoints passed'])
   print(records[-1],flush=True);p.close()
 b.close()
P('evidence/checks/supplement.json').write_text(json.dumps(records,indent=2))
