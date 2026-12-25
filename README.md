# world.lol · Round 4 · Pass 15 candidate

**Demo only.** Unzip the whole folder and open [phone](pages/home/phone.html) or [desktop](pages/home/desktop.html). No server, wallet, credentials or funds needed. The device theme is the default. Change it under Settings. Start from fresh site data to see the default storefront.

## Five ways to audit this build

1. **First screen**. Choose Demo beside the logo and select the holder. The Home tag reads **18 assets**. ETH held on two networks is counted once, matching Portfolio. Switch to the SOL meme sniper, BTC holder or recovery wallet. Home begins with Market, Popular, Perp Tokens and Buy 3 as a pack. The products change with the wallet. Scroll further to rearrange the remaining rows. Regional restrictions override shelf placement.
2. **Holder evidence and copy controls**. Open BTC and expand Insider & Top-Holder Pulse. The catalog has a 55.09% top-10 share while its cluster map is missing. Then open ONDO, follow the 0xb829… holder, and inspect the pack. With an empty cart the Ethereum CAP leg limits the offer to $19. Confirm CAP $8, SENT $6, LIT $5. The order is checked again on tap. Use Back to return to the token. The [liquidity screenshot](screenshots/390x664-light/103-room.png) shows the confirmation.
3. **Paper trading**. Choose Perps → Leaderboard. Open a profile, or choose the Crypto or Stocks pressure tab. From Practice on BTC, select Long or Short. On a phone this opens the ticket. Adjust the margin, leverage, Take Profit and Stop Loss. **Short · 1 tap** and **Long · 1 tap** place immediate simulated market trades. The slide control remains available. Close the position, then revisit the board to see your fill count. Snapshot positions come from the included HeyZibi data. Only your demo fills update the ranking. The other three traders and award amounts are examples.
4. **LOL**. Open Earn LOL and scroll to Fees in, LOL back. The default volumes show a 50 LOL personal rebate and an additional 75 LOL referral bonus. Friends retain all 750 LOL. Change the starting era, edit either fee tier and select Reset. These figures model fee mechanics, without a token price or cash projection.
5. **Multi-chain checkout**. Pick Funded buyer and type **sol 100, eth, wif 25** into search. Add the three lines and open Cart. Review the payment selection, transaction map, fees and 56.25 LOL estimate. Use the practice prompts to settle the order. No wallet signatures leave this device.

## Review and engineering files

- [Screenshot gallery](screenshots/index.html) with light and dark captures at three sizes
- [Test report](Pass15-TEST-REPORT.md) and [open items](Pass15-OPEN-ITEMS.md)
- [Seeded visitor benchmark](ai-formula/SIM-100K-REPORT.md), [40 additional runs](ai-formula/seed-check.csv) and [wallet first screens](evidence/checks/first-screen.csv)
- [Cross Communicator kit](prod-kit/README.md), [standalone store](prod-kit/store/index.html), [18-lane handoff](engineering/18-LANE-INTEGRATION-AND-DELTA-SPEC.md), [proposed extensions](engineering/pass15-deltas.json) and [verified source patch](engineering/pass15-source.patch)
- [Browser acceptance](pass15-acceptance.js), [new checks](evidence/pass15.cjs) and [SHA-256 manifest](SHA256SUMS.txt)

The authoring source lives in source/. The standalone kit has a self-contained copy so the build team can use it independently. Check the manifest before rebuilding with `python3 evidence/verify-delivery.py` from the extracted root. This archive contains no live exchange connection or approved prize program. Exact parity with the separate GodCandle V1 specification remains unverified.
