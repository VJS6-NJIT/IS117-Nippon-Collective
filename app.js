/* Nippon Collective shared A/B demo: fictional products and browser-only data. */
(() => {
  "use strict";
  const data = [
    [
      "manga",
      "Manga Art Notebook",
      "Anime & Manga",
      14,
      "漫",
      "Manga is Japanese comic and graphic storytelling. This notebook is fictional, not licensed merchandise.",
      "https://www.japan.travel/en/japan-magazine/2203_new-perspectives-japanese-pop-culture-literature-and-art-kadokaw/",
    ],
    [
      "anime",
      "Anime Illustration Print",
      "Anime & Manga",
      18,
      "絵",
      "Anime refers to animation associated with Japan. This print is fictional and unlicensed.",
      "https://www.japan.travel/en/japan-magazine/2203_new-perspectives-japanese-pop-culture-literature-and-art-kadokaw/",
    ],
    [
      "music",
      "Japanese Music Display Sleeve",
      "Japanese Music",
      22,
      "音",
      "This example sleeve illustrates a music-themed collectible; no real album or recording is included.",
      "https://www.japan.travel/en/tokyo2020/summertime-music-festivals/",
    ],
    [
      "furoshiki",
      "Furoshiki Wrapping Cloth",
      "Traditional Crafts",
      24,
      "布",
      "Furoshiki are reusable Japanese cloths used to wrap, carry and present objects. Different folding and tying methods suit different shapes. This sample is not real inventory.",
      "https://www.gov-online.go.jp/eng/publicity/book/hlj/html/202009/202009_07_en.html",
    ],
    [
      "ceramic",
      "Ceramic Tea Cup",
      "Tea & Cultural Gifts",
      28,
      "茶",
      "Tea plays a significant role in Japanese cultural practices. This fictional cup is not attributed to an artisan.",
      "https://faq.japan-travel.jnto.go.jp/en/guide/tea-ceremony/",
    ],
    [
      "washi",
      "Washi Paper Letter Set",
      "Stationery & Accessories",
      16,
      "紙",
      "Washi is traditional Japanese handmade paper, produced using plant fibers and specialized techniques.",
      "https://ich.unesco.org/en/RL/washi-craftsmanship-of-traditional-japanese-hand-made-paper-02291?RL=02291",
    ],
    [
      "chopsticks",
      "Reusable Chopstick Set",
      "Tea & Cultural Gifts",
      12,
      "箸",
      "These fictional reusable chopsticks are example merchandise; no items are available for purchase.",
      "https://www.japan.travel/en/responsible-travel-guide/japanese-customs-and-etiquette/",
    ],
    [
      "stamp",
      "Decorative Stamp",
      "Stationery & Accessories",
      11,
      "印",
      "This fictional decorative stamp is not an official Japanese personal seal.",
      "https://www.japan.travel/en/story/shopping-in-kyoto/",
    ],
    [
      "fan",
      "Folding Fan Display",
      "Traditional Crafts",
      20,
      "扇",
      "This fan is an illustrative example of a craft-themed gift, without claims about its maker or authenticity.",
      "https://www.jeepe.jp/en/articles/japanese-sensu-guide-1741",
    ],
    [
      "city",
      "City Pop Poster",
      "Japanese Music",
      17,
      "楽",
      "This invented poster suggests a Japanese pop-music theme and is not licensed merchandise.",
      "https://www.japan.travel/en/tokyo2020/summertime-music-festivals/",
    ],
  ].map(([id, name, category, price, icon, context, source]) => ({
    id,
    name,
    category,
    price,
    icon,
    context,
    source,
  }));
  const CART = "nipponCollective.cart.v1",
    ORDERS = "nipponCollective.orders.v1",
    byId = (id) => data.find((p) => p.id === id),
    money = (n) => "$" + Number(n).toFixed(2),
    el = (id) => document.getElementById(id);
  function read(key) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  }
  let cart = Array.isArray(read(CART))
    ? read(CART).filter(
        (i) =>
          i &&
          byId(i.productId) &&
          Number.isInteger(i.quantity) &&
          i.quantity > 0 &&
          i.quantity <= 99,
      )
    : [];
  let orders = Array.isArray(read(ORDERS))
    ? read(ORDERS)
        .filter(
          (o) =>
            o &&
            typeof o.reference === "string" &&
            typeof o.total === "number" &&
            Array.isArray(o.items),
        )
        .slice(0, 50)
    : [];
  const currentVersion = document.body.dataset.version === "B" ? "B" : "A";
  let search = "",
    filter = "All";
  function notice(message) {
    if (el("message")) {
      el("message").textContent = message;
      el("message").hidden = false;
    }
  }
  function clearNotice() {
    const message = el("message");
    if (message) {
      message.textContent = "";
      message.hidden = true;
    }
  }
  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      notice(
        "Browser storage unavailable: demo data may not survive reloading.",
      );
      return false;
    }
  }
  function products() {
    const found = data.filter(
      (p) =>
        (filter === "All" || p.category === filter) &&
        (p.name + " " + p.category)
          .toLowerCase()
          .includes(search.toLowerCase()),
    );
    el("results-count").textContent = found.length + " sample products found";
    el("products").innerHTML =
      found
        .map(
          (p) =>
            `<article class="product-card"><div class="product-art" aria-hidden="true">${p.icon}</div><div class="product-content"><span class="tiny-label">${p.category}</span><h3>${p.name}</h3><p class="product-price">${money(p.price)} <small>sample</small></p><p>${p.context}</p><a href="${p.source}" target="_blank" rel="noopener noreferrer">Cultural source (new tab)</a><button type="button" class="button" data-add="${p.id}">Add to demo cart: ${p.name}</button></div></article>`,
        )
        .join("") ||
      '<p class="empty">No sample items found. Change your search or category.</p>';
  }
  function subtotal() {
    return cart.reduce(
      (sum, i) => sum + byId(i.productId).price * i.quantity,
      0,
    );
  }
  function drawCart() {
    el("cart-count").textContent = cart.reduce((s, i) => s + i.quantity, 0);
    el("cart-items").innerHTML = cart.length
      ? cart
          .map((i) => {
            const p = byId(i.productId);
            return `<div class="cart-line"><div><strong>${p.name}</strong><p>${money(p.price)} × ${i.quantity} = ${money(p.price * i.quantity)}</p></div><div class="cart-actions"><button type="button" data-qty="${p.id}" data-delta="-1" aria-label="Decrease ${p.name} quantity">−</button><span>${i.quantity}</span><button type="button" data-qty="${p.id}" data-delta="1" aria-label="Increase ${p.name} quantity">+</button><button type="button" data-remove="${p.id}" aria-label="Remove ${p.name}">Remove</button></div></div>`;
          })
          .join("")
      : '<p class="empty">Your demo cart is empty.</p>';
    el("subtotal").textContent = money(subtotal());
    el("checkout").disabled = !cart.length;
  }
  function drawHistory() {
    el("history").innerHTML = orders.length
      ? orders
          .map(
            (o) =>
              `<article class="order-entry"><h3>Demo ${o.reference.replace(/[^A-Za-z0-9-]/g, "")}</h3><p>${o.version === "A" || o.version === "B" ? "Created in Version " + o.version : "Legacy order (version not recorded)"} · ${new Date(o.createdAt).toLocaleString()} · <strong>${money(o.total)}</strong></p><ul>${o.items.map((i) => `<li>${String(i.name).replace(/[<>]/g, "")} × ${Number(i.quantity)} — ${money(i.lineTotal)}</li>`).join("")}</ul></article>`,
          )
          .join("")
      : '<p class="empty">No demo orders saved in this browser.</p>';
  }
  const categories = ["All", ...new Set(data.map((p) => p.category))];
  el("category-filter").innerHTML = categories
    .map((c) => `<option value="${c}">${c}</option>`)
    .join("");
  el("category-filter").addEventListener("change", (e) => {
    filter = e.target.value;
    products();
  });
  el("search").addEventListener("input", (e) => {
    search = e.target.value;
    products();
  });
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) {
      let item = cart.find((i) => i.productId === add.dataset.add);
      if (item) item.quantity = Math.min(99, item.quantity + 1);
      else
        cart.push({
          productId: add.dataset.add,
          quantity: 1,
        });
      save(CART, cart);
      drawCart();
      notice(byId(add.dataset.add).name + " added.");
      return;
    }
    const qty = e.target.closest("[data-qty]");
    if (qty) {
      const item = cart.find((i) => i.productId === qty.dataset.qty);
      if (item) {
        item.quantity += Number(qty.dataset.delta);
        if (item.quantity <= 0) cart = cart.filter((i) => i !== item);
        else item.quantity = Math.min(99, item.quantity);
        save(CART, cart);
        drawCart();
        notice(item.quantity <= 0 ? byId(qty.dataset.qty).name + " removed. Subtotal: " + money(subtotal()) : byId(qty.dataset.qty).name + " quantity updated to " + item.quantity + ". Subtotal: " + money(subtotal()));
      }
      return;
    }
    const rm = e.target.closest("[data-remove]");
    if (rm) {
      cart = cart.filter((i) => i.productId !== rm.dataset.remove);
      save(CART, cart);
      drawCart();
      notice(byId(rm.dataset.remove).name + " removed. Subtotal: " + money(subtotal()));
      return;
    }
    const feature = e.target.closest("[data-feature]");
    if (feature) {
      filter = feature.dataset.feature;
      search = "";
      el("category-filter").value = filter;
      el("search").value = "";
      products();
      el("shop").scrollIntoView();
    }
  });
  el("checkout").addEventListener("click", () => {
    if (!cart.length) return;
    const items = cart.map((i) => {
      const p = byId(i.productId);
      return {
        productId: p.id,
        name: p.name,
        price: p.price,
        quantity: i.quantity,
        lineTotal: +(p.price * i.quantity).toFixed(2),
      };
    });
    const order = {
      reference:
        "NC-" +
        Date.now().toString(36).toUpperCase() +
        "-" +
        Math.random().toString(36).slice(2, 6).toUpperCase(),
      createdAt: new Date().toISOString(),
      version: currentVersion,
      items,
      total: +subtotal().toFixed(2),
    };
    orders.unshift(order);
    orders = orders.slice(0, 50);
    const saved = save(ORDERS, orders);
    clearNotice();
    cart = [];
    save(CART, cart);
    drawCart();
    drawHistory();
    el("confirmation").hidden = false;
    el("confirmation").innerHTML =
      `<h3>Demo order confirmed</h3><p>Created in Version ${currentVersion}</p><p>Reference: <strong>${order.reference}</strong> · Total: <strong>${money(order.total)}</strong></p><p>No payment, shipment, customer account, or real purchase occurred. ${saved ? "Reload this browser and check Order History." : "Browser storage is unavailable; history may disappear."}</p>`;
    el("confirmation").focus();
  });
  el("clear-demo").addEventListener("click", () => {
    if (!confirm("Delete the demo cart and order history in this browser?"))
      return;
    cart = [];
    orders = [];
    try {
      localStorage.removeItem(CART);
      localStorage.removeItem(ORDERS);
    } catch {}
    drawCart();
    drawHistory();
    el("confirmation").hidden = true;
    notice("Demo data cleared.");
  });
  products();
  drawCart();
  drawHistory();
})();
