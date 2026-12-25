# world.lol Round 4 Pass 12 — independent audit

**When:** Friday, Dec 25, 2026, morning MT  
**Candidate:** `next-pass/master-pass12/world-lol-R4-Pass12-candidate.zip`  
**Scope:** Independent check only. Nothing was deployed, no browser chat was opened, and nobody was messaged. The live preview was not changed.

## Deploy verdict

**Do not deploy this as a live store.**

The two Pass 11 shopper failures are fixed, and the Pass 11 protections rechecked here still pass. The candidate's own suite is 117/117 on all four theme and viewport pairs. That is not a live-release pass:

- The suite itself ends with `28-E emulated. 28-M physical Safari + Android PENDING.`
- Checkout is still a demo: "A demo. Nothing real is signed or paid."
- Perp Token period chips say `1D`, not `24H`. The NAV numbers match the file. This is a label mismatch, not a wrong chart.

No shopper-facing failure from the requested checks needs a failure screenshot. None is attached.

## 1. ZIP integrity and checksums

| Check | Result |
|---|---|
| ZIP size | 43,745,680 bytes |
| ZIP SHA-256 | `a7e72569e87c284ab6804ced42ae6e5fcf92164dd109a9df0da622e0754a5508` — matches |
| `unzip -t` | No errors detected |
| Unpacked vs ZIP | `diff -rq` found 0 differences |
| `SHA256SUMS.txt` | 1,823 of 1,823 files OK |

## 2. Candidate acceptance suite

Run from inside `unpacked/`. Each run pairs one phone size with desktop 1440×900.

| Theme | Phone | Desktop | Pass lines | Fail lines | Summary |
|---|---|---|---:|---:|---|
| Light | 390×664 | 1440×900 | 117 | 0 | 117 of 117 checks passed |
| Light | 390×844 | 1440×900 | 117 | 0 | 117 of 117 checks passed |
| Dark | 390×664 | 1440×900 | 117 | 0 | 117 of 117 checks passed |
| Dark | 390×844 | 1440×900 | 117 | 0 | 117 of 117 checks passed |

Logs: `pass12-simulation/acceptance/`.

## 3. The two Pass 11 failures

| Requirement | Result | Measured |
|---|---|---|
| Phone Full Data Table shows Coin, Price, active 24H change, and compact + inside 390 px, with ONDO untruncated | **Pass** | Coin 17–181, Price 181–288, 24H 288–373. `+5.56%` ends at x=367. Compact + is 44×44. ONDO is written in full. Opening rows have no overflow. Screenshot: `shots/phone-table.png`. |
| Holder wallet shows `Popular · not in your wallet yet` and excludes held coins | **Pass** | After the Demo holder wallet is chosen, the heading is `Popular · not in your wallet yet` and the caption says `Excludes your holdings`. Shelf links: pump-fun, skyai, dgrid-ai, venice-token, useless-3, collector-crypt, meteora, derive, aster-2, morpho, unibase, tagger. Held coins include ETH, HYPE, AERO, SOL, WIF, PEPE, LINK, AAVE, UNI, VIRTUAL, BONK, CAKE, JUP, FARTCOIN. None of those held coins are on the shelf. Screenshot: `shots/phone-holder-popular.png`. |

Calling `W.ACT.who("holder")` alone left the heading as `Most swapped in 24 hours`. The Demo picker is the shopper path, and that path passes.

## 4. Pass 11 protections

