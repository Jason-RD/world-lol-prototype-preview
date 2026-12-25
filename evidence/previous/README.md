# world.lol · Round 4 Pass 10 candidate

**Demo only.** Unzip the whole archive. Open [desktop](pages/home/desktop.html) or [phone](pages/home/phone.html) locally. Keep the folder structure intact. Both open the responsive store. For matching screenshots use 1440 × 900 or 390 × 844. The default color scheme follows the device.

## Five-minute review

1. Browse Market, then **Most swapped in 24 hours**. Add the same coin twice. Open Demo and select Active Holder to see the wallet-aware row.
2. In a fresh Demo, open SOL. **Add all 3** puts SOL $50, JUP $25 and RAY $25 into one cart. Use Undo, or edit the pack and split it evenly. Choose Funded Buyer before starting the checkout walkthrough.
3. In another empty cart type `sol 100, eth, wif 25` into search and press Enter. Check the bill, press **Check & Buy · $153.75**, approve the practice prompts and follow delivery. Expect +56.25 LOL.
4. Open **Perp Tokens**. Tap the plus on 6× long BTC. Read the loss example, then confirm or see details. Try adding the other direction. Each token needs its own first confirmation. The charts are BTC references. The Dec 25 marks are separate. In Demo, select Restricted to test suppression.
5. Try **Make it $100** on a fresh $25 ENA quote. In Demo, try a failed practice sell check before signing. No account, real wallet or funds are involved.

## Review materials

- [Visual review](screenshots/index.html) and [opening rows](opening-rows.csv)
- [Test report](Pass10-TEST-REPORT.md), [open items](Pass10-OPEN-ITEMS.md), [design decisions](DESIGN-RATIONALE.md) and [control evidence](ACTIONS-CHECKLIST.md)
- [Editable project](source/README.md), [source patch from Pass 9](patches/01-pass10.patch) and [rebuild proof](evidence/patch-replay.txt)
- [Automated acceptance](pass10-acceptance.js) and [device verification protocol](evidence/device-check-28.md)

## Reproduce locally

With Node 24 and Python 3 available, run `npm install` in `source` and `npx playwright install chromium` there. Run `npm run build` in the same directory. Preserve the included store data and logos. At the extracted root, run `bash evidence/accept-both.sh`. This starts a loopback server and captures light and dark results at both viewports. The all-in-one script needs its packaged evidence folder and Playwright module resolution. The wrapper sets this up. For a single served copy use `NODE_PATH="$PWD/source/node_modules" node pass10-acceptance.js http://127.0.0.1:8765` with that server running.

The Python replays require Playwright for Python and Chromium. From the archive root use `bash evidence/rows.sh`, `bash evidence/purchases.sh`, `bash evidence/recheck.sh`, `python3 evidence/interaction-pass10.py` and `python3 evidence/offline-smoke.py`. Set CHROMIUM to a local Chromium executable if needed. Screenshots and reports will be regenerated. Verify the archive before changing any files with `sha256sum -c SHA256SUMS.txt`.

The original `pass9-acceptance.js` and earlier notes are retained for provenance only. Pass 10 supersedes earlier expected portfolio values and the five-minute activity selector. No deployment or independent Claude review of this candidate is implied.
