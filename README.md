# world.lol · Round 4 · Pass 23

Extract the ZIP before opening **index.html**. Choose **Open interactive Demo** for the full shop or **Explore Perps** for the grid. The other links are individual design references. The shop works offline in a current Chromium browser. Use the same tab for Home, Perps, Perp Tokens and the cart. Amounts, positions, quotes and confirmations belong to the selected Demo profile. Nothing signs, broadcasts or moves real funds.

## Review the storefront

- The regular entry opens the chart-first shop. The preloaded test entries are **pages/home/phone.html** and **pages/home/desktop.html**. Use a 390 × 844 or 1440 × 900 viewport. The interface follows the device theme.
- In the Demo menu, pick the funded buyer. Check the third and fourth shelves. Open a Perp Token, choose an amount and check the two fees. Only the shop fee generates LOL.
- Open **Perps** for the tiled grid. Try **Volume spikes**, then open BTC. Change Day to Swing, try the indicator controls, and use the market selector. Replay moves the historical chart only. The preview never submits on market selection.
- To inspect the partial-fill notice, open **store/index.html** and append `#/perps/BTC?state=partial`. The notice is an illustrative design state. Dismiss it to continue viewing BTC. The chart remains visible.
- For the pack with a third Solana coin, use `#/wallet/solana/demo-wif-demo-whale`. For a sourced wallet network use `#/coin/ondo-finance`, expand **Top wallets & network**, then select a holder. Each observation has its own snapshot date. No live customer accounts are read.
- Perps and Perp Tokens are enabled. Regional screens are dormant. For an isolated visual test, set `window.WORLD_FEATURES={productGate:true}` and `window.WL22={country:'US'}` in DevTools, then navigate between `#/perps` and `#/perps/tokens`. Reload to restore the default. This is a preview flag, not a deployment decision.

## World Manager sample

**PerpsDesk.tsx**, **perps.html**, **perps-390.png**, **perps-1440.png** and **field-map.json** for the partial review are under **samples/** with their own README. Submit that folder’s six files together. The similarly named root files describe the annotated design set. The standalone sample uses the smaller, recorded Lane 47 v3 fixture. Its wallet is a read-only prop. It does not mutate the full storefront's Demo profile. Open **index.html** for the integrated experience.

The component takes a typed snapshot and initialPath. The JSON in perps.html supplies the example props. Use React and lucide-react in the host, or open the supplied HTML without installing anything. The grid precedes all scripts. BTC includes the partial fill and Details view. The hidden component variants require both geoBlockEnabled and notOffered.

The design handoff covers 37 routes including two hidden variants. Use ?review=1 on either Home entry to stay in the annotated design. The checksum list covers every file except itself and manifest.json. The manifest includes SHA256SUMS.txt.

Read **TEST-REPORT.md** for measured results. The official design-check.mjs was unavailable. The included local checks cannot certify a World Manager pass.
