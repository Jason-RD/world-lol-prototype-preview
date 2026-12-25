# Pass 12 · Open items

**Candidate only.** This is a self-contained simulation. The preview, production storefront and connected wallets were untouched. The two Pass 11 audit failures are covered by A40 and A41. The remaining work has a different scope.

## P0 before any real-money launch

- **Routing and signing.** Replace the simulated transactions with executable quotes, actual wallet capabilities, network state, allowances and serialized payloads. Rebuild the map on any quote change and require renewed review. The number shown today counts the prompts that the Demo will actually present. It cannot predict what an external wallet will request. Jupiter on Solana, 1inch on EVM, Relay for Solana crossings and LI.FI between EVM chains describe the demo route. Provider availability, time estimates and gas are fixture assumptions. The Ethereum swap unit of $0.07 in source/gen/market-facts.json is an example.
- **Custody and reconciliation.** Verify split funding, allowance reset, bridge failures, expiry, return of unused gas, slow-order cancellation, minimum delivery, fractional-cent settlement and LOL attribution against actual transaction and wallet records. A wallet reserve remains the shopper's asset. It is included in the transfer when provisioned and earns no LOL. Verify Ensemble deposit/redemption limits and contract addresses independently. Keep Fox behind market-integrity review.
- **Safety and counsel.** Confirm exact-chain liquidity, sellability, jurisdiction checks, suitability of bundles and leveraged products, fee disclosures and trademark status. Practice checks supply no on-chain assurance. Keep stocks and restricted products view-only. No Ensemble revenue share or LOL on its deposit is assumed. Get approval before enabling paid trading or publishing safety claims.

## P1 before device sign-off

- **28-M is pending.** Chromium exercised the short and tall phone layouts and emulated long press. Native link previews, keyboard and swipe behavior still need physical Safari on iPhone and Chrome on Android. Use [the hardware checklist](evidence/device-check-28.md) with this exact archive. Browser emulation is reported as 28-E.
- **Data freshness.** Spot observations remain on the Dec 23 snapshot. The supplied NAV file was captured Dec 25, 2026 at 07:56:54 MT. The six instruments have 738 missing hourly buckets in total. The charts break at gaps. Current per-share metrics and hourly closes have different timestamps. A live version needs refreshed feeds, stale-data handling and contract matching.
- **Route scope.** Automatic funding considers supported spendable balances after reserves, preserves receiving instructions and looks for economical local, single and mixed routes. The fallback can split a single purchase across two sources. It does not optimize all possible multi-hop routes across arbitrary wallets. A lower-cost route may have more prompts. Change lets the shopper choose a different balance and inspect the resulting cost and steps.

## P2 before experimentation

- **Configuration.** The supplied v1.0 formula predates the locked Pass 11 shelf order and omits some aisle-specific choices. The companion [policy](ai-formula/pass12-policy.json) records the missing program inputs. Keep Perp Tokens third and packs fourth on a cold Home. Preserve user customization. The compiler applies bounded settings and leaves fee, identity, region and safety decisions outside ranking. Dynamic ranking runs locally. There is no live optimizer, experiment enrollment or telemetry.
- **Size boundary.** The budget uses the independent audit's sum of HTML and directly linked scripts and styles. Deferred modules, the hourly NAV archive, fonts and images are extra traffic. Verify total transfer and interaction latency again under the deployment server's compression, cache and network settings. The byte test does not certify those timings.

## Formula v1.1 rules for any subsequent experiment

1. Decide on completed swaps per visitor. Contribution per visitor must hold or improve over the same observation period. A 30-day contribution metric cannot decide a two-week test.
2. Assign zero uncontracted revenue weight to Perp Tokens. Track adoption separately. Never assume a 0.25% commission.
3. Count each pack and upsell attachment once. Subtract LOL reward cost and applicable costs before labeling contribution net.
4. Reject a result that raises meme share of orders by more than five percentage points.
5. Start with A/A. Keep 5% on a frozen Pass 11 holdout. Remove AI and test traffic.
6. Wait for 200 views before applying any add-rate multiplier. Bound it to 0.8–1.25×.
7. Set the sample size in advance. Assign by visitor. Halt on sample-ratio mismatch. Kill on a guardrail only when the entire 95% interval is worse.
8. Retry only a demonstrable transient test infrastructure failure. Halt on financial, safety or eligibility failures.
9. Keep the $100 Home pack, six-second confirmation and $25 starting quick-add. Only the global shopper control changes that add amount.
10. Each fact must have a source, date and expiry. Fees, LOL, availability, sell gates, region checks, disclosures and layout limits remain outside optimizer control.
