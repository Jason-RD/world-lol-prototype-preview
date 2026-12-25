# Check 28 · Hardware verification pending

Use this exact candidate served over HTTPS or a trusted LAN server. Record archive hash, model, browser version, OS version, date, theme and a screen recording. Use default browser gesture settings. Do not install a gesture override.

1. Open Home in iPhone Safari. Hold the center of a spot chart for about 700 ms. Quick View must open once without link preview, native context menu, highlighted text, navigation, cart change or a second action on release.
2. Close it and repeat on a second shelf and an aisle. Drag horizontally before 500 ms. The rail should scroll without opening Quick View. A normal tap should navigate and a plus tap should only add.
3. Repeat in Android Chrome. Cover light and dark. A native menu on either device leaves the check open.

| Device | Browser | Result | Evidence |
|---|---|---|---|
| Physical iPhone | Safari | Pending | None supplied |
| Physical Android | Chrome | Pending | None supplied |

The Chromium runs in `checks/interaction-pass10.json` exercise emulated input, including a swipe, hold, and selection check. An empty context-menu event array means the emulator did not generate a native event. It cannot certify either mobile operating system.
