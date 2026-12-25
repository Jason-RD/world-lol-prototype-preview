# The source, and how to change it

Plain JavaScript modules and plain CSS. No framework, no runtime package. The store in `../store/` is built from this folder.

## Build

```
npm install
npm run build
```

The build writes the scripts, the three style sheets and the first page into `../store/`. The data, logos, chain marks and fonts are there already and stay as they are. It prints the size of the first load, zipped. The limit is 170 KB.

## Where things are

| Folder | What it holds |
|---|---|
| `src/core/` | What every page needs at the first load: state, drawing, tiles, rows, search, cart, money |
| `src/lazy/` | One file for each later page, loaded when it is needed: coin, cart, checkout, orders, your coins, LOL, perps, trade screen, Perp Tokens |
| `src/shared/` | Small parts that several later pages use |
| `css/` | One file for each part. Colors, type and spacing only in `tokens.css` |
| `gen/` | The coins and the first price lines, for the first page. The other data lies in `../store/data/` |
| `tools/build.mjs` | The build |
| `tools/scenes.mjs` | The list of all 216 screens and the steps that lead to each of them |
| `tests/` | The checks behind the numbers in the papers |

Three rules of the code. Every text stands once, as `key|Text`, so that it can be translated. A page is made of parts (`data-is`), and only parts that changed are put on the page again. Small parts are compared by what they show (`part()`), the large ones, such as rows, lists and charts, by a signature. An open window is drawn at every change. A color is always a token.

## Measure it again

Serve the store, then run a check from `tests/`:

```
python3 -m http.server 8160 --bind 127.0.0.1 --directory ../store
npx playwright install chromium
cd tests
```

| Command | What it checks |
|---|---|
| `node press.mjs 0/8 1440 light` to `7/8`, and the same with `390` | Presses every control of every screen with a real mouse, writes down what it did, and compares the screen after each press with a page drawn from scratch |
| `node monkey.mjs 0/1 390 60` | A random hand: twelve steps in a row from any screen, for 60 seconds. After each step: is anything old left on the screen, a script error, a broken number, a page wider than the window |
| `node accept.mjs` | Jason's list for Round 4, line by line. One group: `node accept.mjs checkout 390` |
| `node defect.mjs 0/4 dark 390` to `3/4` | 732 coins on five surfaces: blank or faint charts, broken or stretched logos, words cut off |
| `node states.mjs 0/4 390,1440 light` to `3/4` | All 216 screens: too wide, cut, words on words |
| `node search.mjs` | Tickers, names, addresses, lists, nothing twice |
| `node perptest.mjs`, `node linestest.mjs 1440 light` | The practice account and its sums, own lines and the full screen |
| `node axe.mjs http://127.0.0.1:8160/index.html 0/1 390 light` | Access rules |
| `node contrast2.mjs 0/1 390 light` | Contrast of every text as it is drawn (needs Python with Pillow) |
| `node edge.mjs 0/1 360,390 light` | Words that touch or leave the edge of their own button or box |
| `node sweep.mjs 0/4 390 light` to `3/4` | Presses every option of every switch, tab and chip on every screen and measures the page after each press: words on words, words that leave their box, a page wider than its window |
| `node trades.mjs 390,1440 light`, `node tags.mjs` | Ten trades in coins with short and long prices, opened, halved and closed, and 288 trades from 2x to 40x: every page that shows them is measured the same way |
| `node everycoin.mjs 0/4 390 light coin,quick,find,perp,shelf` to `3/4` | The page, the quick view and the search row of all 732 coins, all 183 trade screens and all category pages with every coin loaded, measured the same way |
| `node links.mjs results/press2`, `node perplogos.mjs`, `node searchwidths.mjs`, `node headfit.mjs` | Links, logos of the perp markets, the search field on phones, the phone's header with every amount of LOL |
| `node folder.mjs ../.. desktop`, and the same with `phone` and `frame` | The 13 pages opened by a double click, without a server: the review bar, one order up to its receipt, the trade screen |

Results are written to `tests/results/`.

## Pass 2 integration

Use this folder in Claude’s unpacked Round 4 candidate. Node 24 and the versions in package.json build the static pages. Keep the sibling store data, logo sheets, fonts, assets, tokens and page files. The build now refreshes those wrapper bodies and makes scene review opt-in on Home. The regular offline launch keeps shopping history and display preferences. Add ?review=1 to a Home file to use the original scene selector.

The 732 rows in gen/pulse.json and gen/extended.json follow gen/coins.json in exactly the same order. Rejoin by asset ID before ever updating one of these lists. Do not resort the baseline alone. The source already includes the Wave 3 extracts. No API keys or additional feeds are needed.

