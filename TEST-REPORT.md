# Pass 38.22 · verification record

Pass 38.22 is the Dec 27, 2026 (MT) Demo preview, hosted at https://jason-rd.github.io/world-lol-prototype-preview/. Its live desktop and phone verification uses verify-pass38-22-claude.cjs, verify-pass38-22.cjs, verify-pass38-21.cjs and verify-pass38-20.cjs, maintained outside this repository. No real trade takes place in this Demo.

## Historical verification from earlier passes

The measurements and counts below were recorded for earlier passes, primarily Pass 25. They are retained for reference and are not Pass 38.22 test results.

## Sell header

[Before at 390 × 844](qa/layout/before-ivol.png) · [After in light mode](qa/layout/ivol-390x844-light.png) · [After in dark mode](qa/layout/ivol-390x844-dark.png)

In the original iVOL example the line entered the holding sentence's vertical band by 60.90 px. The new layout gives the sentence the entire phone width and puts the chart in a separate row. The line starts 12.12 px below the text in the same case.

**192 of 192** geometry checks passed. Six sizes (320 × 740, 360 × 800, 390 × 664, 390 × 844, 393 × 852 and 1440 × 900), light and dark, 100% and 135% root type, with iVOL, VOL, BULL, iBULL, BEAR, iBEAR, SOL and ETH. The smallest measured text-to-line gap was 12.12 px. The test checks the paragraph, SVG, actual line, chart height, container fit and page width. See qa/layout.

## Chart switching

| Test | Under 50 ms | Median ms | p95 ms | Worst ms |
|---|---:|---:|---:|---:|
| Supplied Pass 24 | 55/80 | 23.2 | 114.3 | 210.2 |
| Lane 61 merge before SVG batching | 72/80 | 17.3 | 71.3 | 191.6 |
| Pass 25 · chart-A | 71/80 | 15.9 | 67.2 | 2788.8 |
| Pass 25 · chart-B | 76/80 | 14 | 43 | 102.1 |
| Pass 25 · chart-C | 77/80 | 14.15 | 28.1 | 255.8 |
| Pass 25 · chart-D | 77/80 | 14.05 | 39.3 | 143.4 |
| Pass 25 · chart-E | 78/80 | 14 | 38.4 | 294.2 |
| Pass 25 · chart-F | 68/80 | 15.2 | 92.8 | 143.7 |
| Pass 25 · chart-G | 77/80 | 14.05 | 39.3 | 156.8 |
| Pass 25 · chart-H | 79/80 | 13.45 | 35.2 | 55.6 |
| Pass 25 · chart-I | 78/80 | 14.15 | 34.1 | 111.7 |
| Pass 25 · chart-J | 78/80 | 13.3 | 37.4 | 96.9 |
| Pass 25 · chart-K | 80/80 | 14.2 | 36.9 | 43 |
| chart-K · Home | 32/32 | 28 | 40.7 | 43 |
| chart-K · Desk | 48/48 | 11.15 | 16.5 | 17.2 |

In chart-A the desk started batching candle and volume shapes by paint. Chart-B also contained layout and paint within the Home cards. From chart-C onward, a prepared card replaces a changed opening asset directly, preserving focused elements. From H the browser can skip painting offscreen Popular cards. K avoids reading horizontal position for same-size rails and skips unchanged accessibility labels, chart classes, paths and pressed states. The periods test is byte-identical to Pass 24. Its SHA-256 is 43cdac25c8737ce732e27077e7f8dc5e4106f6c6378e47e9e9a91398952956b5. Current and earlier iterations are kept separate. Browser restarts account for partial runs. A profile counts only when every tap and click completed. The measurements cover emulated sizes, not physical devices.

All 80 switches fell below 50 ms on the last run. Earlier runs exceeded the threshold, so this is a measured result under these conditions, not a guarantee.

The last complete matrix is in qa/chart-switches.json. In K, Home updated five opening charts per tap with 32 of 32 under 50 ms. The desk recorded 48 of 48 under 50 ms. No browser restart was needed in that run. The browser used Playwright 1.62.1 with headless Chromium 158, offline, a fresh browser per profile. The Lane 61 merge and A–F used Linux CPU 8, G used CPU 4, H–I and K used CPUs 4–5, and J used CPUs 0–7. Affinity was varied because load on the shared host fluctuated. K is the packaged build. Each matrix uses the unchanged Pass 24 qa/periods.cjs. It measures wall time from click capture through the first animation frame where the selected control, updated chart markup, chart count and nonzero geometry agree. A switch is fast only below 50.0 ms. This does not measure physical display presentation. Median averages the middle pair. p95 uses nearest rank.

Each profile covers four Home period changes and six advanced chart changes. The sizes are 390 × 664, 390 × 844, 393 × 852 and 1440 × 900, in light and dark. The two earlier interrupted runs and any incomplete profiles are recorded separately in qa/p25. Host contention and browser exits affected testing. No completed timing above the threshold is filtered out. The lane's own historical timing file is labeled inherited. Test on an actual iPhone and Android handset before claiming hardware performance.

**80 of 80** renderer comparisons matched Pass 24 with identical inputs. The grouped SVG paths retained the coordinates and directions of 4,840 wicks, 4,840 candle bodies and 968 volume bars. Non-batched markup, including indicator curves and axis labels, matched exactly. Inputs include rising, falling, flat and mixed bars, mobile and desktop widths, individual indicators and the combined indicator set.

## Regression checks

- **238/238** Home card comparisons matched a fresh render across seven changes each on phone and desktop. The 12 advanced desk transitions retained the same ticket. The Popular rail kept its horizontal offset through another period switch on both devices. At both ends of each rail the chart was onscreen, the logo decoded and the control was reachable by hit testing. These checks ran on the optimized card replacement path. The purchase, regional control and header tests were run during integration.

- **66/66** checkout checks at 393 and 1440, plus **18/18** sell checks at 390 and 1440. The Demo receipt credited the sell once, including after reload.
- **12/12** directional quotes across six Perp Tokens. Each $100 buy has a $0.25 shop fee and +50 LOL. A $100 redemption has a $0.25 shop fee and +25 LOL. Ensemble charges $0.10 on deposit or $0.30 on withdrawal separately. Neither earns LOL. All 149 market leverage ceilings matched the fixture.
- **732/732** one-hour card decisions respected chart data availability. Fourteen use a designed no-history state. No two-point substitute appeared.
- **280/280** integration assertions across 8 completed profiles, including shelf order, pack pricing, desk interaction, shared balances and disabled regional restrictions.
- Guest Home recorded a maximum of **133,871 compressed response-body bytes** across 8 completed local HTTP profiles. Minimum measured text contrast across the six Perp Token cards was 5.22 to 1 before and after activation.

## Scope

The historical results above are local design and functional tests. No live accounts, market execution, regional screening, public launch or production approval. The result applies to this interactive candidate, separate from World Manager's static design format. Prior screenshots and wallet metrics outside the new evidence are historical. No claim is made about a new wallet-switch speed record.
