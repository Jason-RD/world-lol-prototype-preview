# Claude Opus 5.6 Max — Pass 13 audit

Saved Fri Dec 25, 2026, 12:39 PM MT from the single Claude chat https://claude.ai/chat/68c63415-f1f8-3ab9-bac8-03b79d7a2237.
Full finished reply, copied with Claude's Copy button. Evidence sheet: `pass13-simulation/pass13-audit-evidence.png`.
Verdict: Not A+++ yet.

---

I'll unpack the candidate, run it in a real browser at your three sizes in light and dark, and shop it as a customer. I won't build anything or change the candidate.

The personalized row is a real find: on 12 of 15 wallets it lands part-way along, hiding the very coin the text names. I'll pin down the cause, then keep shopping.

The cause is confirmed: the browser's snap-to-card keeps holding the old card when the row is reordered. With snapping off, the row starts correctly. Next, the token pages.

The new panel says "not checked" on the WIF page, while an older section further down the same page already shows the top-10 share. I'll measure how widespread that is.

412 of the 433 coins on sale already carry top-10 data in the store, yet the new panel reads "not checked" on nearly all of them. Now the wallet pages.

The only working copy pack sends shoppers into two very thin pools, and the page only says so after they reach the cart. I'll check the store's own pack rule and the depth of all twelve holdings.

The "Other tokens they hold" grid looks badly broken: logos blow up over the names and + buttons. I'll check it closely on every size.

On desktop, 6 of the 10 + buttons in that grid can't be tapped at all, because a logo covers them. I'll trace the exact cause, then check checkout and dark mode.

Exact cause found: the grid asks for a 34px logo, but the store only defines 24, 32, 40, 48, 56, 72 and 96. I'll check whether the same slip appears elsewhere, then open the phone-specific states.

The wallet grid is the only page with that fault, and no route throws errors or scrolls sideways. Now the known 210 ms redraw: I'll profile it so the fix can be specific.

Good that I tested it: neither suspect changes the total, so I won't recommend them. I'll look at where the time really goes.

The hedge suggestion raises a bigger issue: one-tap buttons for $6,235 and $25,000 into a token whose vault holds $76.4K. I'll check how that limit is set, and follow it into the cart.

More leads here: an empty "HyperEVM coins" shelf, "volume spikes" that aren't spiking, and rough + buttons in the table view. I'll check each one.

The core promise holds: across all 16 wallets, no held coin (or wrapped version of one) appears as a pick. Now packs, signatures and the "why" text.

On the small phone, five of the wallets leave the first screen identical to a guest's, so a shopper can't tell anything changed. Now a full shopping trip on that phone, from first tap to receipt.

One thing at the most nervous moment: after tapping "Check & Buy", the button goes beige with white text, so its label vanishes. I'll time that and finish the order.

Dark mode is mostly good, but the wallet header, the 7D/30D switch and the X avatars turn a washed-out lilac with white text. I'll measure contrast across all the new screens.

Back works perfectly: same scroll position, panel still open. Now search, pasted wallet addresses, the region lock, and how a shopper would even find a wallet page.

Their audit passed several things a shopper would trip on. I'll check how far the shifted-row bug reaches: after scrolling Home first, and through the real Connect button on desktop.

The same bug shows through the real Connect button on desktop: the text says "Start with HYPE" while the first card is PUMP. Now the wallets on desktop, light and dark.

Desktop holds up well apart from that shifted row. Now the comparison: what Jupiter, DexScreener and Bubblemaps show a shopper today.

The comparison is now grounded in their current docs. Next, a wording scan of every page against your standing rules, plus internal or builder language shoppers can see.

Several content problems sit inside the new panels. I'll confirm on screen what a shopper sees on the iVOL, BTC and SOL pages.

A second tap on the copy button says "CAP can't be bought right now", which isn't true: it's already in the cart. I'll check whether normal Home packs do the same.

The store's own rules keep both of those coins off its shelves for being too thin, yet the copy button sells them in one tap. I'll work out what the button would offer under the Home pack rule.

Before recommending a fix for the 1h/24H mismatch, I'll check whether those Popular coins even have 1-hour chart data.

I'll verify the empty-panel count across every coin on sale rather than extrapolate from the sample.

Every number is now verified. I'll put the worst six on one evidence sheet so Astra can see exactly what I saw.

