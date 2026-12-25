const {readFileSync}=require('node:fs'),{gzipSync}=require('node:zlib'),path=require('node:path'),assert=require('node:assert/strict');
const read=f=>readFileSync(path.join(__dirname,'..',f)),measure=file=>{
 const files=[file,...Array.from(String(read(file)).matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g),m=>path.join(path.dirname(file),m[1]))];
 const rows=files.map(file=>{const b=read(file);return {file,raw:b.length,gzip6:gzipSync(b,{level:6}).length,gzip9:gzipSync(b,{level:9}).length}});
 const totals=Object.fromEntries(['raw','gzip6','gzip9'].map(k=>[k,rows.reduce((n,x)=>n+x[k],0)]));
 assert(totals.gzip6<=170000&&totals.gzip9<=170000);
 return {file,rows,totals}
};
console.log(JSON.stringify(['pages/home/phone.html','pages/home/desktop.html','store/index.html'].map(measure),null,2))
