# Claude audit closure · R4 Pass 16

The source baseline was the Pass 15 candidate with all 2,994 supplied digest entries verified. This is an offline revision. The tables follow the numbered findings in [Claude’s report](inputs/claude-pass13-audit.md). Acceptance IDs refer to the paired browser harness. See the saved logs for actual runs.

| Finding | Change and implementation | Proof |
|---|---|---|
| 1 · iVOL and PUMP | The indexer strips Perp Token commentary. The renderer omits the feed and directional editorial lines on all six pages. The D55 summary gate rejects percentages, prices and promotional copy. Dated chart observations stay separate. | A125–126, policy tests, d55.log |
| 2 · Thin holdings | Use the shared Home eligibility function and require $1M of pool depth, eligible status, known destination room and at least 10 times the combined line amount in both room and depth. Select the first three eligible distinct coins by wallet order. Recheck on tap. CAP and SENT remain individually discoverable. | A102–103, A129, prod-kit/holder.js |
| 3 · Overlapping logos | Request 32 px in the grid. Test image decode and the real center hit target. A separate sweep adds all ten individually with a pointer or touch. | A101, A130, holder-sweep.log |
| 4 · Stale horizontal position | Scroll to the end first, change the persona, measure scrollLeft and the first card’s offset, then check the three tickers and Why link. Guard reloads before the deferred shop module registers. | A39, A119–120 |
| 5 · VOL sizing | “Hedge your BTC for a day or two” only with an eligible reason. The cap is 10% of the observed size rounded down to $10. No size means no amount. The generic category stays available without a pitch. | A121, position.js and unit cases |
| 6 · Empty panels | Merge known detail evidence with the catalog by asset ID. Use 30% and 50% as descriptive share bands. Keep holder count, share, flows, and clusters independent. Hide unavailable panels. | A99–100, A127, catalog-pages.csv |
| 7 · Wrong origin | A holder link carries the originating symbol. Lead with that holding and keep other observed positions. | A128 and holder-sweep.cjs |
| 8 · Repeated unknowns | Show observation scope once on wallet pages. Omit absent sections. A wallet with one recorded token is a partial observation. | 40 source links to 39 distinct addresses per sweep |
| 9 · Copy buried | Make the pack visible under the header when three qualify. Show three holdings on phone, then expand. | A129, 103-room.png |
| 10 · Scroll trap | Phone tables grow with content. Remove the native button frame. | A123 and phone table regression cases |
| 11 · Shelf promise | Fill theme matches first, then report actual selected coins. Preserve the market opening and first four shelf positions. | A95–97, A119–122 |
| 12 · Weak spikes | Require both 1.5× pace and $10,000 of observed hourly volume. Hide undersized discovery rows including the sparse HyperEVM row. | A122, formula tests, row-sweep.csv |
| 13 · Conflicting prices | Keep dollar quotes out of stories and the editorial summary. Retain source time and links. | A126, source/tools/index16.mjs |
| 14 · Stablecoin copy | “Stablecoin Starter 3-Pack” and “one order” next to pack choices. | A120–121 |
| 15 · Buy offscreen | Compact NAV chart and amounts retain Buy on the shortest phone across all six. | A125 |
| 16 · Excess depth | Five initial holder rows, expandable list and four-line posts. | A126, A128 |
| 17 · Labels | “Top-Holder Pulse”, “What X said, Dec 25” and “Key dates”. No assumption that a large address belongs to an insider. | A126–128 |

### Additional polish

- Duplicate copy shows “Already in your cart” with unchanged lines. Search maps “hedge” to VOL first. iBEAR uses “about twice”. Phone amount text identifies what each tap adds. Guest amounts are $10, $25 and $50.
- Remove version tags from the persona data, builder copy from captions and the blanket one-hour claim. Show the supported timeframe on each card. Keep hourly data gates independent of display fallback.
- Measure color contrast on wallet header, selected range, post avatar and enabled checkout action. The prize values have ink backgrounds in both themes. See A123–126, A129–134, copy-sweep.log and gallery16.log.
- A102 retains its earlier harness caption for compatibility. Its current predicate verifies the filtered LIT, ENA and SHIB pack for $100. A98 checks the paired model against the earlier buried positions and publishes the static difference separately.
- [GodCandle decisions](engineering/GODCANDLE-MERGE.md) cover the delayed-fill Quick BTC book, separate weekly allocation and session volume, margin, holding charge, limits, prize caps and LOL preview. A104–112 cover the configurable terminal. A132–133 exercise the new paths.
