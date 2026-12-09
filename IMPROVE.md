# Review 4 — Improve — Nippon Collective

**Course:** IS117-005 · Fall 2026  
**Project:** Nippon Collective  
**Owner:** Vincent Steiner ([VJS6-NJIT](https://github.com/VJS6-NJIT))  
**Project status:** Individual repository; no teammate contributions claimed. Independent human-only peer observation and post-fix retry are pending.

## Version selected for launch

**Version B (story-first)** is the selected storefront: https://vjs6-njit.github.io/IS117-Nippon-Collective/version-b.html

Version B leads with cultural context before the sample product grid. I chose it because learning about Japanese history and craftsmanship is an important part of the shopping experience. The reviewer also preferred B: its **Explore crafts** action led directly to Furoshiki. This is a design preference, not an experimentally proven conversion improvement.

- [Version A — product-first](https://vjs6-njit.github.io/IS117-Nippon-Collective/version-a.html)
- [Version B — story-first](https://vjs6-njit.github.io/IS117-Nippon-Collective/version-b.html)
- [Repository](https://github.com/VJS6-NJIT/IS117-Nippon-Collective)
- [Peer feedback Issue #3](https://github.com/VJS6-NJIT/IS117-Nippon-Collective/issues/3)
- [Build A/B and previous verification record](BUILD-AB.md)

## Feedback and the actual evidence

Konrad Sikorski ([@KonradSikorski5](https://github.com/KonradSikorski5)) posted a detailed review in [Issue #3](https://github.com/VJS6-NJIT/IS117-Nippon-Collective/issues/3) on December 8, 2026. His comment explicitly states that **Claude performed the browser steps at his request**; Konrad reviewed and posted the resulting report. This is peer-supervised AI-browser testing, not a fully independent human-only usability observation.

Reported tasks: use both pages without coaching, find Furoshiki, open the cultural source, change quantities, complete a simulated order, reload, find the record, and inspect a 375-pixel and keyboard view.

- A: 2 × Furoshiki ($24) + 2 × Washi ($16) = **$80.00**. Reported reference: `NC-MXF9MDQS-ZPDB`; recovered on reload.
- B: 2 × Furoshiki ($24) + 2 × Folding Fan ($20) = **$88.00**. Reported reference: `NC-MXF9N6DM-Y5QB`; recovered on reload.
- Reported mobile/keyboard results: no sideways scroll at 375 px and visible skip link on initial Tab.
- Hesitations: outdated cart status after quantity changes/checkout; A and B orders indistinguishable in shared history; B's grid resembles A's; Furoshiki source discusses the subject only briefly.

## Decisions and changes tied to feedback

| Feedback | Decision and reason | Implemented change |
|---|---|---|
| Outdated cart status | **Fix now:** inaccurate action feedback misleads shoppers | Announce updated quantity/subtotal on quantity change, announce removal and subtotal, and clear the old addition message after checkout. |
| A and B orders indistinguishable | **Fix now:** retain the same-browser shared history for comparison while identifying the origin | Save `version: "A"` or `"B"` in new demo orders; label it in Order History and confirmation. Older saved records display “Legacy order (version not recorded).” |
| Furoshiki source too general | **Fix now:** a relevant original source makes the story-first design more educational | Replace the general shopping article with the Japanese government's dedicated [The Furoshiki Prince and the Revival of the Wrapping Cloth](https://www.gov-online.go.jp/eng/publicity/book/hlj/html/202009/202009_07_en.html), and expand the sample's context. |
| B shares A's product grid | **Defer:** the shared grid/cart is intentional, keeping products and checkout consistent across A/B | Preserve the distinct cultural-entry story cards, avoid a larger redesign during this checkpoint. |

These fixes were proposed with ChatGPT assistance after reading the peer comment. They should not be labeled **peer-verified** until Konrad has retested them.

## Recheck and reviewer retry

**Owner verification status:** Post-fix code and published-site checks pending. Do not count pre-fix successful tests as post-fix checks.

1. On A and B, add Furoshiki, increase and decrease quantity, and remove it; make sure each status message matches the most recent action and subtotal.
2. Complete a demo checkout. Check that the old “added” notice disappears and that the confirmation shows the reference, subtotal, and correct originating version.
3. Reload, open Order History from either storefront, and confirm each new order retains the correct version label, reference, items, and total. An existing older order must say “Legacy order (version not recorded).”
4. Verify the updated furoshiki source opens and supports the summary. Check 375 px, keyboard navigation, and the full customer task.
5. **Request Konrad's retry in Issue #3.** Record his date, exact observations and any remaining problems; leave the issue open until a real retry is documented. If he is unavailable, document outreach and contact Professor Williams.

**Independent manual peer test:** Not claimed. **Same-reviewer post-fix retry:** Pending. **Remaining work:** Confirm whether a group teammate is required despite the existing solo repository, and confirm that peer-supervised AI testing satisfies the course's real-classmate task requirement.

## Contribution and AI disclosure

| Person | GitHub username | Work actually documented |
|---|---|---|
| Vincent Steiner | [VJS6-NJIT](https://github.com/VJS6-NJIT) | Selected B, planned and built the storefront, handled cultural research, guided AI-assisted improvements, documented code and verification needs. |
| Konrad Sikorski (reviewer, not teammate) | [KonradSikorski5](https://github.com/KonradSikorski5) | Submitted the December 8 feedback, reviewed and posted AI-browser findings; post-fix retry requested/pending. |

**AI use:** ChatGPT assisted with diagnosing issue #3, sourcing a focused furoshiki reference, drafting code changes, and preparing this record. Claude performed the initial browser testing as expressly disclosed by Konrad. These contributions do not replace the required human oversight or independent class participation.

**Setup:** Clone the repository, run `npx serve .` from the root, and open `version-a.html` or `version-b.html`. Data is kept in the same browser's `localStorage` using `nipponCollective.cart.v1` and `nipponCollective.orders.v1`. No real orders or personal/payment data are processed.

## Submission link

Use this direct link in the shared project record / Canvas after the Improve change is merged:

https://github.com/VJS6-NJIT/IS117-Nippon-Collective/blob/main/IMPROVE.md