For local browser development use the following commands from source after installing the development dependencies and Playwright Chromium.

```sh
mkdir -p ../evidence/checks
cd tests
node pass2.mjs all 1440 light
node pass2.mjs all 390 dark
node discovery.mjs 390
node market-mouse.mjs light
node review-mode.mjs
```

Repeat both widths and both device themes for captures. The review-mode harness sets ?review=1 in both Home wrappers, including the wide-screen phone frame, so each scene starts with the expected wallet. In normal shopping mode an existing demo connection survives a reload. Under a local server the supplied scripts run as described above. Run state sweeps sequentially in six parts per theme and copy each result immediately. The original script names files by part only. Use a separate output directory per press run. Resource exhaustion in concurrent headless processes can invalidate a whole run.

The new sell check is a demo transaction step. Never infer an actual sell result from the timer. The original acceptance harness assumes some tokens begin with green checks, and that pressing Check and sign immediately opens the signature review. Run the complementary pass2.mjs tests against the current checkout policy.

## Round 4 Pass 3 checks

Use the versions in package.json and install Playwright Chromium. Run these from source/tests with the sibling web server above for the first group. The acceptance harness uses two workers by default. Set WORKERS=1 on a constrained machine. The acceptance and defect harnesses write structured evidence in tests/results. Check the row flags, exceptions and broken-resource lists even if a command exits successfully. Avoid running different suites concurrently on a small machine.

```sh
node accept.mjs
node search.mjs
node searchwidths.mjs
node headfit.mjs
for w in 1440 390
do
  for theme in light dark
  do
    for shard in 0 1 2 3
    do
      node defect.mjs "$shard/4" "$theme" "$w"
    done
  done
done
```

These checks use the offline entry files. They write to the package evidence and screenshots folders. Use a scratch copy to preserve the delivered evidence.

```sh
node nextpass.mjs
for w in 1440 390
do
  node discovery.mjs "$w"
  node pass2.mjs all "$w" light
  node pass2.mjs all "$w" dark
done
node review-mode.mjs
```

The pass2 filename is kept for continuity. The test now drives the wallet picker, allocation selector, post-check signature review and a fully settled receipt. For manual scene inspection, ?review=1 is opt-in.

If a browser renderer is interrupted, the harness also supports four disjoint subsets per quarter. For example, `node replay-components.mjs 1440 dark 0` tests the same 183 IDs as `node defect.mjs 0/4 dark 1440`, using indices 0, 4, 8 and 12 modulo 16. It writes its aggregate and the four raw sets under evidence/checks/defect. It checks the total before writing the aggregate.

For constrained browser replays, set LOWMEM=1. This enables Chromium’s low-end-device option, limits the JavaScript heap, turns off GPU acceleration and asks the folder harness to collect garbage between entries. `node replay-components.mjs 1440 dark 0 --resume` reuses completed subgroups in the output directory. Use only within the same build. The script accumulates all findings, including failures, across those four subgroups.

## Round 4 Pass 9

Use Node 24. Install development dependencies in source with npm install and npx playwright install chromium. Run npm run build in source. Keep the sibling data and assets directories. The offline phone and desktop wrappers open the built store. The phone wrapper is responsive, so set the actual viewport to 390 × 844.

Run bash evidence/accept-both.sh from the package root. To run one scheme, start python3 -m http.server 8765 --bind 127.0.0.1 there and use these commands in a second shell.

```sh
export NODE_PATH="$PWD/source/node_modules"
node pass9-acceptance.js
NODE_OPTIONS="--require=$PWD/evidence/dark-context.cjs" node pass9-acceptance.js
```

Use a disposable extraction for new runs. Browser reports and captures change the manifest. Additional offline scripts in evidence require Python Playwright and Chromium. CHROMIUM may name a local executable. The scripts pass9-shopper.mjs, pass2.mjs, discovery.mjs, nextpass.mjs and phone-rail.mjs run from source/tests. Earlier pass scripts are historical and target earlier names.

### What changed

The pure ranker is src/core/opening-shelf.js. The public selector in breakouts.js also handles practice declines, view-only stocks and recognized USD listings. pulse.js owns the compact toolbar and time selection. tile.js owns chart, metrics, link and add control. main.js handles hold and keyboard previews. Chart short windows are local to the lazy market module. gen/moves.json is included. See ../DESIGN-RATIONALE.md for the data contract. The numbered source patch is relative to the Pass 8 candidate archive. It covers source files. The candidate root contains the independent acceptance file and evidence.
