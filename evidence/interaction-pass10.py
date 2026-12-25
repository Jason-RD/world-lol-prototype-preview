"""Auxiliary emulations only. Does not satisfy real-device check 28."""
from pathlib import Path as P
from playwright.sync_api import sync_playwright
import os,json
out=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(**({'executable_path':os.environ['CHROMIUM']} if 'CHROMIUM' in os.environ else {}))
 for device in ['iPhone 13','Pixel 5']:
  for theme in ['light','dark']:
   opts=pw.devices[device].copy();opts.pop('default_browser_type',None);opts.update(viewport=dict(width=390,height=844),device_scale_factor=1,offline=True,color_scheme=theme,reduced_motion='reduce')
   p=b.new_page(**opts);p.set_default_timeout(6500);err=[];p.on('pageerror',lambda x:err.append(str(x)))
   E=p.evaluate;wait=p.wait_for_timeout;cd=p.context.new_cdp_session(p)
   p.goto(P('pages/home/phone.html').resolve().as_uri());p.wait_for_function('!!window.SH')
   E('''()=>{window.ctxlog=[];document.addEventListener('contextmenu',e=>ctxlog.push(e.defaultPrevented))}''')
   def touch(ty,x):cd.send('Input.dispatchTouchEvent',dict(type=ty,touchPoints=[] if ty=='touchEnd'else [dict(x=x,y=399)]))
   touch('touchStart',145);wait(40);touch('touchMove',95);wait(80);touch('touchMove',70);wait(620);touch('touchEnd',70);wait(300)
   assert E("W.S.over===null&&!W.S.cart.length&&W.S.route.name==='home'")
   E("document.querySelector('.p-picks').scrollLeft=0");wait(470)
   touch('touchStart',80);wait(770);touch('touchEnd',80);wait(260)
   assert E("W.S.over?.name==='quick'&&ctxlog.every(Boolean)&&!getSelection().toString()")
   touchlog=E("ctxlog")
   def btn(action):
    p.locator('[data-act="'+action+'"]:visible').first.tap();wait(160)
   def go(s):
    E("s=>{W.S.over=null;W.S.fresh=null;location.hash='#/'+s}",s);wait(450)
   E("W.run('who','buyer')");go('perps/tokens/iVOL');btn('pt.buy')
   assert E("W.S.over.name==='loss'&&!W.S.cart.length")
   btn('detailsPT');assert E("!W.S.over&&W.S.route.name==='ptok'")
   p.locator('.w-ptbuy [data-act=addUsd]').tap();wait(250)
   assert E("W.S.over.name==='loss'&&!W.S.cart.length")
   btn('agreePT');assert E("W.S.cart.length===1&&W.S.cart[0].id==='pt-ivol'")
   go('coin/solana');btn('coin.add');go('checkout');btn('splitPT')
   assert E("W.S.heldCart[0].id==='pt-ivol'&&W.S.cart[0].id==='solana'")
   for mode in ['turtle','fox']:
    E("m=>{W.S.heldCart=null;W.S.cart=[{id:'solana',usd:50}];W.S.mode=m;W.draw(true)}",mode)
    go('perps/tokens/BEAR');p.locator('.w-ptbuy [data-act=addUsd]').tap();wait(160)
    assert E("W.S.over?.name==='separate'&&W.S.cart[0].id==='solana'")
    btn('separate');btn('agreePT')
    assert E("W.S.mode==='now'&&W.S.heldCart[0].id==='solana'&&W.S.cart[0].id==='pt-bear'")
    go('checkout');btn('resumeCart');wait(250)
    assert E('m=>W.S.cart.length===1&&W.S.cart[0].id==="solana"&&W.S.mode===m',mode)
   assert not err,err
   out.append(dict(emulated=device,theme=theme,engine='Chromium',scrollCancelledPreview=True,holdOpenedPreview=True,systemMenuEventsPrevented=touchlog,noTextSelection=True,perTokenConsent=True,splitAndReturn=['turtle','fox'],physicalDevice=False))
   print(out[-1],flush=True)
   p.close()
 b.close()
P('evidence/checks/interaction-pass10.json').write_text(json.dumps(out,indent=2))
