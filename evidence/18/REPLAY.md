# Replaying the candidate

Use an extracted working copy. Run the release checker before modifying generated files. Install source dependencies in source/ with npm, along with Playwright Chromium. Export CHROME_BIN and CHROMIUM_PATH as absolute paths to the installed Chromium executable. Run from the extracted root.

```sh
python3 check.py
python3 evidence/verify-delivery.py
node prod-kit/verify-holder-inputs.mjs
node evidence/initial-bytes.cjs
node pass18-merge.cjs
node evidence/18/pins.cjs
node evidence/18/basket.cjs
node evidence/kit-browser.cjs
for theme in light dark
do
  THEME="$theme" HEIGHT=664 P16_ONLY=1 node pass18-acceptance.js
done
```

For the timing run use an otherwise idle host. The script records all rounds even on a miss. Inspect the status for each round, then the distribution and individual CSV rows.

```sh
bash evidence/18/run-timing.sh
python3 evidence/18/summarize.py
```

The test harness writes evidence under its working copy. Do not validate the original hashes against those new files. For the separate services and hosted integration see prod-kit/README.md. Run standalone packages on their own ports. The supplied Chromium evidence uses real browser events for actions and in-page rendering checks for the full holder and category catalogs.
