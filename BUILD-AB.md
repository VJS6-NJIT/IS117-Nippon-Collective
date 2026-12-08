# Review 3 — Build A/B — Nippon Collective

**Student / owner:** Vincent Steiner ([VJS6-NJIT](https://github.com/VJS6-NJIT))  
**Course:** IS117-005 · Fall 2026  
**Project type:** Solo (no teammate participation claimed)  
**Status:** Working A/B implementation committed on feature branch; publication, independent reviewer test and final student launch decision pending.

## Two implementations

- **A — Product-first:** [Open Version A](version-a.html). Search and category selector appear before the product grid. Intended to serve visitors who know what they want.
- **B — Story-first:** [Open Version B](version-b.html). Three short cultural theme cards lead to filtered products. Intended for visitors browsing for discovery.
- **Shared engine:** [app.js](app.js) powers the same 10 fictional sample products, sources, cart, simulated checkout, order history and same-browser persistence in both versions. [shop.css](shop.css) handles mobile and keyboard-focused layout.

Both versions intentionally share catalog and checkout features so the test compares the **entry path**, not different cart behavior. They do not process payments, require names, emails or addresses, or represent a real shop.

## Published link targets (verify after deployment)

- Version A: https://vjs6-njit.github.io/IS117-Nippon-Collective/version-a.html
- Version B: https://vjs6-njit.github.io/IS117-Nippon-Collective/version-b.html
- Repository: https://github.com/VJS6-NJIT/IS117-Nippon-Collective

Links above are **deployment targets**, not proof that the feature branch is on the live public site. Publishing requires a reviewed merge to main and successful GitHub Pages deployment. These have not yet been verified.

## User task and acceptance checks

1. Open version A and search **Furoshiki**. Check that the listing and its external cultural source appear. Clear search, choose **Traditional Crafts**, and confirm that only that category appears. Search a nonsense term and check the no-results notice.
2. Add **2 × Furoshiki Wrapping Cloth ($24)** and **1 × Washi Paper Letter Set ($16)**. Expected subtotal: **$64.00**. Change Furoshiki to one; expected subtotal: **$40.00**. Remove Washi; expected subtotal: **$24.00**.
3. Confirm the simulated order. Record the generated reference and **$24.00** total. Reload the same browser, open **Order History**, and compare the identical reference, line item, quantity and total. Checkout should be disabled when cart is empty.
4. Repeat from version B using the **Craftsmanship** story card to reach Furoshiki. Use its cultural source and finish/recover another demo order. Both versions use the same localStorage keys, so clear demo data before each independent comparison or record shared history as a test condition.
5. At phone width (~375 px) check no clipped controls or horizontal overflow. Use Tab, Shift+Tab and Enter/Space to navigate both versions, operate search, category, add buttons, quantity, checkout and history. Check all navigation and cultural links.

**Implementation check:** Source files for both layouts, shared catalog, cart and orders were added. **Functional browser test:** Pending. **Published-site checks:** Pending. **Real student observation:** Pending. Do not report these as passed before testing.

### Storage and privacy

Keys: `nipponCollective.cart.v1`, `nipponCollective.orders.v1`. The browser stores only demo product IDs, quantity, sample prices, generated references and timestamps. No personal/customer/payment data is requested. Reload recovery works only in the same browser with storage enabled and not cleared. The **Clear demo data** button asks for confirmation.

## A/B comparison and proposed launch

| Dimension | A: product-first | B: story-first |
|---|---|---|
| Primary path | Search/category → product → cart | Cultural story → category → product → cart |
| Discovery emphasis | Fast product navigation | Cultural background upfront |
| Possible risk | Users may overlook culture | Extra reading/clicks for known products |
| Status | Implemented; needs published and peer checks | Implemented; needs published and peer checks |

**Provisional preference:** A, because its search and categories make a named-product task more direct and cultural notes remain on the product cards. This is a planning preference, **not a conclusion from student testing**. Final launch choice and rationale must be updated after the independent A/B comparison.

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

AI helped draft the initial shared JavaScript logic, responsive styling, and comparison/checklist. Student code review and actual browser validation are still required. A page implementation is not a substitute for keyboard, phone, real-browser or independent peer checks.

## Submission

After merge and successful Pages verification, submit a **direct link to this Build A/B record**:

https://github.com/VJS6-NJIT/IS117-Nippon-Collective/blob/main/BUILD-AB.md

Until merged, use the feature branch record URL in the pull request instead.