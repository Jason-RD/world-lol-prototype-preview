# Pass 14 · 100,000 paired synthetic visits

**Scenario test only.** No observed shopper behavior, executed orders or evidence of causal lift. Each of the 100,000 virtual visitors sees both arms with the same random draws. There are 200,000 evaluations per scenario. Sixteen supplied personas contribute exactly 6,250 pairs apiece. This equal mix is a stress test.

## Main scenario

| Arm | Orders | Fills | Fills / visitor | Ensemble buyers | Conversion | Packs | Attach |
|---|---:|---:|---:|---:|---:|---:|---:|
| A · static | 17032 | 19418 | 0.19418 | 2527 | 2.53% | 607 | 3.56% |
| B · personalized | 17290 | 19627 | 0.19627 | 1528 | 1.53% | 663 | 3.83% |

The model changes filled lines by 209, Ensemble buyers by -999 and attached packs by 56. A completed swap is one settled line in a simulated order. A three-pack adds three lines. Conversion divides visitors with an Ensemble fill by all visitors. Attach divides orders containing a pack by all settled orders. One order maximum per visitor.

## What happens if only shelf positions change?

| Arm | Orders | Fills | Fills / visitor | Ensemble buyers | Conversion | Packs | Attach |
|---|---:|---:|---:|---:|---:|---:|---:|
| B · captured | 17290 | 19627 | 0.19627 | 1528 | 1.53% | 663 | 3.83% |
| B · positions 3 and 4 | 18069 | 21192 | 0.21192 | 2556 | 2.56% | 842 | 4.66% |

Here the personalized picks stay fixed. Only the token and pack shelves move to third and fourth. This isolates the modeled effect of early reach. No such change has been made in the UI. 12 of 16 phone layouts show Perp Tokens later than position 3. In this scenario, shelf reach matters more than product matching. Product eligibility, evidence and disclosures must remain constant in any experiment.

## Sensitivity to assumptions

| Arm | Orders | Fills | Fills / visitor | Ensemble buyers | Conversion | Packs | Attach |
|---|---:|---:|---:|---:|---:|---:|---:|
| A · 0.00% response | 15975 | 19202 | 0.19202 | 2355 | 2.35% | 915 | 5.73% |
| B · 0.00% response | 15975 | 19202 | 0.19202 | 2355 | 2.35% | 915 | 5.73% |
| A · 50.00% response | 16485 | 19222 | 0.19222 | 2446 | 2.45% | 734 | 4.45% |
| B · 50.00% response | 16619 | 19400 | 0.19400 | 1972 | 1.97% | 781 | 4.70% |
| A · 100.00% response | 17032 | 19418 | 0.19418 | 2527 | 2.53% | 607 | 3.56% |
| B · 100.00% response | 17290 | 19627 | 0.19627 | 1528 | 1.53% | 663 | 3.83% |

The null control asserts identical results when the layout response is zero. The sign of a difference is conditional on shopper intent, scroll depth and the assumed penalty for held assets. Do not optimize product defaults using the model alone.

## Independent planner run

| Arm | Orders | Fills | Fills / visitor | Ensemble buyers | Conversion | Packs | Attach |
|---|---:|---:|---:|---:|---:|---:|---:|
| A · generic ranking | 16995 | 19526 | 0.19526 | 2527 | 2.53% | 658 | 3.87% |
| B · rule plan | 17482 | 19848 | 0.19848 | 1528 | 1.53% | 673 | 3.85% |

The first exploratory benchmark ran the pure rules using raw planner slot indices, three configured guest packs and a basic volume list. It measured planned positions before the phone adapter inserted Popular and Keep shopping. The primary result above replaces these assumptions with the layouts actually rendered by the browser.

## Method and inputs

- Run **node ai-formula/sim-100k.mjs** with Node 22 or later. Seed 20261225. The 32-bit recurrence and all coefficients are in this file. Repeated runs overwrite only the two reports.
- A freezes the guest storefront for everyone. B uses the exact 16 personalized phone layouts captured in exposures.json by evidence/collect-exposures.cjs. The capture runs the bundled formula and personalization modules and records the first 12 Popular IDs, 49 packs across profiles, actual shelf positions, preferred Ensemble products and the first three deeper rows for each persona. The model does not simulate wallet signatures, actual reach, on-chain execution, retention, rejection or refunds. The planner control separately re-runs buildRows and buildPersonalizedStorefront with the included snapshot.
- The model samples one of five picks. Reach is 2 + floor(10 × U²). At reach 8 or deeper, half of shoppers sample a deeper row instead. Spot intent starts at 21% connected and 10% disconnected. Each matching chain or asset kind adds 14% relative to intent. Existing ownership removes 28% relative. These are modeling choices.
- A reachable token shelf has a 5% modeled selection probability, multiplied by 1.5 for a match to a uniformly sampled preferred token. A pack needs spot intent, shelf reach and a 9.5% draw, reduced by 55% on ownership overlap. A shared completion draw uses 74% connected, 47% guest and 31% for recovery. Sensitivity interpolates the fit terms and actual shelf exposure with a common third-slot control.
- The Dec 23 snapshot, Dec 25 Ensemble data, persona definitions and pack recipes are inputs. All response probabilities are hypothetical. No external analytics were used.

## Captured program