The sheet works, but the numbers are out of order and the caption font didn't load. Fixing both.

The candidate is untouched: all 1,904 checksums still match. One last lookup so the wallet-page comparison is fair to DexScreener.

**Not A+++ yet.** The store underneath is an A, but Pass 13's three additions are about a B:
- The wallet page is visibly broken.
- The new token panels are empty on 427 of the 433 coins on sale.
- Personalization often can't be seen, or its text doesn't match its cards.

What works: Home to checkout takes three taps, and Back returns you to the exact row. No wallet got a coin it already holds as a pick, and storefront cards stay clean.

I tested the zip (same checksum as your audit), not the live preview. Phones were emulated, with bugs 3 and 4 repeated in Safari's engine. I didn't rerun the 143 checks.

## Bugs, ranked
`pass13-audit-evidence.png` shows bugs 1 to 6.

**Fix first**

1. **iVOL makes a gain claim.** *Perp Tokens > iVOL > X feed.* The summary says "Big upside on BTC rebounds: +64.5% in 7 days." All four posts come from the issuer's two accounts (354 and 1,609 followers). **Fix:** remove the feed and the bull and bear lines from Perp Token pages. Ban percentage gains in every AI summary; PUMP's has one too.
2. **"Copy their top 3" sells coins your own shelves refuse.** *Wallet page 0xb829e6…2e7589.* $75 of the $100 goes to CAP and SENT, which your shelf rule blocks for thin pools ($41.2K and $16.1K). The warning first appears in the cart. **Fix:** apply the Home pack rule and skip to the next coin when one fails. This pack becomes LIT, ENA and SHIB.
3. **Logos cover the + buttons.** *Wallet page > Other tokens they hold.* On desktop, six of the ten can't be tapped. The code asks for a 34px logo, a size the store doesn't have. **Fix:** change 34 to 32 in `intel.js`. In my test, all ten then worked.
4. **The personal row starts on the wrong card.** *Home, right after a wallet connects.* This hits 12 of 15 wallets. The line says "Start with HYPE", but the first card is PUMP. **Fix:** return the row to its start after each wallet change. This also worked in my test.
5. **The hedge is too big for the vault.** *Home as the long-term whale.* The button offers $25,000 of VOL, whose vault holds $76.4K. That shopper would own about a quarter of it. **Fix:** cap suggestions at 10% of the vault. The BTC holder keeps $6,235, and the whale drops to $7,640.
6. **Almost every coin shows three empty boxes.** *427 coin pages.* For 418 coins with a blank holder panel, the store already knows the holder count or top-10 share. **Fix:** use that data and hide empty panels.

**Fix next**

7. **Tap Binance on ONDO and you land on ENA.** *ONDO > holder list > row 4.* The page never mentions ONDO. **Fix:** lead with the coin you came from and list every known holding.
8. **Wallet pages mostly say "not checked".** *The 39 pages opened from holder lists.* A typical page says it ten times, and only one shows more than one coin. **Fix:** say once what was read, and hide empty sections.
9. **The copy button is buried.** *Wallet page, phone.* It sits over two screens down. **Fix:** put it under the wallet's name and fold holdings 4 to 12.
10. **The table traps your finger.** *Home on phone, for the four table-view wallets.* At 390×664, the first four swipes don't move the page. **Fix:** remove the table's height limit on phones.
11. **Text and cards disagree.** *Home > Popular.* "Perp Tokens you don't hold yet" shows none, "Solana movers" has 3 of 12 on Solana, and "AI coins" has one tagged AI. **Fix:** fill the row from its theme first, then write the line from the cards shown.
12. **"1-hour volume spikes" aren't spikes.** *Home as the meme sniper.* Six of eight coins trade slower than usual, and one had $7 of volume. **Fix:** require 1.5× pace and $10K in the hour. Hide shelves with under three cards, which also removes the empty "HyperEVM coins" shelf.
13. **Two prices on one page.** *BTC, SOL and WIF pages.* BTC's chart says $46,764 and its story says about $49.4K. **Fix:** keep prices out of stories and summaries.
14. **"Put Idle USDC to Work 3-Pack" reads like a yield pitch.** *Home, for the default Connect wallet.* **Fix:** "Stablecoin Starter 3-Pack".
15. **Buy is hidden on Perp Tokens.** *iVOL, small phone.* It's nearly two screens down. **Fix:** reuse the coin page's short chart and Buy Box.
16. **Open panels bury the key facts.** *ONDO, desktop.* "How big it is" starts six screens down. **Fix:** show five holders and trim posts to four lines.
17. **Labels overpromise.** *Token pages.* Nobody listed is shown to be an insider, and "Live" is a Dec 25 snapshot. ONDO's founder's death sits under "Drama". **Fix:** "Top-Holder Pulse", "What X said, Dec 25" and "Key dates".

