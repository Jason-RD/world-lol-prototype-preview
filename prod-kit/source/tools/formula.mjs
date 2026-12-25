import fs from 'node:fs';
import {createHash} from 'node:crypto';
// Numeric inputs and named selectors only. Never evaluate a rule string or send governance and experiment notes to the browser.
export function compile(raw,policy){
 const d=JSON.parse(raw),g=d.eligibility_gate,o=d.opening_score,s=d.shelf2_popular_not_owned,c=d.catalyst_cues,p=d.packs,u=d.upsells.small_order_note;
 const a=g.admin_exception,[t,b]=g.trade_depth.trades_any_of,f=g.trade_depth.last_resort_fill;
 const names=['SOL','BTC','ETH','HYPE','meme','ai','solana','base','bnb','fallback'],r=p.recipe_rows;
 const h=d.home_shelf_order.shelves,group=Object.fromEntries(h.map(v=>[v.n,v]));
 const companions=Object.fromEntries(names.map((k,i)=>[k,r[i].companions.map(x=>x.split(' ')[0]).join(' ')]));
 const packs=[...p.excluded_from_home_until_cap_met,...p.home_packs].map(x=>[x.name,x.lines.map(l=>l[0]).join(' ')]);
 const rank={pace:o.pace.pace_cap,normal:o.momentum.t_non_meme,meme:o.momentum.t_meme,
  pools:[g.pool_floor_usd.home,g.pool_floor_usd.small_pages,g.pool_floor_usd.other_pages],vol:[o.vol_min_usd.home,o.vol_min_usd.meme_or_small,o.vol_min_usd.other],small:g.small_pages,
  trade:[t.dex_vol_24h_min_usd,t.room_min_usd,b.dex_vol_24h_min_usd,b.room_min_usd,f.dex_vol_24h_min_usd,f.room_min_usd],
  gates:[g.min_age_days.default,g.min_age_days.meme,g.min_holders_if_known,g.exclude_if_d30_lte_pct,a.min_mcap_usd,a.min_age_days,a.min_holders,o.pace.missing_both_and_mcap_gte_usd.mcap_usd],
  fill:[o.min_tiles_down_coins_fill.default,o.min_tiles_down_coins_fill.home],tie:o.tie_break,chainLimit:o.chain_aisle_100bps_cap_in_first_five};
 if(!rank.gates.every(Number.isFinite)||!p.split_pct.anchor)throw Error('Unknown input structure '+JSON.stringify([rank,p.split_pct]));
 return {version:'12.'+createHash('sha256').update(raw+JSON.stringify(policy)).digest('hex').slice(0,12),sourceVersion:String(d.version),rank,
 shelves:policy.shelves,rows:policy.rows,
 packs:{home_packs:packs,companions,split:[p.split_pct.anchor,p.split_pct.companion_1,p.split_pct.companion_2],default_notional:p.default_notional_usd,home_friction_cap:p.friction.home_or_aisle_max_total_usd_for_100_of_coins},
 cues:{volume_rising:c.thresholds.pace_rising,heavy_buying:c.thresholds.heavy_buying_buy_share,whales_long:c.thresholds.whales_long_share,minTrades:c.thresholds.heavy_buying_min_trades,double:c.thresholds.pace_2x,triple:c.thresholds.pace_3x,max_per_opening_five:c.max_per_opening_five,enable_volume_rising:true},
 popular:{trade_floor:s.bot_filter.min_avg_trade_usd,length:s.return_count,fallback:s.bot_filter.fallback_min_avg_trade_usd,min:s.bot_filter.fallback_if_fewer_than,rank:s.rank_by,tie:s.tie_break},
 small_order_note:{trigger:u.trigger_share,target:u.target_amount_usd},ui:{confirm_seconds:6},copy:{popular:group[2].title_disconnected,holder:group[2].title_connected,week:group[8].subtitle,packs:group[5].title}};
}
export function config(){return compile(fs.readFileSync('../ai-formula/storefront-formula.json','utf8'),JSON.parse(fs.readFileSync('../ai-formula/pass12-policy.json')))}
