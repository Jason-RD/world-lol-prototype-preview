// The four demo wallets. Real coins at the prices of the snapshot; the amounts, the costs and the past orders are made up and say so on the page.
import { byId, NOW } from './data.js';
import { S } from './state.js';
const H = 36e5, D = 864e5;
/** money: coin, chain, amount, and what one cost on average (null for money that is only there to pay with) */
/** lol: what the orders and the slices below have earned. Collected: the two oldest orders */
export const WHO = {
  new: { id: 'new', wallet: null, lol: null },
  buyer: { id: 'buyer', wallet: { name: 'Demo wallet', accounts: { solana: '7xKq…9fDz', evm: '0x4c1E…a07B' }, money: [['usd-coin', 'solana', 1240], ['solana', 'solana', 6.2], ['ethereum', 'base', .42], ['usd-coin', 'base', 600], ['tether', 'ethereum', 2000], ['ethereum', 'ethereum', .15], ['ethereum', 'arbitrum', .25], ['usd-coin', 'arbitrum', 300], ['binancecoin', 'bnb', .3]] }, lol: { waiting: 0, collected: 0 } },
  holder: { id: 'holder', wallet: { name: 'Demo wallet', accounts: { solana: 'H4rv…3mPk', evm: '0x91b7…D2e4' }, money: [['usd-coin', 'solana', 310.4], ['solana', 'solana', 8.4, 71.2], ['dogwifcoin', 'solana', 4200, .0842], ['bonk', 'solana', 120000000, .0000023], ['jupiter-exchange-solana', 'solana', 900, .141], ['fartcoin', 'solana', 2600, .0918], ['ethereum', 'ethereum', .6, 1388.4], ['pepe', 'ethereum', 92000000, .00000291], ['uniswap', 'ethereum', 62, 3.42], ['chainlink', 'ethereum', 45, 8.9], ['aave', 'ethereum', 3.2, 96.5], ['ethereum', 'base', .11, 1420], ['aero', 'base', 1500, .334], ['virtual-protocol', 'base', 800, .412], ['hyperliquid', 'hyperevm', 9, 47.3], ['pancakeswap-token', 'bnb', 140, 1.18], ['binancecoin', 'bnb', .08], ['pt-bull', 'hyperevm', 180, .71], ['pt-bear', 'hyperevm', 12, 6.9]] }, lol: { waiting: 498.75, collected: 225 } },
  trouble: { id: 'trouble', wallet: { name: 'Demo wallet', accounts: { solana: '9Qd2…Lw5e', evm: '0x7e05…41Fc' }, money: [['usd-coin', 'solana', 38], ['solana', 'solana', .0021], ['usd-coin', 'ethereum', 900], ['tether', 'bnb', 640], ['binancecoin', 'bnb', .02], ['popcat', 'solana', 2100, .0312]] }, lol: { waiting: 110, collected: 0 } },
};
/** the past of a wallet: orders that are done, and one slow order that is still running */
export function pastOf(who) {
  if (who === 'holder') return {
    orders: [
      { id: 'W-1042', kind: 'buy', at: NOW - 5 * H, state: 'done', from: 'usdc-solana', lines: [['dogwifcoin', 100], ['aero', 100], ['chainlink', 50]] },
      { id: 'W-1037', kind: 'sell', at: NOW - 2 * D, state: 'done', from: 'usdc-base', lines: [['virtual-protocol', 120]] },
      { id: 'W-1029', kind: 'buy', at: NOW - 4 * D, state: 'partial', from: 'usdc-solana', lines: [['pepe', 100], ['aave', 100], ['fartcoin', 50]], failed: ['fartcoin'] },
      { id: 'W-1011', kind: 'swap', at: NOW - 9 * D, state: 'done', from: 'eth-ethereum', lines: [['uniswap', 150]] },
      { id: 'W-0988', kind: 'buy', at: NOW - 21 * D, state: 'done', from: 'usdc-solana', lines: [['hyperliquid', 250], ['jupiter-exchange-solana', 100], ['bonk', 100]] },
    ],
    slow: [{ id: 'S-204', mode: 'turtle', coin: 'aero', chain: 'base', usd: 600, slices: 8, done: null, every: 60, slip: 2, skip: 5, startedAt: NOW - 2.5 * H, state: 'working', from: 'usdc-solana' }, { id: 'S-198', mode: 'fox', coin: 'pudgy-penguins', chain: 'solana', usd: 300, slices: 8, done: null, every: 30, slip: 2, startedAt: NOW - 2.3 * H, state: 'working', from: 'usdc-solana', back: 20, cap: 1.5 }],
  };
  if (who === 'trouble') return { orders: [{ id: 'W-1050', kind: 'buy', at: NOW - 3 * H, state: 'partial', from: 'usdc-ethereum', lines: [['popcat', 50], ['aero', 50]], failed: ['aero'] }], slow: [{ id: 'S-211', mode: 'turtle', coin: 'dogwifcoin', chain: 'solana', usd: 120, slices: 4, done: 2, every: 30, slip: 1, startedAt: NOW - H, state: 'stuck', from: 'usdc-solana' }] };
  return { orders: [], slow: [] };
}
/** the wallet as it stands now, or null */
export const wallet = () => S.wallet;
export function sitDown(who) { globalThis.SH?.resetConsent(); const w = WHO[who], p = pastOf(who); S.who = who;S.checks={};S.declines={};if(S.demoFailed)S.gateCase=0;delete S.demoFailed;delete S.practiceSource;S.manualPay=false;S.payPlan={}; S.wallet = w.wallet ? JSON.parse(JSON.stringify({ name: w.wallet.name, accounts: w.wallet.accounts, money: w.wallet.money.map(([id, chain, n, cost]) => ({ id, chain, n, cost: cost ?? null })) })) : null; S.lol = w.lol ? { ...w.lol } : null; S.orders = p.orders; S.slow = p.slow; S.t0 = 0; S.skew = 0; S.land = {}; S.dest = {}; S.gasless = false; S.perp = who === 'holder' || who === 'trouble' ? { seed: who } : null; globalThis.PP?.settle();  if(S.restricted&&S.wallet)S.wallet.money=S.wallet.money.filter(x=>!byId[x.id]?.pt); }
export const worth = (m) => m.n * (byId[m.id]?.px ?? 0);
export const holdingOf = (id) => { const l = S.wallet?.money.filter((m) => m.id === id) || [], n = l.reduce((a, m) => a + m.n, 0); return n ? { n, usd: l.reduce((a, m) => a + worth(m), 0), where: l } : null; };
export const walletSum = () => S.wallet?.money.reduce((a, m) => a + worth(m), 0) ?? 0;
