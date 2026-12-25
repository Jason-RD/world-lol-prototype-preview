# world.lol · Round 4 Pass 12 candidate

**Offline Demo.** Extract the entire ZIP. Open [phone](pages/home/phone.html) or [desktop](pages/home/desktop.html) in a browser. Keep the folders together. No build, server, keys or real wallet are needed. To force a color scheme, append `?theme=dark` or `?theme=light` to the HTML filename.

## Five minutes with the candidate

1. **Home.** Tap the table icon next to the chart grid. Check ONDO, price and 24H. Tap 7D or 30D to move the selected change column next to Price. Swipe left to see the remaining data. Switch back to the chart grid.
2. **Wallet.** Open Demo and choose the active holder. Return from Your coins. Popular now reads “Popular · not in your wallet yet”. Adding a coin leaves it in place while its amount changes. The top confirmation gives you six seconds to undo. The phone Cart tab keeps the running count and dollars.
3. **Ensemble.** Open Perp Tokens from shelf 3 or the navigation. Change the period and open iVOL. Try Buy now. On first use, read the risk sheet and confirm to see a simulated quote. No real funds move.
4. **Funding.** Switch to Funded buyer with an empty cart. Enter `sol 100, eth, wif 25` in search. Open Cart and Check out. Expand Transaction & Signature Map. The automatic route uses local dollar balances. Choose Change and USDC on Solana to see one source, one signature and a bridge. Use automatic funding to restore the original plan.
5. **Orders.** With a fresh funded buyer, try ENA at $1,000. Choose Turtle or Fox in checkout and change the schedule. Inspect the approval, Order Box and planned slices. An instant $2,500 ENA order exercises a split across two holdings.

## Handoff

- [Test report](Pass12-TEST-REPORT.md) · [Open items](Pass12-OPEN-ITEMS.md) · [Screenshots](screenshots/) · [SHA-256 manifest](SHA256SUMS.txt)
- [Acceptance entry point](pass12-acceptance.js) · [Navigation checks](evidence/navigation11.cjs) · [Pass 12 checks](evidence/pass12.cjs) · [Matrix logs](evidence/checks/matrix/)
- [Independent audit](evidence/PASS11-INDEPENDENT-AUDIT.md) · [Pass 11 baseline](PASS11-LOCKED-BRIEF.md) · [Implementation notes](engineering/PASS12.md)
- [Canonical formula](ai-formula/storefront-formula.json) · [Presentation rules](ai-formula/pass12-policy.json) · [Hourly NAV source](source/gen/ptok-nav.json)

Run `sha256sum -c SHA256SUMS.txt` at the archive root before changing files. For development, use Node 24. Run `npm install` in source/, followed by `npx playwright install chromium`. Run `node pass12-acceptance.js` at the archive root. For a rebuild run `npm run build` inside source/. This candidate uses plain JS modules and CSS. Files under evidence/previous/ and source/tests/ describe prior builds. Only the root Pass 12 suite is authoritative for this candidate.
