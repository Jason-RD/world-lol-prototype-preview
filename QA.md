# Static design baseline

This file preserves the original Lane 48 review for its annotated screen fixtures. For Pass 23 interactive results and extraction checks see TEST-REPORT.md.

# Lane 48 validation

## Checker identity

The original redesign kit supplied `10-handback-template/check.py`. Its digest matches the unmodified copy at the root. Run `python3 check.py` on the extraction. It validates the older handback template. `package-audit.mjs` is a separate local integrity check written for this delivery.

World Manager’s `design-check.mjs` was not present in the Lane 42 archive, the supplied redesign kit, the standalone samples or the accessible project sources. Neither official mode has an observed result. The local commands below do not certify World Manager acceptance. See open.json.

| Command on a clean extraction | What it checks |
|---|---|
| `python3 check.py` | Original handback rules, state pictures, copy references, required keys and SHA-256 manifest |
| `node package-audit.mjs --part` | Local inspection of the six files in samples/, including typed props, content before scripts, field references and PNG dimensions |
| `node package-audit.mjs` | Local sample checks plus the full route inventory, dormant screens, components, fee examples, totals, copy and local links |
| `sha256sum -c --quiet SHA256SUMS.txt` | One digest for every payload, excluding the checksum file and the manifest itself |

## Evidence

- 24 of 24 Chromium interaction checks passed across 390 × 844 and 1440 × 900. These cover the grid, selector, market limits, margin options, chart periods, indicators, pending stop, two checkout examples, portfolio and Home cards. The test also opened the standalone sample and changed to BTC. No external requests or page exceptions were observed. See qa/browser-output.txt.
- 246 primary captures passed the document-width, missing-image, page-error and Tab-focus checks. This covers 37 page designs × two widths × two themes, 12 components × two views × two widths × two themes and the two root BTC sample images. Several aborted Chromium sessions required smaller batches. qa/screens.json lists the successful captures. Four additional shelf crops and two original Lane 47 captures bring the PNG count to 252.
- All six Home card backgrounds appeared at each width and theme. The lowest calculated contrast for a white heading against the lighter gradient endpoint is 7.2 to 1. This check is specific to those heading backgrounds. See qa/card-contrast.json.
- Root TSX passed strict TypeScript checking with tsc --noEmit using React types in the working environment. The separate Lane 47 source and original images are preserved byte for byte. Its HTML was tested in Chromium. It was not recompiled here.
- The 7,055 mapped fields include alternate chart windows, component states and the primary sample. The separate Lane 47 map holds 179 definitions. Both interface labels and prices are display strings. Opening text coverage excludes decorative SVG geometry. OHLCV observations are in data/markets.json. The standalone sample carries its own data.
- The newer fee decision replaces Lane 42’s proposed rate. Both fixtures count only world.lol’s 0.25% fee for doubled credit. The Lane 42 PUMP pack includes a three-cent network cost. The separate Lane 47 ORCA example has no network line. Each pair of button and cart totals matches within that quote.

## Review boundaries

These are offline designs. Representative navigation, tabs and study controls are interactive. Remaining store actions are visual examples. Native hardware, connected order behavior, geographic enforcement, external service availability and third-party mark rights are outside this verification. The geography switch is off. No screens request user location.

The twelve component roles were selected from the five prior examples and the new requirements. Compare their names in components.json with the World Manager registry when available. Do not treat the 63 inherited state decisions as fresh screen captures.
