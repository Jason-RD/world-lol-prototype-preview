import json,sys,os
from pathlib import Path
from playwright.sync_api import sync_playwright
out=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM']} if 'CHROMIUM' in os.environ else {}))
 for w in [390,1440]:
  for t in ['light','dark']:
   record=dict(width=w,theme=t,errors=[])
   m=w==390
   p=b.new_page(viewport={'width':w,'height':844 if m else 900},reduced_motion='reduce',is_mobile=m,has_touch=m,offline=True,color_scheme=t)
   p.set_default_timeout(8500)
   p.on('pageerror',lambda e:record['errors'].append(str(e)))
   p.on('console',lambda e:record['errors'].append(e.text) if e.type=='error' else None)
   p.on('requestfailed',lambda r:record['errors'].append(r.url.split('/')[-1]))
   p.goto((Path('pages/home')/('phone.html' if m else 'desktop.html')).resolve().as_uri())
   p.wait_for_function("window.W && document.documentElement.dataset.ready")
   record['leader']=p.locator('.p-picks > article:first-child .p-id h3').inner_text()
   assert record['leader'].startswith('ENA')
   p.locator('.wallet-choice').click();p.locator('[data-act=who][data-a=buyer]').click()
   q=p.locator('#find');q.fill('sol 100, eth, wif 25');q.press('Enter')
   p.wait_for_function("W.S.cart.length===3&&document.querySelector('.w-tray__sum')?.textContent.includes('153.75')")
   p.locator('.w-tray a[href="#/checkout"]').first.click()
   p.wait_for_selector('.w-cks')
   p.wait_for_timeout(160)
   assert not p.locator('.w-tray').count()
   record['cta']=p.locator('[data-testid=pay]:visible').first.inner_text()
   assert '153.75' in record['cta'] and p.evaluate('WP.order().lol===56.25')
   p.locator('.w-pays [aria-pressed=true]').first.focus()
   for i in range(30):
    p.keyboard.press('Tab');p.wait_for_timeout(45)
    if p.evaluate("document.activeElement.matches('.m-more[data-k=sources] summary')"):break
   p.wait_for_timeout(140)
   focus=p.evaluate("""()=>{const e=document.activeElement,r=e.getBoundingClientRect(),b=document.querySelector('.w-cobar').getBoundingClientRect();return {label:e.innerText.slice(0,44),top:r.top,below:(b.width?b.top:innerHeight)-r.bottom,exposed:e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}}""")
   assert focus['label']=='Choose a balance for each coin' and focus['exposed'] and focus['below']>0,focus
   record['tabToFunding']=focus
   p.keyboard.press('Enter');p.wait_for_timeout(120);assert p.evaluate("document.activeElement.closest('details').open")
   p.keyboard.press('Enter');p.wait_for_timeout(120);assert p.evaluate("!document.activeElement.closest('details').open")
   assert not record['errors'],record
   print(record,flush=True);out.append(record)
   p.close()
 if 'check' not in sys.argv: Path('evidence/checks/offline-smoke.json').write_text(json.dumps(out,indent=2))
 b.close()
