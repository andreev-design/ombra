/* ombra. — shared behaviour: header, mega menu, search, bag, saved, transitions, reveals */
(function () {
  const O = window.OMBRA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* static mode for Figma capture: page.html#static */
  if (location.hash.includes("static")) document.documentElement.classList.add("static");

  /* ---------- storage (safe) ---------- */
  const mem = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; } }
  };

  /* ---------- templates ---------- */
  const page = document.body.dataset.page || "";
  const cur = (p) => (p === page ? ' aria-current="page"' : "");
  const headerHTML = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="header" id="header">
    <a class="header__logo" href="index.html" aria-label="ombra. home">ombra.</a>
    <nav class="header__nav" aria-label="Main">
      <button type="button" data-mega aria-expanded="false" aria-controls="mega"${page === "collection" ? ' aria-current="page"' : ""}>Collections</button>
      <a href="shop.html"${cur("shop")}>The Pieces</a>
      <a href="collection.html?c=lava#campaign">Campaign</a>
      <a href="atelier.html"${cur("atelier")}>Atelier</a>
      <a href="trade.html"${cur("trade")}>Trade</a>
    </nav>
    <div class="header__tools">
      <button type="button" data-search aria-haspopup="dialog">Search</button>
      <a href="shop.html?saved=1">Saved (<span class="saved-count">0</span>)</a>
      <button type="button" data-bag aria-haspopup="dialog">Bag (<span class="bag-count">0</span>)</button>
      <a class="pill" href="showrooms.html"${cur("showrooms")}>Showroom</a>
      <button type="button" class="header__menu" data-menu aria-haspopup="dialog" aria-controls="mnav">Menu</button>
    </div>
  </header>`;

  const mnavHTML = `
  <div class="mnav" id="mnav" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="mnav__top"><a class="header__logo" href="index.html">ombra<span class="dot">.</span></a><button type="button" class="tlink" data-close>Close</button></div>
    <div class="mnav__body">
      <p class="fig">(Le collezioni)</p>
      <div class="mnav__cols">${Object.values(O.COLLECTIONS).map(c => `
        <a class="mnav__col" href="collection.html?c=${c.id}"><span class="mnav__img"><img src="${c.image}" alt="" loading="lazy"></span><strong>${c.name}</strong><span class="cap cap--mute">${c.material}</span></a>`).join("")}</div>
      <nav class="mnav__links" aria-label="Main">
        <a href="shop.html">The pieces</a><a href="collection.html?c=lava#campaign">Campaign</a><a href="atelier.html">Atelier</a><a href="showrooms.html">Showrooms</a><a href="trade.html">Trade</a>
      </nav>
      <div class="mnav__tools"><button type="button" data-search>Search</button><a href="shop.html?saved=1">Saved (<span class="saved-count">0</span>)</a></div>
      <a class="btn btn--block" href="showrooms.html#book">Book a visit</a>
    </div>
  </div>`;

  const megaHTML = `
  <div class="mega" id="mega" aria-label="Collections">
    <div class="mega__inner">
      ${Object.values(O.COLLECTIONS).map(c => `
      <a class="mega__card" href="collection.html?c=${c.id}">
        <div class="mega__img"><img src="${c.image}" alt="" loading="lazy"></div>
        <div class="mega__name"><strong>${c.name}</strong><span class="fig">(${+c.no})</span></div>
        <span class="cap cap--mute">${c.material}</span>
      </a>`).join("")}
    </div>
  </div>
  <div class="scrim" data-scrim></div>`;

  const searchHTML = `
  <div class="search" id="search" role="dialog" aria-modal="true" aria-label="Search">
    <div class="search__top">
      <span class="header__logo">ombra.</span>
      <button type="button" class="tlink" data-close>Close</button>
    </div>
    <div class="search__body">
      <label class="search__field"><span class="sr-only">Search pieces</span>
        <input type="search" id="search-input" placeholder="Search sofas, velvet, travertine…" autocomplete="off">
      </label>
      <div class="search__cols">
        <div><p class="cap cap--mute" style="margin-bottom:var(--s-16)">Popular</p>
          <div class="search__suggest">
            ${["Lava Sofa","Travertine","Velvet","Lounge chair","Walnut"].map(s => `<button type="button" data-q="${s}">${s}</button>`).join("")}
          </div></div>
        <div><p class="cap cap--mute" style="margin-bottom:var(--s-16)" id="search-count">Suggested pieces</p>
          <div class="search__results" id="search-results" aria-live="polite"></div></div>
      </div>
    </div>
  </div>`;

  const drawerHTML = `
  <aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
    <div class="drawer__head"><h2 id="drawer-title">Your bag</h2>
      <button type="button" class="tlink" data-close>Close</button></div>
    <div class="drawer__list" id="drawer-list"></div>
    <div class="drawer__foot" id="drawer-foot">
      <div class="drawer__total"><span>Subtotal</span><strong id="drawer-total">€0</strong></div>
      <p class="mute" style="font-size:13px">Made to order. White-glove delivery and installation included in Italy and France.</p>
      <a class="btn btn--block" href="checkout.html">Checkout</a>
      <a class="btn btn--ghost btn--block" href="showrooms.html">Try it in a showroom first</a>
    </div>
  </aside>
  <div class="toast" id="toast" role="status" aria-live="polite"><span id="toast-text"></span><button type="button" data-bag>View bag</button></div>`;

  const footerHTML = `
  <footer class="footer">
    <img class="footer__bg" src="images/footer-milano.jpg" alt="" loading="lazy">
    <div class="foot-top">
      <div><h3 class="mono">Collections</h3><ul>${Object.values(O.COLLECTIONS).map(c => `<li><a href="collection.html?c=${c.id}">${c.name}</a></li>`).join("")}</ul></div>
      <div><h3 class="mono">Studio</h3><ul><li><a href="atelier.html">Atelier</a></li><li><a href="atelier.html#hands">The hands</a></li><li><a href="atelier.html#materials">Materials</a></li><li><a href="trade.html">Trade program</a></li></ul></div>
      <div><h3 class="mono">Service</h3><ul><li><a href="showrooms.html">Book a visit</a></li><li><a href="checkout.html">Delivery</a></li><li><a href="trade.html#resources">Care &amp; CAD files</a></li><li><a href="404.html">FAQ</a></li></ul></div>
      <div><h3 class="mono">Contact</h3><ul><li><a href="mailto:hello@ombra.it">hello@ombra.it</a></li><li><a href="tel:+390200000000">+39 02 0000 0000</a></li><li><a href="#">Instagram</a></li><li><a href="#">Pinterest</a></li></ul></div>
      <form class="nform foot-news" novalidate>
        <p class="foot-news__t">Letters from the atelier<span class="dot">.</span></p>
        <p>New pieces, private previews and stories from the workshop. Once a month, never more.</p>
        <label class="mono" for="nemail" style="margin-top:var(--s-8)">Your email</label>
        <div class="nform__row"><input id="nemail" type="email" placeholder="name@example.com" autocomplete="email" required>
          <button type="submit" class="more more--light">Subscribe <i></i></button></div>
        <small aria-live="polite">By subscribing you agree to our privacy policy.</small>
      </form>
    </div>
    <div class="foot-mid">
      <a class="foot-mid__logo" href="index.html" aria-label="ombra. home">ombra<span>.</span></a>
      <p class="manifesto">Every object has a shadow. We design both.</p>
    </div>
    <div class="foot-bar mono"><span>© 2026 ombra. Milano</span><span>Via Solferino 12, 20121 Milano</span><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Cookies</a></div>
  </footer>`;

  if (document.body.dataset.header !== "none") document.body.insertAdjacentHTML("afterbegin", headerHTML);
  document.body.insertAdjacentHTML("beforeend", megaHTML + mnavHTML + searchHTML + drawerHTML);
  const footSlot = $("#site-footer");
  if (footSlot) footSlot.outerHTML = footerHTML;

  /* ---------- product card (used across pages) ---------- */
  O.card = function (p, opt = {}) {
    const c = O.COLLECTIONS[p.col];
    const saved = store.get("ombra-saved", []).includes(p.id);
    return `
    <article class="pc" data-id="${p.id}" ${opt.style ? `style="${opt.style}"` : ""}>
      <div class="pc__media">
        <a class="pc__img" href="product.html?id=${p.id}" aria-label="${p.name}, from ${O.fmt(p.price)}" style="${opt.ratio ? `aspect-ratio:${opt.ratio}` : ""}">
          <img src="${p.img}" alt="${p.name}" loading="lazy" style="object-position:${p.pos}">
        </a>
        ${p.badge === "New" ? `<span class="pc__new">New</span>` : ""}
        <button type="button" class="pc__save" aria-pressed="${saved}" aria-label="Save ${p.name}" data-save="${p.id}">
          <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
      </div>
      <div class="pc__cap">
        <a class="pc__name" href="product.html?id=${p.id}"><b>${p.name}</b><span>${O.CATS[p.cat].replace(/s$/, "")}, ${p.designer}</span></a>
        <span class="pc__price"><small>from</small>${O.fmt(p.price)}</span>
      </div>
    </article>`;
  };

  /* ---------- header scroll state ---------- */
  const header = $("#header");
  const onScroll = () => header && header.classList.toggle("is-scrolled", scrollY > 24);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- layers: mega, search, drawer ---------- */
  const mega = $("#mega"), scrim = $("[data-scrim]"), megaBtn = $("[data-mega]");
  let megaTimer;
  const setMega = (open) => {
    clearTimeout(megaTimer);
    mega.classList.toggle("is-open", open); scrim.classList.toggle("is-open", open);
    megaBtn && megaBtn.setAttribute("aria-expanded", open);
    if (open && header) header.classList.add("is-scrolled"); else onScroll();
  };
  if (megaBtn) {
    megaBtn.addEventListener("click", () => setMega(!mega.classList.contains("is-open")));
    if (matchMedia("(hover: hover)").matches) {
      megaBtn.addEventListener("mouseenter", () => { megaTimer = setTimeout(() => setMega(true), 90); });
      megaBtn.addEventListener("mouseleave", () => clearTimeout(megaTimer));
      mega.addEventListener("mouseleave", () => { megaTimer = setTimeout(() => setMega(false), 160); });
      mega.addEventListener("mouseenter", () => clearTimeout(megaTimer));
    }
  }
  scrim.addEventListener("click", () => setMega(false));

  let lastFocus = null;
  const openLayer = (el, focusSel) => {
    lastFocus = document.activeElement; setMega(false);
    el.classList.add("is-open"); document.body.style.overflow = "hidden";
    setTimeout(() => { const f = $(focusSel, el); f && f.focus(); }, 60);
  };
  const closeLayer = (el) => {
    el.classList.remove("is-open"); document.body.style.overflow = "";
    lastFocus && lastFocus.focus && lastFocus.focus();
  };
  const search = $("#search"), drawer = $("#drawer"), mnav = $("#mnav");
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-menu],[data-search],[data-bag],[data-close],[data-q],[data-save],[data-swatch],.acc__btn");
    if (!t) return;
    if (t.matches("[data-menu]")) openLayer(mnav, "[data-close]");
    else if (t.matches("[data-search]")) { if (mnav.classList.contains("is-open")) mnav.classList.remove("is-open"); openLayer(search, "#search-input"); }
    else if (t.matches("[data-bag]")) { if (search.classList.contains("is-open")) closeLayer(search); mnav.classList.remove("is-open"); renderBag(); openLayer(drawer, "[data-close]"); }
    else if (t.matches("[data-close]")) closeLayer(t.closest(".search,.drawer,.mnav"));
    else if (t.matches("[data-q]")) { const i = $("#search-input"); i.value = t.dataset.q; runSearch(); i.focus(); }
    else if (t.matches("[data-save]")) toggleSave(t);
    else if (t.matches("[data-swatch]")) {
      const g = t.parentElement; $$("button", g).forEach(b => b.setAttribute("aria-pressed", b === t));
      const obj = t.closest(".card") && $(".obj", t.closest(".card")); if (obj) obj.style.fill = t.dataset.swatch;
    }
    else if (t.matches(".acc__btn")) t.setAttribute("aria-expanded", t.getAttribute("aria-expanded") !== "true");
  });
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (drawer.classList.contains("is-open")) closeLayer(drawer);
    else if (mnav.classList.contains("is-open")) closeLayer(mnav);
    else if (search.classList.contains("is-open")) closeLayer(search);
    else if (mega.classList.contains("is-open")) setMega(false);
  });
  /* keep Tab inside open dialog */
  addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const layer = [drawer, search, mnav].find(l => l.classList.contains("is-open")); if (!layer) return;
    const f = $$("a[href],button:not([disabled]),input", layer).filter(x => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  /* ---------- search ---------- */
  function runSearch() {
    const q = $("#search-input").value.trim().toLowerCase();
    const list = q ? O.PRODUCTS.filter(p => (p.name + " " + p.material + " " + p.col + " " + O.CATS[p.cat]).toLowerCase().includes(q)) : O.PRODUCTS.filter(p => p.badge);
    $("#search-count").textContent = q ? `${list.length} ${list.length === 1 ? "piece" : "pieces"} for “${q}”` : "Suggested pieces";
    $("#search-results").innerHTML = list.length ? list.slice(0, 8).map(p => O.card(p)).join("") : `<p class="search__empty">No pieces match. Try “velvet”, “walnut” or “table”.</p>`;
  }
  $("#search-input").addEventListener("input", runSearch); runSearch();

  /* ---------- saved ---------- */
  function toggleSave(btn) {
    const id = btn.dataset.save; let s = store.get("ombra-saved", []);
    s = s.includes(id) ? s.filter(x => x !== id) : [...s, id]; store.set("ombra-saved", s);
    $$(`[data-save="${id}"]`).forEach(b => b.setAttribute("aria-pressed", s.includes(id)));
    updateCounts();
  }

  /* ---------- bag ---------- */
  const bag = { get: () => store.get("ombra-bag", []), set: (v) => { store.set("ombra-bag", v); updateCounts(true); } };
  O.bag = bag;
  O.addToBag = function (item) {
    const b = bag.get(); const k = item.id + "|" + item.variant;
    const ex = b.find(x => x.id + "|" + x.variant === k);
    if (ex) ex.qty += 1; else b.push(Object.assign({ qty: 1 }, item));
    bag.set(b); toast(`${item.name} added to your bag`);
  };
  function updateCounts(bump) {
    const n = bag.get().reduce((a, x) => a + x.qty, 0);
    $$("[data-bag]").forEach(b => b.classList.toggle("has-items", n > 0));
    $$(".bag-count").forEach(el => { el.textContent = n; if (bump && !reduce) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); } });
    $$(".saved-count").forEach(el => el.textContent = store.get("ombra-saved", []).length);
  }
  O.updateCounts = updateCounts;
  function renderBag() {
    const b = bag.get(), list = $("#drawer-list");
    $("#drawer-foot").style.display = b.length ? "" : "none";
    if (!b.length) { list.innerHTML = `<div class="drawer__empty"><p class="t-m">Your bag is empty.</p><p class="mute">Every piece is made for you, so take your time.</p><a class="more" href="shop.html">Explore the pieces <i></i></a></div>`; return; }
    list.innerHTML = b.map((x, i) => `
      <div class="line">
        <div class="line__img">${x.img ? `<img src="${x.img}" alt="">` : ""}</div>
        <div><p class="line__name">${x.name}</p><p class="line__variant">${x.variant}</p>
          <div class="qty"><button type="button" data-qty="${i}" data-d="-1" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button type="button" data-qty="${i}" data-d="1" aria-label="Increase quantity">+</button></div></div>
        <div class="line__right"><span>${O.fmt(x.price * x.qty)}</span><button type="button" class="line__remove" data-rm="${i}">Remove</button></div>
      </div>`).join("");
    $("#drawer-total").textContent = O.fmt(b.reduce((a, x) => a + x.price * x.qty, 0));
  }
  O.renderBag = renderBag;
  $("#drawer-list").addEventListener("click", (e) => {
    const q = e.target.closest("[data-qty]"), r = e.target.closest("[data-rm]"); const b = bag.get();
    if (q) { const it = b[+q.dataset.qty]; it.qty = Math.max(1, it.qty + +q.dataset.d); }
    else if (r) b.splice(+r.dataset.rm, 1); else return;
    bag.set(b); renderBag(); document.dispatchEvent(new Event("bag:change"));
  });
  let toastT;
  function toast(msg) {
    const t = $("#toast"); $("#toast-text").textContent = msg; t.classList.add("is-on");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("is-on"), 3200);
  }
  O.toast = toast;
  updateCounts();

  /* ---------- newsletter ---------- */
  $$(".nform").forEach(f => f.addEventListener("submit", (e) => {
    e.preventDefault(); const i = $("input", f), s = $("small", f);
    if (!i.value.includes("@")) { s.textContent = "Please enter a valid email address."; i.focus(); return; }
    s.innerHTML = '<span class="ok">Grazie. The next letter is on its way to you.</span>'; i.value = "";
  }));

  /* ---------- segmented controls ---------- */
  O.seg = function (root, onChange) {
    const ind = $(".seg__ind", root), btns = $$("button", root);
    const place = (b) => { ind.style.width = b.offsetWidth + "px"; ind.style.transform = `translateX(${b.offsetLeft}px)`; };
    btns.forEach(b => b.addEventListener("click", () => { btns.forEach(x => x.setAttribute("aria-pressed", x === b)); place(b); onChange && onChange(b.dataset.v, b); }));
    const on = btns.find(b => b.getAttribute("aria-pressed") === "true") || btns[0];
    requestAnimationFrame(() => { ind.style.transition = "none"; place(on); requestAnimationFrame(() => ind.style.transition = ""); });
  };

  /* ---------- animated number ---------- */
  O.countTo = function (el, to, fmt = O.fmt) {
    const from = el.dataset.v !== undefined && el.dataset.v !== "" ? +el.dataset.v : to; el.dataset.v = to;
    if (reduce || from === to || document.documentElement.classList.contains("static")) { el.textContent = fmt(to); return; }
    const t0 = performance.now(), d = 450;
    const step = (t) => { const k = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - k, 4);
      const v = from + (to - from) * e; el.textContent = fmt(Math.abs(to) >= 1000 ? Math.round(v / 10) * 10 : Math.round(v)); if (k < 1) requestAnimationFrame(step); else el.textContent = fmt(to); };
    requestAnimationFrame(step);
  };

  /* ---------- reveals ---------- */
  O.observe = function (root = document) {
    const els = $$("[data-reveal]:not(.is-in)", root);
    if (document.documentElement.classList.contains("static") || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("is-in")); return; }
    /* clip-path hides an element from IntersectionObserver, so clipped reveals watch their parent */
    const map = new Map();
    const io = new IntersectionObserver((ents) => ents.forEach(en => { if (!en.isIntersecting) return;
      (map.get(en.target) || []).forEach(x => x.classList.add("is-in")); map.delete(en.target); io.unobserve(en.target); }), { rootMargin: "0px 0px -60px 0px", threshold: 0 });
    els.forEach(e => { const t = e.dataset.reveal === "clip" ? e.parentElement : e; if (!map.has(t)) { map.set(t, []); io.observe(t); } map.get(t).push(e); });
  };

  /* ---------- page transitions: a shadow passes over the screen ---------- */
  const isStatic = document.documentElement.classList.contains("static");
  const veil = document.createElement("div"); veil.className = "veil"; veil.setAttribute("aria-hidden", "true");
  document.body.appendChild(veil);
  const ready = () => requestAnimationFrame(() => document.body.classList.add("is-ready"));
  let came = false; try { came = sessionStorage.getItem("ombra-veil") === "1"; sessionStorage.removeItem("ombra-veil"); } catch (e) {}
  if (came && !reduce && !isStatic) {
    veil.classList.add("no-anim", "is-cover");
    requestAnimationFrame(() => requestAnimationFrame(() => { veil.classList.remove("no-anim"); veil.classList.add("is-out"); }));
    veil.addEventListener("transitionend", function reset(e) { if (!veil.classList.contains("is-out")) return; veil.classList.add("no-anim"); veil.classList.remove("is-cover", "is-out"); }, { once: false });
  }
  addEventListener("pageshow", (e) => { document.body.classList.remove("is-leaving"); if (e.persisted) { veil.classList.add("no-anim"); veil.classList.remove("is-cover", "is-out"); } ready(); });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute("download")) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || /^https?:/.test(href)) return;
    const url = new URL(href, location.href);
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
    e.preventDefault();
    if (reduce || isStatic) { location.href = url.href; return; }
    try { sessionStorage.setItem("ombra-veil", "1"); } catch (err) {}
    veil.classList.remove("no-anim", "is-out"); void veil.offsetWidth; veil.classList.add("is-cover");
    setTimeout(() => { location.href = url.href; }, 480);
  });

  /* ---------- the point: every headline ends like the logo ---------- */
  O.dots = (root = document) => root.querySelectorAll("h1, h2, .t-xl, .t-l, .col-row__name, .next__name, .chero__name").forEach(h => {
    if (h.dataset.dot || h.closest(".hero, .stamp, .mega, .drawer, .search, .blk__head") || h.classList.contains("t-s") || h.closest(".footer")) return;
    const w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let last = null; while (w.nextNode()) if (w.currentNode.nodeValue.trim()) last = w.currentNode;
    if (!last) return; h.dataset.dot = "1";
    const t = last.nodeValue.replace(/\s+$/, ""), end = t.slice(-1);
    if (/[?!”"]/.test(end)) return;
    last.nodeValue = end === "." ? t.slice(0, -1) : t;
    const d = document.createElement("span"); d.className = "dot"; d.setAttribute("aria-hidden", "true"); d.textContent = ".";
    last.parentNode.insertBefore(d, last.nextSibling);
  });
  addEventListener("load", () => O.dots());


  /* ---------- keep the furniture in frame ----------
     each scene photo knows where its piece sits (x0, x1, y0, y1 as fractions);
     the crop is aimed at that box whatever the frame's shape */
  const SAFE = {
    "lava-interior.jpg": [.22, .83, .45, .76], "lava-hero.jpg": [.05, .96, .3, .86],
    "collection-lava.jpg": [.2, .8, .5, .92], "collection-notte.jpg": [.18, .61, .45, .95],
    "collection-marmo.jpg": [.32, .69, .4, .92], "collection-velluto.jpg": [.06, .94, .35, .92],
    "atelier-workshop-v2.jpg": [.1, .92, .38, .88],
    "showroom-brera.jpg": [.03, .76, .48, .86], "showroom-paris.jpg": [.1, .76, .4, .95],
    "product-lava-armchair-room.jpg": [.17, .56, .4, .8], "product-lava-corner-room.jpg": [.28, .69, .5, .76],
    "product-lava-pouf-room.jpg": [.2, .56, .45, .92], "product-marmo-armchair-room.jpg": [.23, .74, .3, .78],
    "product-marmo-console-room.jpg": [.23, .67, .5, .85], "product-marmo-pouf-room.jpg": [.24, .67, .38, .82],
    "product-marmo-table-room.jpg": [.22, .76, .45, .78], "product-notte-chest-room.jpg": [.38, .85, .42, .8],
    "product-notte-lounge-room.jpg": [.2, .68, .35, .86], "product-notte-side-table-room.jpg": [.1, .62, .22, .88],
    "product-notte-sofa-room.jpg": [.3, .69, .5, .78], "product-velluto-cabinet-room.jpg": [.36, .63, .2, .88],
    "product-velluto-chair-room.jpg": [.2, .61, .3, .9], "product-velluto-sideboard-room.jpg": [.3, .69, .5, .76],
    "product-velluto-stool-room.jpg": [.37, .76, .3, .95]
  };
  const aim = (i) => {
    const b = SAFE[(i.getAttribute("src") || "").split("/").pop()];
    if (!b || !i.naturalWidth || !i.offsetWidth || getComputedStyle(i).objectFit !== "cover") return;
    if (i.closest(".col-row:not(.is-open)") && innerWidth > 860) { i.style.objectPosition = ""; return; } /* closed rows are a deliberate sliver */
    const w = i.offsetWidth, h = i.offsetHeight, s = Math.max(w / i.naturalWidth, h / i.naturalHeight);
    const vw = w / (i.naturalWidth * s), vh = h / (i.naturalHeight * s);
    const at = (a, c, v) => v >= .999 ? 50 : Math.min(Math.max((a + c) / 2 - v / 2, 0), 1 - v) / (1 - v) * 100;
    i.style.objectPosition = at(b[0], b[1], vw).toFixed(1) + "% " + at(b[2], b[3], vh).toFixed(1) + "%";
    i.dataset.fit = (b[1] - b[0] <= vw + .01 && b[3] - b[2] <= vh + .01) ? "ok" : "tight";
  };
  const ro = "ResizeObserver" in window ? new ResizeObserver(es => es.forEach(e => aim(e.target))) : null;
  const watch = (i) => { if (i.tagName !== "IMG" || i.dataset.aim || !SAFE[(i.getAttribute("src") || "").split("/").pop()]) return; i.dataset.aim = 1; ro && ro.observe(i); aim(i); };
  document.addEventListener("load", e => { if (e.target.tagName === "IMG") { delete e.target.dataset.aim; watch(e.target); aim(e.target); } }, true);
  O.aim = () => $$("img").forEach(i => { watch(i); aim(i); });
  addEventListener("load", O.aim);

  /* ---------- the monogram as favicon ---------- */
  const fav = document.createElement("link"); fav.rel = "icon";
  fav.href = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#141414"/><text x="27" y="44" text-anchor="middle" font-family="Georgia,serif" font-size="42" fill="#fff">o</text><circle cx="47" cy="41" r="5" fill="#E8742A"/></svg>');
  document.head.appendChild(fav);


  /* form hygiene: every control gets a name, emails skip spellcheck */
  const tidy = () => $$("input,select,textarea").forEach(i => { if (!i.name && i.id) i.name = i.id; if (i.type === "email") i.spellcheck = false; });
  tidy(); document.addEventListener("DOMContentLoaded", tidy);
  document.addEventListener("DOMContentLoaded", () => { O.observe(); ready(); });
  if (document.readyState !== "loading") { O.observe(); ready(); }
})();
