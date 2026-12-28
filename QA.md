# Reproducing Pass 38.22

Start from an extracted copy. Open index.html → Open interactive Demo or launch pages/home/phone.html or pages/home/desktop.html. No network is required to shop. For validation, use Node 24, Playwright 1.62.1 available in the parent folder and CHROME_BIN set to a compatible local Chromium executable. The historical Pass 25 recorded matrix used headless Chromium 158.0.8127.0 on Linux.

## Unmodified performance probe

From the extracted root, run the following on an idle worker. The release run used CPUs 4 and 5. Choose available cores on the worker if its CPU numbering differs. The command without taskset works on systems without affinity controls. Leave the timing thresholds unchanged.

```sh
taskset -c 4,5 node qa/measure.cjs > ../chart-check.json
```

The wrapper starts qa/periods.cjs once per viewport and theme. It requires exactly 80 unique transitions in the original order and the expected chart count. A threshold miss yields exit code 1 even if all charts update. An individual run can be replayed with `node qa/periods.cjs 390x844-dark`. No clock substitutions, warmup clicks, outlier trimming or reranking of samples are used. Each original action is a tap on the phone and a click on desktop. The probe ends at the first animation frame with updated content and measured geometry. Results include host delays.

## Layout and integration checks

Run these on a disposable extraction because the sale and integration probes record screenshots and JSON. Review TEST-REPORT.md for the scope of completed checks.

```sh
for size in 320x740 360x800 390x664 390x844 393x852 1440x900
do
  node qa/sell-layout.cjs "$size" ../layout-results
done
node qa/sell.cjs 390
node qa/sell.cjs 1440
node qa/quote.cjs
node qa/fees.mjs . ../fee-results
node qa/parity.cjs . phone
node qa/parity.cjs . desktop
node qa/series.cjs
node qa/home.cjs .
for size in 390x664 390x844 393x852 1440x900
do
  for theme in light dark
  do
    node qa/browser.cjs "${size%x*}" "${size#*x}" "$theme"
  done
done
```

To compare SVG geometry against the prior implementation, run `node qa/bar-parity.cjs ../world-lol-R4-Pass24-candidate` with that extraction next to this one. The test compares raw numeric coordinates, directions, labels, indicator lines and volume bars. It uses generated test bars only in memory.

## Evidence and integrity

- qa/layout contains the new text-zoom matrix plus the comparison captures. In before.json the first two coordinates are left and top, followed by width, height and bottom.
- qa/chart-switches.json records the last complete historical Pass 25 chart matrix. qa/p25 contains the separate runs, interrupted attempts, the raw checkout evidence and the integration results. The inherited Lane 61 matrix is labeled separately.
- qa/sell-390.json, qa/sell-1440.json and the associated redemption captures were refreshed. Other inherited evidence such as wallet-switches.json is retained for history.
- Run `node qa/verify.mjs` and `sha256sum -c SHA256SUMS.txt` on an untouched extraction. The SHA list covers its listed payloads, including manifest.json, and excludes itself. The manifest hashes its listed payloads and excludes SHA256SUMS.txt. This interactive candidate has its own integrity checks. World Manager's design-only archive is a separate format.

## Pass 38.22 live verification

Pass 38.22 is checked on desktop and phone against https://jason-rd.github.io/world-lol-prototype-preview. The current Playwright suites are maintained outside this repository in next-pass/master-pass38-local/: verify-pass38-22-claude.cjs, verify-pass38-22.cjs, verify-pass38-21.cjs and verify-pass38-20.cjs. Set PREVIEW_BASE to the live preview URL to run them.

check.py is not included in this package and is void for intake. Do not use it to approve this preview. Earlier results retained in TEST-REPORT.md are historical and are not Pass 38.22 results.
