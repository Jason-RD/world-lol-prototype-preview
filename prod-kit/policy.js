// D55 is a publish-time gate. Editorial content has stricter limits than raw observations.
export const isPerp=t=>!!(t?.pt||t?.ensemble||/^(?:i?(?:VOL|BULL|BEAR|SPACEANT)|eaccHYPE)$/.test(t?.symbol));
export function lintD55(input,kind='copy'){
 const s=String(input).normalize('NFKC').replace(/<[^>]+>/g,' ').replace(/[\u200B-\u200F]/g,'').replace(/\s+/g,' ');
 const reasons=[];
 if(/\b(?:apy|apr|yields?|profits?|profitable|guaranteed|risk.free|passive income|price target|target price|absorb.price|annualized return)\b|\b(?:earn|make|gain)\s+(?:\$|\d+(?:\.\d+)?\s*%)|\bLOL\s*(?:price|(?:is )?worth|at|=|to|will hit)\s*[:$\d]/i.test(s))reasons.push('D55 marketing');
 if(['summary','story'].includes(kind)&&/[$€£]|\b(?:price|prices|USD\s*\d|\d+ dollars?)\b/i.test(s))reasons.push('Quote outside chart');
 if(kind==='story'&&/[%％]|\b(?:percent|upside|gains?|returns?|doubled|tripled)\b/i.test(s))reasons.push('Story performance');
 if(/(?:[+＋]\s*\d+(?:[.,]\d+)?\s*%\s*(?:in|over|this|today|last)\b|\b(?:up|rose|gained|jumped|climbed|returns?)\s+(?:by\s*)?\+?\d+(?:[.,]\d+)?\s*%)/i.test(s))reasons.push('Promotional performance');
 if(kind==='summary'&&/[%％]|\b(?:percent|gains?|upside|returns?|doubled|tripled)\b|\d(?:\.\d+)?[x×]\b/i.test(s))reasons.push('Summary performance');
 if(kind==='bill'&&/LOL.{0,12}\$/.test(s)&&!/sample price/i.test(s))reasons.push('Unlabelled LOL amount');
 return reasons
}
export function validate(t){
 const errors=[];
 if(isPerp(t)&&(t.xFeed?.length||t.xNarrativeDraft))errors.push('Perp commentary');
 for(const line of Object.values(t.xNarrativeDraft||{}).flat())errors.push(...lintD55(line,'summary'));
 for(const line of [t.story?.whatItDoes,t.story?.whereItCameFrom,...(t.story?.dramaAndCatalysts||[]).map(x=>x.text)])errors.push(...lintD55(line,'story'));
 if(errors.length)throw Error([t.symbol,...errors].join(' / '));
 return t
}
