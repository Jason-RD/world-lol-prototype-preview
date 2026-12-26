# Pass 19 test replay

Start by verifying the unmodified extracted archive. Run browser replays in a disposable copy because the harness writes new records. Use Node 24 and Chromium with the Playwright version in the supplied lockfile. Commands below start in the package root. The browser uses local files unless a test explicitly starts a loopback Demo server.

~~~sh
sha256sum -c --quiet SHA256SUMS.txt
python3 check.py
python3 evidence/verify-delivery.py
(cd source && npm install --no-audit --no-fund)
export CHROME_BIN=/your/installed/chromium
export CHROMIUM_PATH="$CHROME_BIN"
node pass19-blockers.cjs
node evidence/19/surfaces.cjs
node evidence/18/pins.cjs
bash evidence/19/repeat.sh
THEME=light HEIGHT=664 node pass19-acceptance.js
node evidence/initial-bytes.cjs
node evidence/kit-browser.cjs
(cd prod-kit && npm ci && npm test && npm run test:host && node d55.mjs && node verify-holder-inputs.mjs)
(cd prod-kit/perps && npm ci && node node_modules/typescript/bin/tsc && node --test --test-concurrency=1 tests/unit.test.ts tests/integration.test.ts)
(cd prod-kit/perps && node node_modules/@playwright/test/cli.js test --workers=1 && node node_modules/@playwright/test/cli.js test --config=merged.config.ts --workers=1)
~~~

On a constrained machine run the legacy regression units in separate browser groups. Each group exercises phone and desktop. The suite counts each paired A-check once. The first 70 pre-A checks are counted per surface as in the inherited runner.

~~~sh
for group in BASE NAV P12 P13 P14 P15 P16
do
  env "${group}_ONLY=1" THEME=light HEIGHT=664 node pass19-acceptance.js
done
~~~

For a constrained host, use one Playwright worker. The desk logs include one automatic retry allowance. The follow-up run uses `--last-failed` and the original two test IDs in `retry-set.json`. The desk unit tests also run in one process with `--test-isolation=none` on Node 24. No completed test is counted twice. An earlier test expected only the first three payout tiers. The replacement checks activity ordering and absence of prize language in the same screen and in the service response.

The baseline recorder `baseline.cjs` belongs in the previous build at the same relative path if you want to reproduce `before.log`. The current browser suite uses the candidate. It does not need access to real funds, a browser extension or a connected wallet.

## What the raw timing fields mean

Each fresh page starts by loading all wallet choices. Playwright taps the visible switcher and then one named choice. The clock starts on the choice's click event, so time spent opening the picker is excluded. `ms` includes data selection, DOM work and a synchronous layout read. `toFrameMs` runs through the next animation callback. `layoutMs` includes reading the track offset, unresolved placeholders and twelve chart elements in that callback. Neither timestamp claims to measure physical screen scanout. The strict target is less than 50 ms.

The first batch encountered two interrupted sequences under host memory pressure. `pressure/` preserves all recorded observations including misses. `repeat.sh` runs four repetitions per viewport and theme. A crashed sequence without sixteen samples goes into `incomplete/` before a restart. A complete slow sequence always stays. The distribution uses nearest-rank percentiles, including the maximum.

## Regression changes

- A56 checks the Pass 18 integration destination `#/perp-tokens/<symbol>` for the exact recommended token. It still verifies qualification and the cap on the CTA. Direct legacy detail routes are exercised separately.
- A66 opens the real WETH map and requires 30 ranks and 30 matching wallet links. The older ten static dots belonged to the superseded renderer.
- A99–100 check named wrapper scope, omit ambiguous concentration and keep the raw concentration checks on other assets. A102 verifies the renamed button and costs. A104 and A132 require activity and no leaderboard awards. A130 checks a 32 px frame with 128 px sprite or 32 px single-coin artwork.
- The service suite rejects award fields and uncapped replay amounts. Server-side checks for each token exercise the maximum, one cent over and a subsequent purchase. The desk browser suite expects the 24H control, an activity-based board and the capped value in the spend field.
- Legacy browser scheduling is serialized. The catalog loops open batches in fresh pages to release DOM memory. The groups preserve their assertion scopes. A78 reads the separately captured 16-wallet sample for the selected theme. All timing runs are reported separately.
