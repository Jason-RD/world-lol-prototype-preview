import {indexIntel} from '../../prod-kit/indexer.js';
import fs from 'node:fs';
const get=p=>JSON.parse(fs.readFileSync(p));
const packet=get('../inputs/token-intel/token-intel-pack.json'),g=get('gen/coins.json');
const ids={SOL:'solana',ENA:'ethena',ONDO:'ondo-finance',BTC:'bitcoin',PUMP:'pump-fun',WIF:'dogwifcoin',iVOL:'pt-ivol'};
const copy={
 SOL:['Developers discussed network use.','Wallet trackers reported transfers to exchanges and market makers.','Posts mentioned a February 2027 network upgrade.'],
 ENA:['Trackers reported ENA purchases.','Posts covered Ethena Pay and Wirex.','A team unlock was scheduled for January.'],
 ONDO:['Posts covered the leadership dispute.','Asset managers discussed tokenized funds.','Some accounts discussed Rule 611.'],
 WIF:['The official account posted memes.','It also warned about imitation launches.','Few posts covered the project itself.'],
 PUMP:['SolanaFloor discussed buybacks.','Posts compared protocol fees.','Other posts covered wallet tracking and prediction markets.'],
 BTC:['Posts focused on spot ETF flows.','Treasury purchases were in the news.','Some accounts discussed quantum computing.']
};
for(const t of packet.tokens){
 t.catalogId=ids[t.symbol];
 for(const x of t.xFeed||[]){
  const safe=x.text.replace(/\s+…\s+/g,'\n').split(/\n+|(?<=[.!?])\s+/).filter(line=>!/(?:[%％$]|https?:|[0-9]x\b|\b(price|gains?|profits?|apy|yield|apr|returns?|earnings|doubled|upside|guaranteed|percent|million|billion|trillion|winning|pump it|moonshot)\b)/i.test(line)&&line.length>23&&!/(?:vs\.|U\.S\.|:)\s*$/.test(line));
  x.text=safe.join(' … ')||'Read the original post on X.';
  delete x.whyIncluded;delete x.stance;
 }
 if(copy[t.symbol])t.xNarrativeDraft={whatXIsSaying:copy[t.symbol]};
 const s=t.story;
 if(t.symbol==='ENA'){
  for(const k of ['whatItDoes','whereItCameFrom'])s[k]=s[k].replace(' (90.6%)','');
  for(const item of s.dramaAndCatalysts)item.text=item.text.replace(' (0.69% of circulating)','');
 }
 if(t.symbol==='iVOL')s.whatItDoes='Ensemble targets roughly six times the daily move of BTC. Rebalancing changes exposure. You can lose the entire amount.';
 if(t.symbol==='WIF')s.whereItCameFrom='Dogwifhat launched in November 2023.';
 if(t.symbol==='PUMP')s.whereItCameFrom='Pump.fun launched in January 2024. The PUMP token sale followed in July 2025.';
 s.dramaAndCatalysts=s.dramaAndCatalysts.filter(x=>!/^Price |^iVOL share price|^Peak of|^SOL collapsed/.test(x.text)).map(x=>({...x,text:x.text.replace(/ ONDO fell.*?Sunday\./,'').replace(/Vault size is small:.*/,'').replace(/\s*\(\$[^)]+\)/g,'').replace(/; tokenized equities.*/,'.').replace(/USDe traded far below \$1/,'USDe traded below its dollar peg').replace(/Glassnode:.*/,'Glassnode reported outflows from US spot Bitcoin ETFs.').replace(/^Spot ETFs took.*/,'US spot Bitcoin ETFs recorded inflows on Christmas Eve.').replace(/^Arkham data:.*/,'Arkham reported that most of the treasury consisted of PUMP.').replace(/, \$485.85M/,'.').trim()}));
}
const out=indexIntel(packet,g.rows.map(r=>Object.fromEntries(g.col.map((k,i)=>[k,r[i]]))));
fs.writeFileSync('gen/intel16.json',JSON.stringify(out));