| Persona | Window | First three deeper rows | Lead | Perp Tokens position | Pack position |
|---|---|---|---|---:|---:|
| new | 24h | flow, up, size | iVOL | 3 | 4 |
| returning | 24h | flow, venues, yesterday | iBEAR | 7 | 4 |
| buyer | 24h | flow, venues, yesterday | iBEAR | 7 | 5 |
| holder | 24h | flow, venues, yesterday | iBULL | 6 | 5 |
| trouble | 24h | flow, venues, size | BULL | 8 | 4 |
| btc_hodler | 30d | pool, size, depth | VOL | 3 | 6 |
| eth_maxi | 7d | flow, venues, week | BEAR | 6 | 5 |
| sol_meme_sniper | 1h | busy, turn, speed | iVOL | 7 | 6 |
| dry_powder_whale | 24h | flow, venues, size | iVOL | 6 | 4 |
| base_social | 24h | flow, venues, size | iBEAR | 6 | 5 |
| bnb_retail | 24h | flow, venues, yesterday | iBEAR | 8 | 4 |
| hyperevm_perps | 24h | flow, venues, size | iBEAR | 3 | 5 |
| rwa_allocator | 7d | flow, venues, week | iBEAR | 8 | 6 |
| cycle_whale | 30d | pool, size, depth | VOL | 3 | 7 |
| ai_gaming | 24h | flow, venues, size | iBEAR | 6 | 5 |
| micro_degen | 1h | busy, turn, speed | iVOL | 7 | 6 |

## Persona slices

| Arm | Orders | Fills | Fills / visitor | Ensemble buyers | Conversion | Packs | Attach |
|---|---:|---:|---:|---:|---:|---:|---:|
| new · A | 392 | 437 | 0.06992 | 118 | 1.89% | 11 | 2.81% |
| new · B | 392 | 437 | 0.06992 | 118 | 1.89% | 11 | 2.81% |
| returning · A | 1112 | 1264 | 0.20224 | 161 | 2.58% | 39 | 3.51% |
| returning · B | 1052 | 1234 | 0.19744 | 75 | 1.20% | 55 | 5.23% |
| buyer · A | 1227 | 1378 | 0.22048 | 166 | 2.66% | 38 | 3.10% |
| buyer · B | 1183 | 1327 | 0.21232 | 76 | 1.22% | 43 | 3.63% |
| holder · A | 1279 | 1401 | 0.22416 | 168 | 2.69% | 26 | 2.03% |
| holder · B | 1225 | 1398 | 0.22368 | 91 | 1.46% | 51 | 4.16% |
| trouble · A | 492 | 578 | 0.09248 | 69 | 1.10% | 24 | 4.88% |
| trouble · B | 507 | 609 | 0.09744 | 28 | 0.45% | 33 | 6.51% |
| btc_hodler · A | 1134 | 1309 | 0.20944 | 184 | 2.94% | 44 | 3.88% |
| btc_hodler · B | 1254 | 1431 | 0.22896 | 189 | 3.02% | 42 | 3.35% |
| eth_maxi · A | 1162 | 1329 | 0.21264 | 171 | 2.74% | 45 | 3.87% |
| eth_maxi · B | 1208 | 1351 | 0.21616 | 84 | 1.34% | 41 | 3.39% |
| sol_meme_sniper · A | 1080 | 1190 | 0.19040 | 162 | 2.59% | 26 | 2.41% |
| sol_meme_sniper · B | 1091 | 1197 | 0.19152 | 70 | 1.12% | 30 | 2.75% |
| dry_powder_whale · A | 1127 | 1269 | 0.20304 | 159 | 2.54% | 34 | 3.02% |
| dry_powder_whale · B | 1070 | 1234 | 0.19744 | 88 | 1.41% | 46 | 4.30% |
| base_social · A | 1237 | 1429 | 0.22864 | 177 | 2.83% | 52 | 4.20% |
| base_social · B | 1237 | 1388 | 0.22208 | 101 | 1.62% | 43 | 3.48% |
| bnb_retail · A | 1164 | 1367 | 0.21872 | 171 | 2.74% | 53 | 4.55% |
| bnb_retail · B | 1245 | 1434 | 0.22944 | 54 | 0.86% | 58 | 4.66% |
| hyperevm_perps · A | 1095 | 1314 | 0.21024 | 156 | 2.50% | 60 | 5.48% |
| hyperevm_perps · B | 1104 | 1298 | 0.20768 | 159 | 2.54% | 52 | 4.71% |
| rwa_allocator · A | 1140 | 1306 | 0.20896 | 167 | 2.67% | 42 | 3.68% |
| rwa_allocator · B | 1174 | 1296 | 0.20736 | 59 | 0.94% | 36 | 3.07% |
| cycle_whale · A | 1129 | 1277 | 0.20432 | 162 | 2.59% | 38 | 3.37% |
| cycle_whale · B | 1210 | 1342 | 0.21472 | 161 | 2.58% | 33 | 2.73% |
| ai_gaming · A | 1179 | 1340 | 0.21440 | 167 | 2.67% | 41 | 3.48% |
| ai_gaming · B | 1170 | 1333 | 0.21328 | 100 | 1.60% | 47 | 4.02% |
| micro_degen · A | 1083 | 1230 | 0.19680 | 169 | 2.70% | 34 | 3.14% |
| micro_degen · B | 1168 | 1318 | 0.21088 | 75 | 1.20% | 42 | 3.60% |

## Decision rule

Instrument eligible impressions, unique cart additions, explicit leverage acknowledgement, settled fills, partials and refunds with one random assignment per shopper. Report pack attach and completion beside unique buyers and adverse outcomes. Hold eligibility, disclosures, limits and prices constant. Compare on settled outcomes only after enough real observations. The simulator supplies no evidence that a particular token is suitable.
