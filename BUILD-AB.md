# Review 3 — Build A/B — Nippon Collective

**Student / owner:** Vincent Steiner ([VJS6-NJIT](https://github.com/VJS6-NJIT))  
**Course:** IS117-005 · Fall 2026  
**Project type:** Solo (no teammate participation claimed)  
**Status:** Both versions published; local checks passed; Version B selected by owner. All eight final published checks passed; independent peer review pending.

## Two implementations

- **A — Product-first:** [Open Version A](version-a.html). Search and category selector appear before the product grid. Intended to serve visitors who know what they want.
- **B — Story-first:** [Open Version B](version-b.html). Three short cultural theme cards lead to filtered products. Intended for visitors browsing for discovery.
- **Shared engine:** [app.js](app.js) powers the same 10 fictional sample products, sources, cart, simulated checkout, order history and same-browser persistence in both versions. [shop.css](shop.css) handles mobile and keyboard-focused layout.

Both versions intentionally share catalog and checkout features so the test compares the **entry path**, not different cart behavior. They do not process payments, require names, emails or addresses, or represent a real shop.

## Published websites

- Version A: https://vjs6-njit.github.io/IS117-Nippon-Collective/version-a.html
- Version B: https://vjs6-njit.github.io/IS117-Nippon-Collective/version-b.html
- Repository: https://github.com/VJS6-NJIT/IS117-Nippon-Collective

Both storefronts and the homepage and research page were observed loading on GitHub Pages on December 8, 2026, after PR #5 merged.

## User task and acceptance checks

1. Open version A and search **Furoshiki**. Check that the listing and its external cultural source appear. Clear search, choose **Traditional Crafts**, and confirm that only that category appears. Search a nonsense term and check the no-results notice.
2. Add **2 × Furoshiki Wrapping Cloth ($24)** and **1 × Washi Paper Letter Set ($16)**. Expected subtotal: **$64.00**. Change Furoshiki to one; expected subtotal: **$40.00**. Remove Washi; expected subtotal: **$24.00**.
3. Confirm the simulated order. Record the generated reference and **$24.00** total. Reload the same browser, open **Order History**, and compare the identical reference, line item, quantity and total. Checkout should be disabled when cart is empty.
4. Repeat from version B using the **Craftsmanship** story card to reach Furoshiki. Use its cultural source and finish/recover another demo order. Both versions use the same localStorage keys, so clear demo data before each independent comparison or record shared history as a test condition.
5. At phone width (~375 px) check no clipped controls or horizontal overflow. Use Tab, Shift+Tab and Enter/Space to navigate both versions, operate search, category, add buttons, quantity, checkout and history. Check all navigation and cultural links.

**Local verification (December 8, 2026):** Vincent confirmed all eight checks passed on both versions: logo, homepage navigation, cultural links, A/B navigation, search and filters, cart, checkout, and order history after reload. Exact test order references and totals were not recorded. **Published checks (December 8, 2026):** Vincent confirmed all eight final checks passed: homepage buttons, Version B primary link, Version A comparison link, research logo, research navigation, published cart/checkout/source links/order persistence, mobile layout, and keyboard navigation. **Independent student observation:** Pending.

### Storage and privacy

Keys: `nipponCollective.cart.v1`, `nipponCollective.orders.v1`. The browser stores only demo product IDs, quantity, sample prices, generated references and timestamps. No personal/customer/payment data is requested. Reload recovery works only in the same browser with storage enabled and not cleared. The **Clear demo data** button asks for confirmation.

## A/B comparison and proposed launch

| Dimension | A: product-first | B: story-first |
|---|---|---|
| Primary path | Search/category → product → cart | Cultural story → category → product → cart |
| Discovery emphasis | Fast product navigation | Cultural background upfront |
| Possible risk | Users may overlook culture | Extra reading/clicks for known products |
| Status | Published; owner checks passed; peer checks pending | Published; owner checks passed; peer checks pending |

**Owner launch choice: Version B.** I chose the story-first layout because cultural appreciation is central to Nippon Collective. Visitors can learn about Japanese traditions and the meaning behind products before making a selection. I want the store to offer an educational and meaningful shopping experience, not just a catalog. This is my design decision, not a result of independent peer testing.

## Collaboration and reviewer

| Person | GitHub | Actual contribution | Peer verification |
|---|---|---|---|
| Vincent Steiner | [VJS6-NJIT](https://github.com/VJS6-NJIT) | Concept, research, plan, HTML, CSS, shared JavaScript, draft test instructions | Pending independent reviewer |

The repository currently identifies a **solo project**. There is no verified second teammate to list. Contact Professor Williams about the assignment's group division requirement rather than inventing members or cross-review results.

- [Build A/B feedback Issue #3](https://github.com/VJS6-NJIT/IS117-Nippon-Collective/issues/3) — open, awaiting real independent student testing.
- [Plan Issue #2](https://github.com/VJS6-NJIT/IS117-Nippon-Collective/issues/2) — pending.
- [Research Issue #1](https://github.com/VJS6-NJIT/IS117-Nippon-Collective/issues/1) — pending.

Reviewer should run the same task without coaching in both versions, record completion, hesitations and preferred version. For feedback, log **fix / investigate / later / decline** plus rationale, reference Issue #3 in the code/PR and ask the same reviewer to retry before closing. No peer result should be fabricated.

## AI use and verification

AI helped draft the initial shared JavaScript logic, responsive styling, and comparison/checklist. The owner confirmed local and published browser checks, including mobile and keyboard navigation. A page implementation is not a substitute for keyboard, phone, real-browser or independent peer checks.

## Submission

Direct link to this Build A/B record (owner verification complete; independent peer review pending):

https://github.com/VJS6-NJIT/IS117-Nippon-Collective/blob/main/BUILD-AB.md

Related implementation and fixes: [PR #5](https://github.com/VJS6-NJIT/IS117-Nippon-Collective/pull/5). Setup: clone the repository, run `npx serve .` in its root, and open `version-a.html` or `version-b.html` at the local server address.
