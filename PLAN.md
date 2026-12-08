# Review 2 — Plan — Nippon Collective

**Student:** Vincent Steiner  
**GitHub:** [VJS6-NJIT](https://github.com/VJS6-NJIT)  
**Course:** IS117-005  
**Date:** December 8, 2026  
**Project:** Nippon Collective  
**Project type:** Individual / solo (no teammate contributions claimed)  
**Status:** Plan drafted; independent peer review and prototype testing pending

## 1. Research foundation, customer, and finished task

Nippon Collective is a proposed educational demo storefront for traditional and modern Japanese cultural products. The brand promise is **“Discover Japan. Tradition Meets Modern Culture.”**

The [research record](RESEARCH.md) compared [CDJapan](https://www.cdjapan.co.jp/) (clear categories and search), [Japanese Taste](https://japanesetaste.com/) (product presentation and gift collections), and [Japan Objects Store](https://shop.japanobjects.com/) (cultural storytelling and shopping-cart subtotal). These are my observations, not tested customer preferences.

**Customer hypotheses:** (1) Japanese pop culture enthusiasts looking for anime, manga, or music; and (2) Japanese cultural explorers looking for crafts, stationery, or gifts. The store will serve both equally, rather than claiming one tested primary customer.

**Customer goal:** Find a suitable Japanese product, read a brief and sourced explanation of its cultural relevance, add it to a cart, and complete a simulated order.

**What completion looks like:** A clearly labeled **Demo order confirmed** page shows a generated reference ID, selected items and quantities, itemized subtotal, and total. The customer can reload the page, open **Order History**, and find the same reference and total. No purchase, payment, shipment, or account is created.

## 2. Compare two ways to accomplish the task

| Dimension | A — Product-first store | B — Story-first cultural discovery |
|---|---|---|
| Customer path | Category/search → product card → detail → cart → demo checkout | Cultural story/collection → linked product → cart → demo checkout |
| Strength | Faster for customers who already know what they want | More context for customers who want to learn |
| Weakness | Cultural meaning might be overlooked | Extra reading may slow down a known-item search |
| Required tools | HTML product cards, CSS grid, JavaScript search, category filter, local cart and orders | HTML story sections, researched citations, CSS editorial cards, JavaScript links, local cart and orders |
| Planned check | Find a named sample item and reach cart without coaching | Find the same item from a cultural collection and explain its significance |

**Chosen direction: a small hybrid, product-first build.** Put search, categories and prices up front, while every product detail includes a short, sourced “Cultural context” section. Offer one small featured collection rather than a full editorial section. This combines the strongest parts of both approaches without doubling the build. Advantages are hypotheses until tested by a real person.

## 3. Minimum viable scope

**Build now:**
- One responsive GitHub Pages storefront using the existing design, with 8–12 clearly labeled sample products across pop culture and traditional categories.
- Search by product name; category filter; product detail or expandable detail with price, cultural information, and source link.
- Featured collection linking to product entries.
- Cart: add, remove, change quantity, and recalculate totals.
- Simulated checkout requiring no personal data; generated demo reference, confirmation, and order history after reload.

**Defer until after the core task works:** user-generated ratings/reviews, extensive gift collections, advanced price/multi-filter controls, real inventory, real payments, accounts, shipping and fulfillment. Sample prices, availability and product imagery must not be passed off as real shop offers. Cultural claims require direct source verification before publishing.

## 4. User stories, steps and observable acceptance checks

### Story NC-P01 — Find a product
**As a** customer, **I want** search and categories **so that** I can locate something that interests me.

**Steps:** Open the store → choose “Traditional Crafts” or search a known sample product name → select a result.  
**Expected result:** Only matching items appear; the chosen item's title, sample price, and description are visible. A no-results state is provided for unmatched searches.  
**Check:** A peer finds the selected item from the home page without coaching and reports where they clicked.

### Story NC-P02 — Understand the cultural context
**As a** cultural explorer, **I want** a short product background **so that** I can understand its significance before choosing it.

**Steps:** Open the chosen product → read the “Cultural context” note → open its source link.  
**Expected result:** The note is readable on desktop/mobile, describes the product carefully, and links to a working credible source; the peer can summarize the context in their own words.  
**Check:** Verify source-to-claim accuracy, link destination and peer comprehension.

### Story NC-P03 — Use the cart
**As a** shopper, **I want** to change cart quantities **so that** the total reflects my choices.

**Steps:** Add two units of a product → add another product → decrease quantity → remove an item.  
**Expected result:** Line totals, item count and order subtotal update correctly each time; no negative quantity is accepted.  
**Check:** Independently calculate the expected subtotal for a known sample basket and compare it with the UI.

### Story NC-P04 — Finish and recover a demo order
**As a** demo shopper, **I want** a confirmation and saved order **so that** I can find what I selected after refreshing.

**Steps:** With at least one cart item, select “Simulated checkout” → confirm the demo → record the reference and total → reload → open Order History.  
**Expected result:** A confirmation clearly states no real purchase occurred. The original reference, line items, quantities and total appear unchanged in Order History after reload, in the same browser unless local storage was cleared. Empty-cart checkout is prevented.  
**Check:** A peer independently repeats checkout/reload/recovery and compares reference and total.

### Story NC-P05 — Navigate on phone and by keyboard
**As a** visitor using a phone or keyboard, **I want** clear navigation and controls **so that** I can complete the same task.

**Steps:** At a narrow phone viewport, browse/find a product; then use Tab, Shift+Tab, Enter/Space (where appropriate) and visible focus to reach product, cart, checkout and order history.  
**Expected result:** No horizontal overflow, no obscured action, meaningful labels, usable focus order, and keyboard-operable controls.  
**Check:** Manual phone-width test and keyboard-only run through NC-P01–NC-P04.

## 5. Site map and tools

**Navigation:** Home / Shop (search and category controls) / Featured / Cart / Order History / Research / Plan. Product details and Demo Confirmation are linked from the shopping flow.

**Technical plan:** Plain HTML, CSS, and browser JavaScript; static product data in a local JS or JSON file; Git/GitHub for version history, issues and code review; GitHub Pages for public deployment. No server, database, payment processor, authentication, or external checkout needed for this demo. Preserve the existing homepage and research links while adding planned pages.

**Persistence contract:**
- Use browser `localStorage` with versioned keys `nipponCollective.cart.v1` and `nipponCollective.orders.v1`.
- Cart entries store `productId` and `quantity`; validate both against the known product catalog.
- When a demo order is confirmed, save a generated non-sensitive `reference`, `createdAt`, copied product IDs/names, sample unit prices, quantities, line totals and `total` in an orders array. Display prices consistently in USD to two decimal places. Recalculate from catalog data at checkout, not user-supplied prices.
- Read stored JSON on page load and handle missing, malformed or stale data gracefully. The history screen looks up the saved order by its reference ID, with a list of recent orders.
- This is **same-browser demo persistence**, not secure or shared order storage; clearing browser data, private browsing or switching devices can remove orders. No customer names, email, addresses, payment cards, or other private information are requested or stored.
- Provide “Clear demo data” with confirmation and a notice describing local storage.

## 6. Work allocation and independent review

The existing [research](RESEARCH.md) and [README](README.md) identify one contributor: **Vincent Steiner — [VJS6-NJIT](https://github.com/VJS6-NJIT)**. This is a solo project; do not invent a teammate or claim fair two-person division was completed.

| Planned work | Owner | Different reviewer |
|---|---|---|
| Visual design, responsive layout, navigation | Vincent Steiner (VJS6-NJIT) | Independent real peer — pending identification |
| Product data, search and cultural citations | Vincent Steiner (VJS6-NJIT) | Independent real peer — pending identification |
| Cart, local persistence and simulated checkout | Vincent Steiner (VJS6-NJIT) | Independent real peer — pending identification |
| Accessibility, calculation and reload checks | Vincent Steiner (VJS6-NJIT) | Independent real peer — pending identification |

**Course requirement to confirm:** The instructions ask for a shared group division. Since this repository describes a solo submission, contact Professor Williams to confirm that solo ownership is acceptable; if a second teammate is assigned, update this table with their real name, GitHub username, fair responsibilities, and a different reviewer for each task before claiming group compliance.

**Independent peer task (not yet done):** Ask a real classmate: “Without coaching, explain who this store is for and what you must do to complete and recover a demo order. Then try finding a product, reading its context, ordering and reloading.” Record exact observations, issues and a retry. A roleplay or AI evaluation does not count as a real peer.

## 7. Verification, privacy and measurement plan

**Planned functional verification:** Confirm every navigation/source link; test matching and empty search; compare cart totals to handwritten calculations; verify empty-cart protection; complete demo checkout; reload; find same reference/items/total; verify storage-clear behavior.

**Accessibility:** Keyboard-only navigation in Chrome/Firefox (Tab, Shift+Tab, Enter, Space, visible focus), semantic headings, form labels, accessible messages and sufficient contrast. Test at phone width (e.g. 375 px) and a wider desktop size. Browser DevTools responsive mode may be used; actual phone testing is preferred if available.

**Privacy:** Never enter or store real customer identifiers or payment information. Explain that all products, prices and purchases are simulated. Keep a simple local “Clear demo data” action. Do not publish secrets or personal reviewer details without consent.

**Metric to consider:** **Demo-task completion rate** = number of independently tested participants who find a product, finish demo checkout and recover their saved order / number who attempt the task. Record outcomes in an anonymized test log or GitHub issue; alternatively use a simple spreadsheet to count attempts. This is a *measurement plan*, not a completed study. Do not add third-party analytics or collect visitor identifiers for this class exercise.

## 8. AI suggestions reviewed one decision at a time

1. **Audience:** Retain both customer hypotheses because the research supports exploring both, not a verified preference for one; test with a peer instead of declaring audience fit proven.
2. **Design:** Use a product-first hybrid, not separate full catalogs and full cultural magazines, to keep scope feasible and allow direct task comparisons.
3. **Features:** Prioritize search, cultural context, a cart, and recoverable demo checkout. Defer ratings and sophisticated filters; unverified sample reviews would not improve the core test.
4. **Storage:** Prefer localStorage only for non-sensitive demo data, given GitHub Pages is static. Add recovery and limitations explicitly.
5. **Verification:** Include an uncoached peer run, source checking, manual keyboard and phone checks and a measurable outcome before implementing code.

These are reasoned planning decisions based on research, not evidence that the completed storefront, peer testing or code was already verified. The author must review the plan and any suggested code before use.

## 9. Peer-feedback process and open work

- [Plan review — Issue #2](https://github.com/VJS6-NJIT/IS117-Nippon-Collective/issues/2) is open and awaiting real peer feedback.
- [Research Review — Issue #1](https://github.com/VJS6-NJIT/IS117-Nippon-Collective/issues/1) remains **open / awaiting feedback**; no real reviewer response had been recorded when this plan was prepared.
- For the **Plan**, request an independent classmate to explain the customer's task in their own words and critique priorities, confusing steps, and measurable checks. Record their name/handle (with consent), request date, feedback, decision (**fix / investigate / later / decline**) and reason.
- For accepted fixes, link the GitHub issue number in the commit or PR (e.g. `docs: refine Plan checkout recovery (#2)`), run the relevant checks, ask the **same** reviewer to retry, and record their result before closing the issue. Do not close a pending review merely because the draft exists.
- If feedback is delayed, record the outreach and contact Professor Williams per assignment directions.

**Plan peer review:** [Issue #2](https://github.com/VJS6-NJIT/IS117-Nippon-Collective/issues/2) created; awaiting independent feedback.  
**Source and link checks:** Planned, not yet reported as passed.  
**Published shopping prototype:** Not yet implemented.  
**Final plan approval / real peer task explanation:** Pending.

## 10. References and project links

- [GitHub repository](https://github.com/VJS6-NJIT/IS117-Nippon-Collective)
- [Research record](RESEARCH.md)
- [Project specification](SPEC.md)
- [Learning and AI assistance record](LEARNING.md)
- [Research review Issue #1](https://github.com/VJS6-NJIT/IS117-Nippon-Collective/issues/1)
- [Plan review Issue #2](https://github.com/VJS6-NJIT/IS117-Nippon-Collective/issues/2)
- [Current research prototype](index.html)
- [Published Pages homepage](https://vjs6-njit.github.io/IS117-Nippon-Collective/) — deployment / public availability must be verified separately

**Submission:** Link directly to this `PLAN.md` on the default branch once committed. Only one contributor is currently documented; do not represent this as a completed multi-person group review.
