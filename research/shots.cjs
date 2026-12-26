const {chromium}=require('playwright'),fs=require('fs'),{pathToFileURL}=require('url'),path=require('path')
const url=f=>pathToFileURL(path.resolve(''+f+'.html')).href
const args=['--disable-gpu','--disable-background-networking','--disable-software-rasterizer','--disable-accelerated-2d-canvas','--no-zygote','--disable-breakpad','--disable-dev-shm-usage','--disable-extensions','--renderer-process-limit=1','--no-sandbox','--js-flags=--max-old-space-size=180 --max-semi-space-size=2']
const inspect=()=>{
 const main=document.querySelector('main')
 const untagged=[],values={}
 for(const el of document.querySelectorAll('[data-field]')){
   if(!el.getClientRects().length||el.closest('dialog:not([open]), [hidden]'))continue
   const key=el.getAttribute('data-field'),v=el.tagName==='SELECT'?el.selectedOptions[0].textContent:el.textContent.trim()||el.getAttribute('aria-label')||key
   if(!values[key])values[key]=[]
   if(!values[key].includes(v))values[key].push(v)
 }
 let walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),t
 while(t=walker.nextNode()){
 const el=t.parentElement
 if(!/\d/.test(t.nodeValue)||el.closest('script,style,[data-field],svg title, [hidden], dialog:not([open])')||!el.getClientRects().length)continue
 untagged.push(t.nodeValue.slice(0,50))
 }
 return {height:document.documentElement.scrollHeight,overflow:document.documentElement.scrollWidth-innerWidth,untagged,values,broken:[...document.images].filter(x=>x.getClientRects().length&&!x.naturalWidth).length,content:main?.innerText.length}
}
module.exports={args,url,inspect}
