// A stable mount is essential. Re-creating it on a subroute would erase a
// copied ticket just as the shopper moves from the board to the market.
import {S, VIEW, AFTER, root, run, need, holdingOf, save, look} from '../core/api.js';
const local = document.body.dataset.book !== 'server';
const assets = root('lane2/');
const dark = matchMedia('(prefers-color-scheme:dark)');
const theme = ()=>document.documentElement.dataset.theme || S.theme || (dark.matches ? 'dark' : 'light');
const sym = /^(ivol|vol|ibull|bull|ibear|bear)$/i;
const view = ()=>'#/'+S.route.path.replace(/^perps\/tokens/i,'perps/tokens').replace(/^perps\/leaderboard/i,'perps/leaderboard')+(S.route.q.tab==='leaders'?'?tab=leaders':'');
VIEW.desk={
  title:()=> (S.route.tokens?'Perp Tokens':view().match(/leader/)?'Trader leaderboard':'BTC perpetual')+' · world.lol Demo',
  html:()=>{
    if(S.restricted)return `<p class="w-none">Demo · ${S.route.tokens?"Perp Tokens aren't available in your region.":"Trading isn't available in your region."}</p>`;
    const parts=S.route.path.split('/').filter(Boolean);
    const key=parts[0]==='perps'?parts[2]:parts[1]?.replace(/^pt-/,'');
    if(!S.route.tokens && parts.length>2)return '<p class="w-none">Demo · Unknown market. <a href="#/perps">BTC perpetual</a></p>';
    if(S.route.tokens && (key!==undefined&&!sym.test(key)||parts.length>(parts[0]==='perps'?3:2)))
      return '<p class="w-none">Demo · Token unavailable. <a href="#/perp-tokens/">See six Ensemble tokens</a></p>';
    return '<section class="desk-context"><a href="#/perps">‹ All markets</a><span>Desk cash is separate from your cart.<span class="desktop-policy"> It stays here when you switch store wallets. The Markets simulator has its own practice balance.</span></span></section><wl-perps id="trading-desk" aria-label="Demo trading"><p role="status">Opening Demo…</p></wl-perps>';
  }
};
class Desk extends HTMLElement {
  async connectedCallback(){
    try{
      await Promise.all([need('js/shop'),need('lane2/WLPerps'),local?need('lane2/WLLocal'):null]);
      if(!this.isConnected || this.controller || S.restricted)return;
      this.page=view();
      this.current=theme();
      this.controller=globalThis.WLPerps.mountPerps(this,{
        embedded:true,route:this.page,theme:this.current,assets,
        local:local?globalThis.WLLocal.book:null,
        onCapacity:data=>globalThis.WLVol.update(data),
        holdings:()=>({
          btcUsd:Math.max(holdingOf('bitcoin')?.usd||0,globalThis.P13?.active()?P13.plan.profile.btcUsd||0:0),
          cart:Object.fromEntries(S.cart.map(x=>[W.byId[x.id]?.sym,x.usd])),
          volInCart:S.cart.find(x=>x.id==='pt-vol')?.usd||0,
          ownsVol:!!holdingOf('pt-vol')
        }),
        addToCart:(token,amount)=>{
          if(!S.restricted && sym.test(token) && amount>=10)
            return run('addUsd','pt-'+token.toLowerCase()+':'+amount);
        },
        navigate:path=>{
          const sub=path.replace(/^#?\//,'').replace(/\/$/,'');
          location.hash='/'+(sub==='perps'?'perps/desk':sub+'/');
        },
        onTheme:value=>{S.theme=value;look();save()}
      });
      this.watch=new MutationObserver(()=>this.sync());
      this.watch.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
      dark.addEventListener('change',this.sync);
    } catch(e) {
      this.textContent='Demo unavailable. Reload to try again.';
      console.error(e);
    }
  }
  sync=()=>{
    if(!this.controller || S.route.name!=='desk')return;
    const next=view();
    if(next!==this.page){this.page=next;this.controller.navigate(next)}
    const t=theme();
    if(t!==this.current){this.current=t;this.controller.theme(t)}
    this.controller.refresh();
  };
  disconnectedCallback(){
    this.watch?.disconnect();
    dark.removeEventListener('change',this.sync);
    this.controller?.destroy();
    this.controller=null;
  }
}
customElements.define('wl-perps',Desk);
AFTER.push(()=>document.getElementById('trading-desk')?.sync());
