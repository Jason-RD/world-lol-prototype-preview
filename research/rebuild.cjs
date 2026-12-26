process.env.NODE_ENV='production'
const {buildSync}=require('esbuild'),fs=require('fs'), React=require('react'),{renderToString}=require('react-dom/server')
const opts={bundle:true,jsx:'automatic',target:'es2022',define:{'process.env.NODE_ENV':'"production"'},logLevel:'error'}
buildSync({...opts,entryPoints:['Preview.tsx'],outfile:'preview-ssr.cjs',platform:'node',packages:'external'})
buildSync({...opts,entryPoints:['client.tsx'],outfile:'ui.js',minify:true,legalComments:'inline'})

const {Preview}=require('./preview-ssr.cjs')
global.window=global
require('./snapshot.js')
for(let page of ['token','wallet']){
 const html=renderToString(React.createElement(Preview,{data:WORLD_SNAPSHOT,page}))
 const result='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>world.lol · '+(page==='token'?'Token research':'Wallet profile')+'</title><link rel="stylesheet" href="styles.css"></head><body><div id="app" data-page="'+page+'">'+html+'</div><script src="snapshot.js"></script><script src="ui.js"></script></body></html>'
 fs.writeFileSync(''+page+'.html',result)
 console.log(page,result.length)
}

fs.unlinkSync('preview-ssr.cjs')
