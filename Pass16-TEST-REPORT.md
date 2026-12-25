# Pass 16 · Verification record

**Demo candidate · offline.** Playwright drove Chromium against the local folder. Tests exercise the included replay and injected fixtures. Real funds, real devices and deployments are excluded.

## Acceptance results

| Phone viewport | Paired desktop | Theme | Suite | Exit |
|---|---|---|---:|---:|
| 390 × 664 | 1440 × 900 | Light | 205 / 205 | 0 |
| 390 × 664 | 1440 × 900 | Dark | 205 / 205 | 0 |
| 390 × 844 | 1440 × 900 | Light | 205 / 205 | 0 |
| 390 × 844 | 1440 × 900 | Dark | 205 / 205 | 0 |

**820 / 820 counted executions.** Each run records 37 phone checks, 33 desktop checks and 135 shared checks. These are four pairings over six unique viewport and theme combinations. The paired counts are never doubled. See [indexed results](evidence/checks/assertions.csv) and the unmodified console outputs in evidence/checks/cert.

The harness retains 188 earlier check slots and adds A119–A135. Earlier expectations that directly conflict with the audit now check the new copy, eligibility, filtered pack and cap. A98 reports the static shortfall independently. A78 reads two recorded 16-switch runs. The initial dark 844 run caught a reload race before the shop module registered. The failed attempt and navigation rerun remain in evidence/checks. The full replacement run passed. After late prize CSS and metadata cleanup, the P12, P13 and P16 groups ran again across all four pairings, **204 / 204** additional checks (8 + 26 + 17 per pair). See evidence/checks/editorial. These reruns are excluded from the 820 count.

## Independent coverage

- **76 / 76 Node unit tests**, zero skipped. Tests cover filtering, catalog identity, the action mapper, slicing, route gateway with injected providers, D55, holder index, paper orders, the weekly HTTP contract, prizes, leverage, funding, liquidation and LOL. See [TAP results](evidence/checks/prod-kit.tap).
- **433 / 433 detail routes** on phone, 420 populated holder panels including 412 top-ten shares, 13 hidden for missing evidence and zero empty cards. All 732 catalog entries also exercised by the component checks. Six spot entries carry stories and dated posts. No Perp Token shows issuer-feed summaries. The policy check scanned all seven source entries.
- **40 source links to 39 distinct holder addresses** for phone and desktop, both themes. 160 origin observations. Each of ten grid buttons successfully added the intended asset in each run, **40 / 40**. [Log](evidence/checks/holder-sweep.log)
- **200 / 200** storefront samples. 25 pages × four windows × dark phone and light desktop. Minimum 20 generated signal rows, first and last hydrated, zero horizontal page overflow. [CSV](evidence/checks/row-sweep.csv)
- **32 / 32** small-phone first-screen records across all 16 personas and both themes. Header 102 px out of 664 px. The 16-persona scroll test starts each track at the far end before each switch. The neutral Perp Token category remains visible without an invented personal reason.
- **394 PNG files** across the six viewport/theme combinations. The [gallery](screenshots/index.html) includes independent captures without old click notifications. Verified names, PNG signatures and dimensions. The extra weekly prize contrast readings were 8.10 and 17.30. No claim of a pixel-perfect review of every frame.
- **614 / 614** runtime files matched the independently rebuilt kit. Also exercised the standalone app and imported widgets on dark phone and light desktop. [Log](evidence/checks/kit-browser.log)
- **169,593 bytes** for each Home wrapper and 166,246 for direct store entry at gzip level 6. The inherited budget sums uncompressed-entry HTML and its explicitly linked JS/CSS, each gzipped separately. This metric excludes later chunks, images, fonts, and request overhead. [Byte ledger](evidence/checks/initial-bytes.json)

## Phone timing

**32 of 32** switches were under 50 ms on the last isolated run. Maximum 37.1 ms. All 32 preserved the shelf node and showed 12 picks. The six earlier light/dark samples include **9 of 96** at or over 50 ms under variable host load. A universal sub-50 ms redraw remains unproven. Numbers measure click event capture through the updated DOM and forced layout read on a 390 × 844 emulated touch viewport. The logs also record the next frame callback separately. Neither is physical display latency.

| Run | Switches | Median ms | Max ms | ≥50 ms |
|---|---:|---:|---:|---:|
| switch-light | 16 | 35.70 | 152.6 | 3 |
| switch-dark | 16 | 29.25 | 151.0 | 2 |
| affinity-light | 16 | 29.10 | 84.9 | 1 |
| affinity-dark | 16 | 28.45 | 35.5 | 0 |
| repeat-light | 16 | 31.55 | 40.2 | 0 |
| repeat-dark | 16 | 36.65 | 78.4 | 3 |
| final-light | 16 | 26.90 | 37.1 | 0 |
| final-dark | 16 | 25.90 | 33.0 | 0 |

The 100,000-visitor simulation is synthetic and uses the dated fixture. See [model and assumptions](ai-formula/SIM-100K-REPORT.md). There were 2,524 modeled personalized Ensemble buyers versus 2,527 static and 1,504 with lower placement. This is separate from browser acceptance.

## Reproduce on a working copy

Install development dependencies from source/package.json in source, install Chromium through Playwright or set CHROME_BIN to a compatible local executable. Node 22+ and Python 3 are recommended. The packaged app itself has no installation step.

~~~sh
(cd prod-kit && node --test && node d55.mjs)
node evidence/initial-bytes.cjs
node evidence/kit-browser.cjs
node evidence/holder-sweep.cjs
node evidence/catalog-pages.cjs
node evidence/row-sweep.cjs
for theme in light dark; do
  THEME=$theme node evidence/switch.cjs
  for height in 664 844; do
    THEME=$theme HEIGHT=$height CAPTURE=1 node pass16-acceptance.js
  done
done
node evidence/gallery15.cjs
node evidence/gallery16.cjs
~~~

Check the pristine extraction with `python3 check.py` and `python3 evidence/verify-delivery.py`. The supplied LOCKED-v1 checker’s READY status concerns structure and manifest integrity. It does not certify production APIs, money safety or legal clearance.