**Polish**
- **Dark mode:** the wallet header and 7D/30D switch turn pale lilac with faint white text. Use Home's dark style.
- **Copy button, second tap:** it says "CAP can't be bought right now." Say "Already in your cart."
- **Phone table:** the + buttons show the browser's grey border. Remove it.
- **Pack shelf:** "one tap" sits above packs needing up to five signatures. Say "one order".
- **Search:** "hedge" offers EDGE, a coin with a $9K pool. Point it to VOL.
- **iBEAR:** it's 2×, not "several times". Say "about twice".
- **Phone "+$25" control:** it has no label. Use desktop's "Each tap adds $25".
- **Builder words:** "Pass 12" and "Draft from captured posts" are visible to shoppers. Remove them.

**Your four known items are all confirmed:**
- **Five amounts:** the guest plan already holds $10, $25 and $50, but the picker ignores it. Use it there and in the Buy Box.
- **1h vs 24H:** don't switch the cards, because only one or two of the 12 have an hourly chart. Cut "The 1-hour view is on" instead.
- **Hedge headline:** "Hedge half your BTC today" would be false for the whale. Use Jason's "Hedge your BTC for a day or two" there.
- **Slow redraw:** choosing picks takes under 1 ms; redrawing the whole page is the wait. Close the picker first, then redraw from the top down.

## Against Jupiter, DexScreener and Bubblemaps
I used their current docs and public pages plus one review, not hands-on testing.

**Token pages: ahead of DexScreener, mixed against Bubblemaps, behind Jupiter on Solana coins.**
- **DexScreener:** yours is easier to read and buy from. One September reviewer researches there but buys in another app.
- **Bubblemaps:** you win on story, and it wins on holders. It grades how spread out a coin is from its 250 biggest wallets, leaving out exchanges and contracts. Buyers there see a thin-pool warning before they confirm, which your copy button lacks.
- **Jupiter:** shoppers already get wallet clusters, named traders, X posts and some AI write-ups. Your edge is one order across six chains, with costs and signatures up front.

**Wallet pages: not yet.** On Jupiter, nobody has to connect to browse a stranger's Solana holdings, and they can follow that wallet for alerts. You have one real wallet with more than one coin. Packs alone won't set you apart either: since November, one Jupiter deposit can fill a basket of coins.

**What would make you clearly better:**
- One plain sentence on top, such as "Ondo's own contract holds 51.8%. Of four big wallets checked, two added this week."
- "Shop this wallet" at $25, $50 or $100, with total cost and signatures shown before the tap.
- Names before addresses.
- Real holder data for the top 100 coins before any new panel.

## Does the personalization feel right?
**The logic does; the experience is confusing.** Amounts and shelf order make sense. But at 390×664, five wallets leave the first screen identical to a guest's: returning, shopping, LOL holder, BNB and AI. All 15 connected wallets also get a leveraged suggestion, and for five the only reason is that it moves a lot.

I'd add one line above Market: "Picked for your wallet: HYPE, LINK, PUMP. Why?" Show a Perp Token idea only when the wallet gives a reason, such as holding BTC or ETH.

## Fix list for Astra
1. Remove the X feed and bull and bear lines from Perp Token pages.
2. Put the copy pack through the Home pack rule.
3. Change the wallet-page logo size from 34 to 32.
4. Reset the Popular row after every wallet change.
5. Cap hedge suggestions at 10% of the vault.
6. Fill the holder panel from store data and hide empty panels.
7. Carry the coin into the wallet page and move the copy button up.
8. Write row text from the cards shown, and hide shelves with under three cards.
9. Remove the phone table's height limit.
10. Add the "Picked for your wallet" line.
11. Finish the four known items as described.
12. Do one pass on labels, pack names, story prices and dark mode.

Then rerun the 143 checks, add checks for items 2, 3, 4 and 7, and test on a real iPhone and Android phone.