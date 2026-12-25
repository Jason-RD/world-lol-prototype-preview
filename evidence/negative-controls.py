"""Run identical outcome probes on two unpacked candidates. The argument points to the Pass 10 root."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,os,json
out={}
with sync_playwright() as pw:
 b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM']} if os.environ.get('CHROMIUM') else {}))
 for root,v in [(Path(sys.argv[1]),'P10'),(Path.cwd(),'P11')]:
  findings={}
  def probe(k,passed,observed):
   findings[k]={'meets_pass11':bool(passed),'observed':observed}
   print(v,k,bool(passed),str(observed)[:128],flush=True)
  for ph in (True,False):
   p=b.new_page(viewport={'width':390 if ph else 1440,'height':664 if ph else 900},has_touch=ph,is_mobile=ph,reduced_motion='reduce',offline=True)
   E=p.evaluate;wait=p.wait_for_timeout;L=p.locator
   p.set_default_timeout(2500)
   p.goto((root/'pages/home'/('phone.html' if ph else 'desktop.html')).resolve().as_uri()+'#/');p.wait_for_function('window.SH&&window.WP');wait(350)
   def go(s):
    p.mouse.move(1,1);E("r=>location.hash='#/'+r",s);wait(450)
   def act(*args):E('async a=>{await W.run(...a)}',args);wait(190)
   def back():p.go_back();wait(410)
   def close():
    if E("()=>!!W.S.over"):act('close')
   def reset():
    close();go('');act('who','buyer')
    E("()=>{Object.assign(W.S,{cart:[],amt:25,land:{},mode:'now',fresh:null,heldCart:null,manualPay:false,recent:[]});W.draw(true)}");wait(200)
   if not ph:
    L('.p-picks article').first.hover();wait(880);x=E('()=>W.S.over?.name||"none"')
    probe('35 sweep',x=='none' and L('.q-look').count()>0,x);p.close();continue
   reset();act('add','ethena');E('scrollTo(0,440)');wait(7050)
   h=E("""()=>{let s=new Set;for(let e of document.querySelectorAll('.wl *')){let r=e.getBoundingClientRect();if(!['sticky','fixed'].includes(getComputedStyle(e).position)||r.width<innerWidth*.49)continue;for(let i=Math.max(0,Math.floor(r.top));i<Math.min(r.bottom,innerHeight);i++)s.add(i)}return s.size}""")
   probe('29 chrome',h<=664*.2,h)
   labels=L('.w-tabs a').all_inner_texts();probe('29 Cart tab',len(labels)==5 and '$' in labels[3],labels)
   # Position the first pack CTA in the browsing area just above the Cart tab.
   e=L('.s-home [data-act=trio]').first
   if e.count():
    e.evaluate("a=>scrollBy(0,a.getBoundingClientRect().top+22-innerHeight+106)");wait(290)
    data=e.evaluate("""a=>{const b=a.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2,h=document.elementFromPoint(x,y);return [a.contains(h),Math.round(y),h?.className]}""")
    probe('30 pack hit target',data[0],data)
   p.reload();wait(940)
   busy=E("()=>[...document.querySelectorAll('.notice,.w-tray,.w-over')].filter(x=>x.offsetHeight).length")
   probe('31 reload',busy==0,busy)
   go('all');y=E("()=>document.querySelector('.w-spark')?.getBoundingClientRect().top")
   probe('36 Shop',y!=None and y<=271,y)
   L('.wallet-choice').first.tap();wait(300);back()
   place=E("()=>[location.hash,!!W.S.over]");probe('32 Back consumes modal',place==['#/all',False],place)
   close();go('all');L('.wallet-choice').first.tap();wait(250)
   a=L('.w-sheet__head').first.bounding_box();p.mouse.move(a['x']+60,a['y']+10);p.mouse.down();wait(260);p.mouse.move(a['x']+60,a['y']+90,steps=5);p.mouse.up();wait(260)
   x=E('()=>!!W.S.over');probe('34 pull',not x,x)
   reset();f=L('#find');f.fill('eth');wait(150);f.press('Enter');wait(400);back()
   x=E("()=>W.S.find?.q||''");probe('33 query restoration',x=='eth',x);p.keyboard.press('Escape');wait(180)
   reset();act('qv.open','ethena')
   L('.w-qv__foot [data-a="250"]').first.tap();wait(200);close();act('add','bitcoin')
   x=E('()=>W.S.cart[0].usd');probe('37a Quick View',x==25,x)
   reset();go('coin/bitcoin');act('coin.amt','bitcoin:250');go('');act('add','ethena')
   x=E('()=>W.S.cart[0].usd');probe('37a coin',x==25,x)
   reset();act('add','ethena');act('add','bitcoin');go('cart');L('input[data-id=ethena]').first.fill('50');wait(165);act('undo')
   x=E("()=>W.S.cart.map(i=>[i.id,i.usd])");probe('37c scoped undo',x==[['ethena',50]],x)
   reset();act('add','ethena');act('add','bitcoin');act('add','solana');go('cart')
   for n in ['4','100.125']:
    L('input[data-id=all]').first.fill(n);wait(230)
    x=E("()=>[document.querySelector('.w-cobar')?.innerText,!!document.querySelector('.w-cobar button:disabled')]")
    probe('37b invalid '+n,x[1] and 'Enter' in x[0],x)
   L('input[data-id=all]').first.fill('75');wait(220)
   reset();act('add','ethena');act('add','pt-ivol');act('agreePT','pt-ivol')
   go('cart');go('checkout');act('splitPT');back();x=E("()=>W.S.cart.map(x=>x.id)")
   probe('37d split Back',x==['ethena','pt-ivol'],x)
   reset();act('add','ethena');act('add','pt-ivol')
   if E("()=>W.S.over?.name==='loss'"):act('agreePT','pt-ivol')
   go('cart');go('checkout');act('splitPT');act('resumeCart');wait(300)
   x=E("()=>W.S.cart.map(x=>x.id)");probe('37d explicit return',x==['ethena','pt-ivol'],x)
   go('');act('who','holder');act('add','pt-ivol');x=E("()=>W.S.over?.name||'none'");probe('37e consent',x=='loss',x)
   reset();f.fill('ivol');wait(250);x=E("()=>document.querySelector('.w-find__row')?.innerText||''")
   probe('38 search', 'iVOL' in x,x);f.fill('sol 100, ivol 25');f.press('Enter');wait(310)
   x=E("()=>W.S.over?.name||'none'");probe('38 typed consent',x=='loss',x)
   close();go('perps/tokens')
   x=E("()=>[document.querySelectorAll('.s-grid .s-token .w-spark__l').length,document.querySelector('.ref-chart b')?.innerText||'']")
   probe('39 labeled fallback',x==[0,'BTC reference'],x)
   x=E("()=>W.FORMULA?.version||null");probe('38 config',bool(x),x);p.close()
  out[v]=findings
 b.close()
Path('evidence/checks/negative-controls.json').write_text(json.dumps(out,indent=2))
assert all(a['meets_pass11'] for a in out['P11'].values())
