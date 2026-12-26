const {pathToFileURL}=require('node:url'),path=require('node:path'),fs=require('fs');
const root=path.resolve(__dirname,'../..'),{chromium}=require(require.resolve('playwright',{paths:[root+'/source']}));
const wallet=require('../../source/gen/intel16.json').wallets.find(x=>x.walletId==='multi-token-rotator');
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME_BIN||'/tmp/chromium',args:['--disable-gpu']});
try{
const p=await b.newPage({viewport:{width:1440,height:900},offline:true,reducedMotion:'reduce'});p.setDefaultTimeout(6000);
await p.goto(pathToFileURL(path.join(root,'pages/home/desktop.html')).href);await p.waitForFunction(()=>window.SH&&window.P13);
const go=async r=>{await p.evaluate(s=>location.hash=s,r);await p.waitForTimeout(510);console.log('##',r)};
const L=s=>p.locator(s).first(),text=async(s='#main')=>(await L(s).innerText()).replace(/\n+/g,' ');
await go('/lol');console.log((await text()).match(/Fair launch.{0,300}/i)?.[0]);
for(const id of ['bitcoin','solana','ethereum']){await go('/coin/'+id);console.log((await text('[data-ip=people]')).slice(0,415), (await text('[data-ip=people]')).match(/.{0,20}(demo|treasury-linked).{0,60}/gi))}
for(const id of ['BTC','ETH','SOL','HYPE']){await go('/perps/'+id);console.log((await text()).match(/.{0,30}(without managing|leveraged|exposure|zero).{0,78}/gi))}
await go('/perps');console.log(await text('.sim14'));console.log((await text()).match(/.{0,60}(leaderboard|prize|300 LOL|120 LOL).{0,135}/gi));
await go('/perps?tab=leaders'); console.log((await text()).slice(0,740));
await go('/perps/leaderboard');console.log((await text()).slice(0,700));
await go('/');await L('.wallet-choice').click();await L('[data-act=who][data-a=dry_powder_whale]').click();
await go('/perps/tokens/iVOL');console.log(await text('.w-ptbuy'));console.log(await p.evaluate(()=>W.ptoks.map(t=>[t.sym,t.vaultSize,t.room])));
await go(wallet.route+'?from=ONDO');console.log(await text('.ip-pack'));console.log((await L('.ip-wallet').innerHTML()).match(/.{0,220}>CAP<.{0,60}/)?.[0]);
await L('.ip-wallet').screenshot({path:path.join(__dirname,'before.png')});
}finally{await b.close()}
})()