| Requirement | Result | Measured |
|---|---|---|
| No sticky bottom checkout bar | Pass | After the confirmation clears, fixed chrome is the header and bottom tabs only. |
| 6-second top confirmation | Pass | `✓ ENA $25 added · Undo · Check out · ×`, top 104 px, height 44 px. Gone at 5.71 s. |
| Reload does not restore the confirmation | Pass | Notice empty after reload. |
| Cart bottom tab | Pass | Empty: `Home · Shop · Perps · Cart · Your coins`. After one add: `1 $25.50`. |
| LOL in header and Your coins | Pass | Cold header `Earn LOL`. Holder Your coins shows LOL rewards, 498.75 LOL ready to collect. |
| Perp Tokens shelf 3, packs shelf 4 | Pass | Market, Most swapped in 24 hours, Perp Tokens, Buy 3 as a pack, The meme board, Moving both ways, What whales are doing, Blue chips. |
| Home under 5,000 px | Pass | 4,913 px at 390×844. |
| Shop first chart | Pass | Phone 219 px. Desktop 193 px. |
| Desktop Quick View is click-only | Pass | Sweep opened nothing. Click on Quick look opened the preview. |
| `ivol` and typed-list search | Pass | `ivol` first result `6× long BTC · iVOL`. `sol 100, ivol 25` opens the iVOL sheet. Restricted `ivol` returns `MEET48 IDOL` and no Perp Token. |
| Back restores search | Pass | Search `ondo`, open Ondo, Back. Query stays `ondo` and suggestions stay open. |
| Coin page opens on the tapped period | Pass | Home set to 7D, tap Lido. Coin page 7D pressed. |
| Returning Keep shopping | Pass | After SOL and BTC, Home shows `Keep shopping`. |
| One-screen checkout at 390×664 | Pass | Pay button bottom 651 px. Coin, pay with, map, bill, and pay button are on screen. |
| Coin $250 does not change the next + | Pass | Next SOL + added $25. |
| $4 disables checkout | Pass | `Enter $5 or more`, disabled. |
| Extra decimals are not truncated | Pass | `25.555` stays. Button `Enter dollars with up to 2 decimals`, disabled. |
| Undo is scoped | Pass | BTC removed, ENA stays $50. |
| Split checkout Back keeps the basket | Pass | Browser Back restored ENA $25 and iVOL $25. It landed on `#/`, with the basket intact. |
| First-add sheet after persona switch | Pass | iVOL sheet returned after switching to buyer. |
| Back closes the Demo sheet | Pass | Sheet closed, hash stayed `#/`. |
| Back restores shelf and sideways scroll | Pass | Popular rail left stayed 171. Shelf top stayed −79. 7D stayed pressed. |

## 5. Perp Token charts

Candidate `source/gen/ptok-nav.json` is byte-identical to the supplied `ptok-nav.json`.

Six cards each draw their own line. The lines are distinct. No `BTC reference` label.

| Token | Shown 1D / 30D | File 1D / 30D | Shown vault | File vault |
|---|---|---|---|---|
| iVOL | +3.8% / −89.35% | +3.8% / −89.35% | $28.9K | $28,878.90 |
| VOL | −7.23% / −14.6% | −7.23% / −14.6% | $76.4K | $76,437.24 |
| BULL | +0.78% / −9.8% | +0.78% / −9.8% | $38.8K | $38,777.20 |
| BEAR | −1.03% / +3.35% | −1.03% / +3.35% | $22.1K | $22,129.59 |
| iBEAR | +0.67% / −18.38% | +0.67% / −18.38% | $25.1K | $25,108.69 |
| iBULL | −1.3% / −31.09% | −1.3% / −31.09% | $53.1K | $53,094.56 |

The period control reads `1D · 7D · 30D · Since Sep 30`. The locked brief asked for `24H` labels. The 1D and 30D numbers match the file.

## 6. Checkout

