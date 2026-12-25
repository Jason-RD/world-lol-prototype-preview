# world.lol · Round 4 · Pass 13 candidate

**Demo only.** Extract the complete ZIP and open [phone](pages/home/phone.html) or [desktop](pages/home/desktop.html). Keep the folders together. No server, keys or wallet extension are needed. External source links need an internet connection. The storefront follows device color settings and offers Light and Dark in the footer.

## Five minutes with the build

1. **Change shoppers.** Select the Demo control beside the logo. Open **Why this layout**. Try the Solana meme sniper, concentrated BTC holder and multi-cycle whale. The first opens an hourly table. The other two open longer-range chart tiles. Use the global amount selector to change the next add. A wallet switch resets demo balances.
2. **Inspect ONDO.** Use search and choose ONDO. Below the chart and buying controls, open **Insider & Top-Holder Pulse**. Switch from 7D to 30D and back. The issuer contract contributes to the top-ten percentage and stays outside the activity counts. Open the Story and X cards to inspect dates, draft summary and links.
3. **Follow a wallet.** Select the ONDO row starting with `0xb829e6`. Open Back to check scroll restoration. You can also paste `0xb829e684df8e31b402a4d4aedf3bbc18a52e7589` into search. Try WIF to see a labeled simulated holder. ETH demonstrates the missing-data state.
4. **Copy a portfolio.** Pick **Shopping wallet** and return to the ONDO address. Select **Copy their top 3 as a pack**. The $100 goes to CAP, SENT and LIT at $43, $32 and $25. Open Cart → Check out → Transaction & Signature Map. Check the four simulated prompts, the $100.53 total and 25 LOL on the receipt. Use the other-token plus buttons for individual adds.
5. **Exercise the earlier checkout.** Select Shopping wallet again. Type `sol 100, eth, wif 25`. Check the three delivery lines and 56.25 LOL. Try the trouble wallet for an alternative route and a network-fee explanation. The mobile Cart stays in the tab bar.

The demo uses Dec 23 spot data and Dec 25 Ensemble and intelligence snapshots. Wallet profiles and balance changes are local. “Live X” shows the supplied dated capture. Nothing refreshes from X, broadcasts a transaction or moves funds.

## Handoff

- [Verification report](Pass13-TEST-REPORT.md) · [Limits and open items](Pass13-OPEN-ITEMS.md) · [Implementation](engineering/PASS13.md)
- [Screenshot review](screenshots/index.html) · [Acceptance suite](pass13-acceptance.js) · [New checks](evidence/pass13.cjs) · [Full run logs](evidence/checks/matrix/)
- [Intelligence specification](inputs/token-intel/TOKEN-INTEL-AND-WALLET-PAGES-SPEC.md) · [Wallet specification](inputs/personalization/WALLET-PERSONALIZATION-SPEC.md) · [Pass 12 independent audit](inputs/pass12-simulation/PASS12-INDEPENDENT-AUDIT.md)
- [SHA-256 manifest](SHA256SUMS.txt) covers every other file in the package. Run `sha256sum -c SHA256SUMS.txt` at the extracted root before editing or installing dependencies.

## Reproduce locally

Use Node 24. Inside `source/` run `npm install`, then `npx playwright install chromium`. Use `npm run build` to rebuild the distribution. Keep the sibling `inputs/` and `ai-formula/` directories in place. At the extracted root run `node pass13-acceptance.js` for all four pairings. Set `CAPTURE=1` for screenshots or `CHROME_BIN` for an existing Chromium executable. Older tests and prior reports record earlier builds.
