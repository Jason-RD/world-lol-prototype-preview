// Shared fail-closed selectors. Dollar suggestions round down to a whole $10 of room.
export const spikeHour = c => Number.isFinite(c.pace_h1) && c.pace_h1 >= 1.5 &&
  Number.isFinite(c.usd_h1) && c.usd_h1 >= 10000;
export function hedgeUsd(btc, vault, room=25000, cart=0) {
  if (![btc,vault,room,cart].every(Number.isFinite) || btc<120 || vault<=0 || cart<0) return 0;
  const target=Math.max(10, Math.round(btc/60)*5);
  const n=Math.floor(Math.min(target,Math.floor(vault/100)*10,room)-cart);
  return n>=10 ? n : 0;
}
export const packEligible = c => !!(c?.sale && c.on && !c.stock && !c.counsel && !c.pt &&
  !c.fund && !c.pegged && c.aisle!=='wrapped' && c.px>0 && c.pool>=1e6);
const promotions=/\b(?:profit(?:s|able)?|guaranteed|apy|apr|yield|risk.free)\b|pass\s+\d+|draft from captured posts/i;
const numericClaim=/[$€£¥%％]|\b(?:usd|dollars?|percent(?:age)?|pct|price|upside|gains?)\b/i;
export function violations(raw, kind='copy'){
  const text=String(raw).normalize('NFKC').replace(/[\u200b-\u200d\ufeff]/g,'');
  const flags=[];
  if(promotions.test(text))flags.push('marketing or internal text');
  if(kind==='summary'||kind==='story'){
    if(numericClaim.test(text)||/\b(?:doubled|tripled|returns?)\b|\b\d+(?:\.\d+)?[x×]\s+(?:returns?|gain)/i.test(text))flags.push('price or performance in narrative');
  }
  if(/\bLOL\s*(?:price|is worth|=|at\s+\$)|\$[\d,.]+\s*(?:per|\/)\s*LOL\b|\b(?:Turtle|Fox)\b.{0,15}\bvault\b|\b(?:profit|earn)\s+\d+%/i.test(text))flags.push('D55 or Order Box');
  return flags;
}
export const editorial = (s,kind='story') => typeof s==='string'&&!violations(s,kind).length ? s.trim() : '';
export function theme(mode,c) {
  switch(mode) {
    case 'perps': return !!c.pt;
    case 'solana_movers_1h':case 'solana_movers':return c.home==='solana'&&Number.isFinite(c.d1)&&c.d1!==0;
    case 'base_movers':return c.home==='base'&&Number.isFinite(c.d1)&&c.d1!==0;
    case 'ai':case 'defi':case 'rwa':return c.cats.includes(mode);
    case 'blue_chips':return c.cats.includes('blue-chips');
    case 'bnb':return c.home==='bnb';
    default:return true;
  }
}
export const titles={perps:'Perp Tokens',solana_movers_1h:'Solana movers',solana_movers:'Solana movers',base_movers:'Base movers',ai:'AI coins',defi:'DeFi coins',rwa:'Real-world assets',bnb:'BNB Chain coins',blue_chips:'Blue chips'};