| Case | Result |
|---|---|
| Buyer basket SOL $100, ETH $25, WIF $25 | Auto `Pay with 2 balances`: USDC on Solana plus USDT on Ethereum. Copy: `Automatic · local stablecoins first, then bridge and gas costs.` Total $150.72. Map lists 3 signatures: Solana batch, Ethereum token approval, Ethereum swap. Routes: Jupiter and 1inch. |
| Same basket, Change to USDC on Solana | Override works. `Use automatic funding` remains. |
| Buyer ENA $25 | Auto `Pay with USDT · Ethereum`, total $25.20, 2 signatures: approval and swap. |
| New visitor ENA $25 | No held portfolio. Pays with USDC on Solana, $25.50, map shows Relay Solana → Ethereum, 1 signature. |
| Trouble POPCAT $50 + AERO $50 | Auto `Pay with USDT · BNB Chain`. Total $102.47. Map lists token approval, then bridges. Routes named: Relay BNB Chain → Solana and LI.FI BNB Chain → Base. Reserve copy: `SOL wallet reserve` / `Stays in your Solana wallet for future gas. No extra fee.` and `ETH wallet reserve` / `Stays in your Base wallet for future gas. No extra fee.` `ETH left for later` is gone. |
| iVOL $25 | Map lists `Relay · Solana → HyperEVM` and `Ensemble · deposit HyperEVM USDC → mint iVOL`. 1 signature. |
| Turtle $1,000 ENA | Turtle and Fox are visible. Map lists token approval and `Open Order Box`, 2 signatures. `Scheduled slices need no further signatures.` |

Signature counts change with the route: 1, 2, or 3 in these cases. The bill repeats the same count.

## 7. Formula and first load

- Candidate `ai-formula/storefront-formula.json` is identical to the canonical file. SHA-256 `d42d2c7cbf5f66e7d93159dcf7e88e4d10354eaac98de370e486c7d13c15f445`.
- `source/tools/formula.mjs` compiles that file together with `ai-formula/pass12-policy.json`. The generated object is inside `store/js/formula.js` (2,179 bytes, under 7 KB). The policy file supplies category inputs and keeps the locked shelf order. That is a documented overlay, not a different formula source.
- Changing popular copy, popular length, and shelf order changed the rendered Home. Missing or broken `formula.js` opened the default store. Holder copy in the compiled settings is `Popular · not in your wallet yet`.
- First load, phone Home HTML plus directly referenced CSS/JS, each file gzipped separately and summed: raw 507,598 bytes. Independent gzip level 6: **167,657 bytes**. Candidate's own level-6 figure: 167,556 bytes. Both are under 170,000 bytes. Pass.

## 8. Five personas

No page errors and no logged frictions on phone or desktop.

| Persona | What happened | Friction |
|---|---|---|
| New | Home, add ENA, confirmation appeared and cleared, table, Perp Tokens, coin, cart, checkout. | None logged. |
| Returning | Returned to Home after coin visits. Keep shopping is present. | None logged. |
| Buyer | Typed list added SOL $100, ETH $25, WIF $25. Cart $150.72. Checkout used 2 balances and 3 signatures. | None logged. |
| Holder | Popular heading is `Popular · not in your wallet yet`. Wallet $5,983.62, 18 assets. | None logged. |
| Trouble | Checkout POPCAT $50 + AERO $50, $102.47, 3 signatures, reserve copy clear. | None logged. |

## 9. Recordings

- Phone, 390×844, 28.6 s: `/workspace/world-lol-critique/top500-coins-dec23/pass12-simulation/world-lol-phone-pass12-customer-sim.mp4`
- Desktop, 1440×900, 29.2 s: `/workspace/world-lol-critique/top500-coins-dec23/pass12-simulation/world-lol-desktop-pass12-customer-sim.mp4`
- Contact sheet: `/workspace/world-lol-critique/top500-coins-dec23/pass12-simulation/pass12-contact-sheet.png`

The phone video shows the add confirmation, the confirmation gone, the phone table with ONDO and 24H, the holder shelf `Popular · not in your wallet yet`, the Perp Token NAV charts, and checkout payment plus the transaction and signature map.

## 10. Next-pass fixes

1. Keep the phone table, holder Popular shelf, real NAV lines, vault sizes, payment selection, and signature map. They passed here.
2. Rename the Perp Token `1D` chip to `24H` if the locked label rule still applies.
3. Run 28-M on a real iPhone Safari and a real Android Chrome before any live claim.
4. Keep checkout in demo until routes are executable quotes. Do not treat this zip as live.
