// Compile with npm run build inside perps/ before synchronizing.
import {copyFileSync,mkdirSync,existsSync} from 'node:fs';
const u=s=>new URL(s,import.meta.url);
for(const dest of ['./store/lane2/','../store/lane2/']){
 if(dest.startsWith('../')&&!existsSync(u('../pages/home/phone.html')))continue;
 mkdirSync(u(dest),{recursive:true});
 for(const file of ['WLPerps.js','WLLocal.js','perps.css','ensemble.json','lol-coin.svg'])
  copyFileSync(u('perps/public/'+file),u(dest+file));
}
