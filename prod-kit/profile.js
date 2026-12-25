import {buildPersonalizedStorefront} from './personalization-engine.js';
import {eligible} from './storefront.js';
// The host maps verified chain + contract identities to asset groups.
// Unknown holdings disable personalized suggestions until the mapping is complete.
export function profilePlan({wallet,catalog,formula,resolveGroup,region='restricted',now=Date.now()}){
 const groups=new Set(),holdings=[];
 const disconnected=!wallet?.connected;
 if(!disconnected){
  for(const h of wallet.holdings||[]){
   if(!Number.isFinite(h.amount)||h.amount<0)throw TypeError('Invalid balance');
   if(!h.amount)continue;
   const assetGroup=resolveGroup(h);
   if(!assetGroup)return {state:'incomplete',suggestions:[],packs:[],plan:null};
   groups.add(assetGroup);holdings.push({...h,assetGroup})
  }
 }
 const filtered=c=>{
  const canonical=resolveGroup(c);
  return canonical&&!groups.has(canonical)&&eligible(c,now)
 };
 const coins=catalog.coins.filter(filtered);
 const allowed=new Set(coins.map(c=>c.sym));
 const perpTokens=region==='open'?catalog.perpTokens.filter(filtered):[];
 const p=buildPersonalizedStorefront({...wallet,holdings,connected:!disconnected},{coins,perpTokens},formula,{region});
 const suggestions=p.recommendedTokens.filter(t=>allowed.has(t.symbol));
 const packs=p.recommendedPacks.filter(b=>b.lines.length===3&&b.lines.every(l=>allowed.has(l.symbol)));
 const show=perpTokens.some(c=>c.sym===p.perpTokenUpsell.token);
 const plan={...p,recommendedTokens:suggestions,recommendedPacks:packs,perpTokenUpsell:show?p.perpTokenUpsell:{show:false,token:null}};
 return {state:disconnected?'guest':'connected',suggestions,packs,plan}
}
