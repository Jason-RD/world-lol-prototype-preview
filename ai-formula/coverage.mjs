import {buildRows} from './formula-engine.js';
import data from './snapshot.json' with {type:'json'};
import opt from './storefront-formula-v1.1.json' with {type:'json'};
for(const cat of data.cats){
 const l=data.coins.filter(c=>c.id!=='test-3'&&(cat==='home'||c.cats.includes(cat))&&(cat==='stocks'||!c.stock)&&!c.blocked&&c.line);
 console.log(cat,l.length,...Object.keys(opt.windows).map(window=>buildRows(l,opt,{window}).length))
}
