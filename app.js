/* KŌR — Specialty Coffee Roasters SPA (Idealist-inspired v6 + Our Story) */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = (n) => "€" + n.toFixed(2);
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* =======================================================
     MEDIA — 21 unique product packshots + Story photo
     ======================================================= */
  const IMG = {
    story: "assets/hero.jpg",

    // Coffee (5)
    cEth: "assets/pack-coffee-ethiopia.jpg",
    cKen: "assets/pack-coffee-kenya.jpg",
    cCol: "assets/pack-coffee-colombia.jpg",
    cEsp: "assets/pack-coffee-espresso.jpg",
    cPan: "assets/pack-coffee-panama.jpg",

    // Drips (4)
    rEth: "assets/pack-drip-ethiopia.jpg",
    rKen: "assets/pack-drip-kenya.jpg",
    rDis: "assets/pack-drip-discovery.jpg",
    rGft: "assets/pack-drip-gift.jpg",

    // Drinks (6)
    dEsp: "assets/pack-drink-espresso.jpg",
    dFw: "assets/pack-drink-flatwhite.jpg",
    dFlt: "assets/pack-drink-filter.jpg",
    dIce: "assets/pack-drink-iced.jpg",
    dTon: "assets/pack-drink-tonic.jpg",
    dMat: "assets/pack-drink-matcha.jpg",

    // Food (6)
    fPlt: "assets/pack-food-plate.jpg",
    fGrn: "assets/pack-food-granola.jpg",
    fTst: "assets/pack-food-toast.jpg",
    fSlm: "assets/pack-food-salmon.jpg",
    fCrs: "assets/pack-food-croissant.jpg",
    fChs: "assets/pack-food-cheesecake.jpg",
  };

  /* =======================================================
     HERO SLIDES (3 product-led slides)
     ======================================================= */
  const SLIDES = [
    {
      badge: "Small-batch roastery",
      title: "Specialty Coffee Roastery",
      lede: "Single-origin lots roasted every Tuesday in 15 kg batches. Whole bean or ground to order for your brewer.",
      cta: { href: "#/coffee", label: "Order Coffee ›" },
      img: IMG.cEth,
      alt: "KŌR specialty coffee bag — Ethiopia Worka Sakaro",
    },
    {
      badge: "Brew anywhere",
      title: "Drip Coffee in 3 Minutes",
      lede: "12 g of freshly ground specialty coffee sealed in nitrogen-flushed filter sachets. Just add hot water.",
      cta: { href: "#/drips", label: "Order Drips ›" },
      img: IMG.rDis,
      alt: "KŌR Discovery Box specialty drip coffee",
    },
    {
      badge: "Fresh daily",
      title: "Cold Drinks & Morning Bakery",
      lede: "Espresso tonic, ceremonial Uji matcha, laminated pastries and balanced breakfast plates.",
      cta: { href: "#/drinks", label: "Explore Drinks ›" },
      img: IMG.dTon,
      alt: "KŌR Espresso Tonic cold drink",
    },
  ];

  /* =======================================================
     CATEGORIES & PRODUCTS (21 unique items)
     ======================================================= */
  const CATS = {
    coffee: {
      title: "Coffee", card: "Coffee", img: IMG.cEth,
      short: "Single-origin filter lots, house espresso blends and limited micro-lots.",
      lede: "Whole bean or ground to order. Roasted every Tuesday, shipped within 48 h.",
      subs: [["all", "All"], ["light", "Light Roast"], ["espresso", "Espresso"], ["limited", "Limited"]],
    },
    drips: {
      title: "Drips", card: "Drips", img: IMG.rDis,
      short: "Single sachets and tasting boxes for filter coffee at home or on the road.",
      lede: "Pour-over in a sachet. 12 g of coffee, 180 ml water at 93°C, three minutes.",
      subs: [["all", "All"], ["single", "Single Origin"], ["boxes", "Boxes"]],
    },
    drinks: {
      title: "Drinks", card: "Drinks", img: IMG.dEsp,
      short: "Espresso classics, V60 filter, iced lattes, espresso tonic and Uji matcha.",
      lede: "Prepared fresh with our current seasonal roasts and organic milk options.",
      subs: [["all", "All"], ["espresso", "Espresso"], ["filter", "Filter"], ["iced", "Iced & Tea"]],
    },
    food: {
      title: "Food", card: "Food", img: IMG.fPlt,
      short: "Breakfast plates, sourdough toasts, granola bowls and morning pastry.",
      lede: "Prepared fresh each morning with seasonal ingredients and house-baked pastry.",
      subs: [["all", "All"], ["breakfast", "Breakfast"], ["toasts", "Toasts"], ["pastry", "Pastry"]],
    },
  };

  const OPT = {
    grind: { name: "Grind", choices: [["Whole Bean", 0], ["Espresso", 0], ["Filter", 0]] },
    weight: { name: "Weight", choices: [["250 G", 0, 1], ["1 KG", 0, 3.5]] },
    milk: { name: "Milk", choices: [["Whole", 0], ["Oat", 0.4], ["Lactose-free", 0.3]] },
    cup: { name: "Size", choices: [["Regular", 0], ["Large", 0.6]] },
    shot: { name: "Shot", choices: [["Single", 0], ["Double", 0.8]] },
    lot: { name: "Lot", choices: [["Worka Sakaro", 0], ["Nyeri AA", 0], ["El Paraíso", 2]] },
    bread: { name: "Bread", choices: [["Sourdough", 0], ["Rye", 0], ["Gluten-free", 1.5]] },
    extra: { name: "Add", choices: [["Nothing", 0], ["Extra egg", 2], ["Avocado", 2.5]] },
    pack: { name: "Pack", choices: [["Single", 0, 1], ["Pack of 5", 0, 4.5]] },
  };

  const P = (id, cat, sub, name, desc, size, price, img, opts = [], tag = "", specs = []) =>
    ({ id, cat, sub, name, desc, size, price, img, opts, tag, specs });

  const PRODUCTS = [
    // Coffee (5)
    P("eth-worka", "coffee", "light", "Ethiopia — Worka Sakaro", "Bergamot, white peach, jasmine.", "250 G", 16.5, IMG.cEth, ["grind", "weight"], "Bestseller",
      [["Process", "Washed"], ["Altitude", "2,100 M"], ["Varietal", "Heirloom"], ["Roast", "Light"]]),
    P("ken-nyeri", "coffee", "light", "Kenya — Nyeri AA", "Blackcurrant, grapefruit, cane sugar.", "250 G", 17.0, IMG.cKen, ["grind", "weight"], "",
      [["Process", "Washed"], ["Altitude", "1,800 M"], ["Varietal", "SL28 · SL34"], ["Roast", "Light"]]),
    P("col-paraiso", "coffee", "limited", "Colombia — Finca El Paraíso", "Lychee, rose, strawberry.", "250 G", 24.0, IMG.cCol, ["grind", "weight"], "Limited",
      [["Process", "Thermal shock"], ["Altitude", "1,950 M"], ["Varietal", "Castillo"], ["Roast", "Light"]]),
    P("house-esp", "coffee", "espresso", "KŌR House Espresso", "Brazil & Ethiopia. Milk chocolate, hazelnut, cherry.", "250 G", 14.5, IMG.cEsp, ["grind", "weight"], "Bestseller",
      [["Process", "Natural · Washed"], ["Roast", "Medium"], ["Best for", "Milk drinks"]]),
    P("pan-gesha", "coffee", "limited", "Panama — Elida Gesha", "Jasmine, mandarin, honeysuckle.", "150 G", 38.0, IMG.cPan, ["grind"], "Limited",
      [["Process", "Natural"], ["Altitude", "1,800 M"], ["Varietal", "Gesha"], ["Roast", "Light"]]),

    // Drips (4)
    P("drip-eth", "drips", "single", "Ethiopia — Worka Drip", "Bergamot, white peach.", "1 × 12 G", 1.9, IMG.rEth, ["pack"]),
    P("drip-ken", "drips", "single", "Kenya — Nyeri Drip", "Blackcurrant, grapefruit.", "1 × 12 G", 1.9, IMG.rKen, ["pack"]),
    P("box-discovery", "drips", "boxes", "Discovery Box", "Ethiopia, Kenya and Rwanda.", "10 × 12 G", 18.0, IMG.rDis, [], "Bestseller"),
    P("box-gift", "drips", "boxes", "Gift Box", "Two boxes of our seasonal lots, tied in linen.", "20 × 12 G", 34.0, IMG.rGft),

    // Drinks (6)
    P("espresso", "drinks", "espresso", "Espresso", "House espresso or the guest single origin.", "30 ML", 3.2, IMG.dEsp, ["shot"]),
    P("flat-white", "drinks", "espresso", "Flat White", "Double ristretto, textured milk.", "180 ML", 4.3, IMG.dFw, ["milk", "cup"], "Bestseller"),
    P("v60", "drinks", "filter", "V60 Pour Over", "Brewed to order. Choose the lot.", "300 ML", 5.5, IMG.dFlt, ["lot"]),
    P("iced-latte", "drinks", "iced", "Iced Latte", "Double espresso, cold milk, ice.", "350 ML", 5.0, IMG.dIce, ["milk"]),
    P("esp-tonic", "drinks", "iced", "Espresso Tonic", "Single origin shot, tonic, orange peel.", "300 ML", 5.2, IMG.dTon, [], "New"),
    P("matcha", "drinks", "iced", "Uji Matcha Latte", "Ceremonial grade, whisked to order.", "300 ML", 5.2, IMG.dMat, ["milk"]),

    // Food (6)
    P("morning-plate", "food", "breakfast", "Morning Plate", "Rye, soft egg, pickles, cultured butter.", "320 G", 12.5, IMG.fPlt, ["extra"]),
    P("granola", "food", "breakfast", "House Granola Bowl", "Greek yoghurt, poached pear, buckwheat.", "280 G", 9.0, IMG.fGrn),
    P("scramble", "food", "toasts", "Soft Scramble on Sourdough", "Chives, sea salt, cultured butter.", "260 G", 11.0, IMG.fTst, ["bread", "extra"], "Bestseller"),
    P("salmon", "food", "toasts", "Smoked Salmon Brioche", "Crème fraîche, dill, pickled shallot.", "240 G", 13.5, IMG.fSlm),
    P("croissant", "food", "pastry", "Butter Croissant", "Laminated over three days.", "1 PC", 3.8, IMG.fCrs, [], "Bestseller"),
    P("cheesecake", "food", "pastry", "Basque Cheesecake", "Burnt top, soft centre.", "Slice", 6.5, IMG.fChs),
  ];
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const BESTSELLERS = ["eth-worka", "box-discovery", "flat-white", "croissant"];

  const BREW = {
    "eth-worka": {
      method: "V60 / Filter", dose: "15 g", water: "250 ml", temp: "93°C", time: "2:45", totalSec: 165,
      steps: [[0, "Bloom · 45 ml"], [45, "Pour to 150 ml"], [90, "Pour to 250 ml"], [165, "Drawdown done"]],
    },
    "ken-nyeri": {
      method: "V60 / Filter", dose: "15 g", water: "250 ml", temp: "93°C", time: "2:50", totalSec: 170,
      steps: [[0, "Bloom · 45 ml"], [45, "Pour to 160 ml"], [95, "Pour to 250 ml"], [170, "Drawdown done"]],
    },
    "col-paraiso": {
      method: "V60 / Filter", dose: "15 g", water: "240 ml", temp: "92°C", time: "2:35", totalSec: 155,
      steps: [[0, "Bloom · 40 ml"], [40, "Pour to 140 ml"], [85, "Pour to 240 ml"], [155, "Drawdown done"]],
    },
    "house-esp": {
      method: "Espresso", dose: "18 g", water: "38 g", temp: "93°C", time: "0:28", totalSec: 28,
      steps: [[0, "Pre-infusion"], [6, "Steady flow"], [28, "Stop at 38 g"]],
    },
    "pan-gesha": {
      method: "V60 / Filter", dose: "15 g", water: "250 ml", temp: "94°C", time: "2:55", totalSec: 175,
      steps: [[0, "Bloom · 50 ml"], [45, "Pour to 150 ml"], [100, "Pour to 250 ml"], [175, "Drawdown done"]],
    },
  };
  const DRIP_BREW = {
    method: "Drip bag", dose: "12 g", water: "180 ml", temp: "93°C", time: "3:00", totalSec: 180,
    steps: [[0, "Wet grounds · 30 ml"], [30, "Pour to 100 ml"], [90, "Pour to 180 ml"], [180, "Remove drip bag"]],
  };
  const brewFor = (p) => BREW[p.id] || (p.cat === "drips" ? DRIP_BREW : null);

  // Tasting profile: [Acidity, Sweetness, Body] out of 5
  const TASTE = {
    "eth-worka": [4, 4, 2],
    "ken-nyeri": [5, 4, 3],
    "col-paraiso": [4, 5, 3],
    "house-esp": [2, 4, 5],
    "pan-gesha": [5, 5, 2],
    "drip-eth": [4, 4, 2],
    "drip-ken": [5, 4, 3],
    "box-discovery": [4, 4, 3],
    "box-gift": [4, 5, 3],
  };

  function relatedFor(p) {
    const same = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id);
    const other = PRODUCTS.filter((x) => x.cat !== p.cat);
    return [...same.slice(0, 2), ...other].slice(0, 3);
  }

  /* =======================================================
     COFFEE FINDER (3-click matcher on Home)
     ======================================================= */
  let finder = { method: "filter", profile: "fruity" };
  function finderMatches() {
    const { method, profile } = finder;
    if (method === "drip") {
      if (profile === "rare") return [byId["box-gift"], byId["box-discovery"]];
      if (profile === "sweet") return [byId["box-discovery"], byId["drip-eth"]];
      return [byId["drip-eth"], byId["drip-ken"]];
    }
    if (method === "espresso" || method === "milk") {
      if (profile === "fruity") return [byId["ken-nyeri"], byId["house-esp"]];
      if (profile === "rare") return [byId["col-paraiso"], byId["house-esp"]];
      return [byId["house-esp"], byId["eth-worka"]];
    }
    // filter
    if (profile === "rare") return [byId["pan-gesha"], byId["col-paraiso"]];
    if (profile === "sweet") return [byId["col-paraiso"], byId["eth-worka"]];
    return [byId["eth-worka"], byId["ken-nyeri"]];
  }

  function finderCardsHTML() {
    return finderMatches().map((p) => `
      <article class="fcard">
        <button type="button" class="fcard__media" data-qv="${p.id}" aria-label="Quick view: ${esc(p.name)}">
          <div class="ph"><img src="${p.img}" alt="${esc(p.name)}" loading="lazy" /></div>
        </button>
        <div class="fcard__body">
          <span class="label label--muted" style="font-size:10px">${CATS[p.cat].title} · ${subLabel(p)}</span>
          <button type="button" class="fcard__name" data-qv="${p.id}">${esc(p.name)}</button>
          <p class="fcard__desc">${esc(p.desc)}</p>
        </div>
        <div class="fcard__foot">
          <span class="price">${money(p.price)}</span>
          <button type="button" class="card__add" data-add="${p.id}">+ Add</button>
        </div>
      </article>`).join("");
  }

  function renderFinderResults() {
    const box = $("[data-finder-cards]");
    if (box) box.innerHTML = finderCardsHTML();
  }

  /* =======================================================
     SAVED (localStorage)
     ======================================================= */
  const SAVED_KEY = "kor-saved-v1";
  let saved = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(SAVED_KEY));
    if (Array.isArray(raw)) raw.forEach((id) => { if (byId[id]) saved.add(id); });
  } catch { saved = new Set(); }

  /* =======================================================
     RECENTLY VIEWED (localStorage, last 4 items)
     ======================================================= */
  const RECENT_KEY = "kor-recent-v1";
  let recent = [];
  try {
    const raw = JSON.parse(localStorage.getItem(RECENT_KEY));
    if (Array.isArray(raw)) recent = raw.filter((id) => byId[id]).slice(0, 4);
  } catch { recent = []; }

  function pushRecent(id) {
    if (!byId[id]) return;
    recent = [id, ...recent.filter((x) => x !== id)].slice(0, 4);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(recent)); } catch { /* ignore */ }
    refreshRecentUI();
    if (!Object.keys(bag).length) renderBag();
  }

  function clearRecent() {
    recent = [];
    try { localStorage.removeItem(RECENT_KEY); } catch { /* ignore */ }
    refreshRecentUI();
    renderBag();
  }

  function recentStripHTML() {
    if (!recent.length) return "";
    return `
      <section class="recent" data-recent-strip>
        <div class="recent__head">
          <h2 class="section-title">Recently viewed</h2>
          <button type="button" class="link label label--muted" data-clear-recent>Clear history</button>
        </div>
        <div class="recent__grid">${recent.map((id) => cardHTML(byId[id], true)).join("")}</div>
      </section>`;
  }

  function refreshRecentUI() {
    const slot = $("[data-recent-slot]");
    if (slot) slot.innerHTML = recentStripHTML();
  }

  function persistSaved() {
    try { localStorage.setItem(SAVED_KEY, JSON.stringify([...saved])); } catch { /* ignore */ }
    $$("[data-saved-count]").forEach((el) => {
      el.textContent = saved.size;
      el.hidden = saved.size === 0;
    });
  }

  function toggleSaved(id) {
    if (!byId[id]) return;
    if (saved.has(id)) saved.delete(id); else saved.add(id);
    persistSaved();
    $$(`[data-save="${id}"]`).forEach((btn) => {
      const on = saved.has(id);
      btn.classList.toggle("is-saved", on);
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("aria-label", (on ? "Remove from saved: " : "Save: ") + byId[id].name);
    });
    if (cat) {
      const savedChip = $('[data-sub="saved"] sup');
      if (savedChip) savedChip.textContent = PRODUCTS.filter((p) => p.cat === cat.key && saved.has(p.id)).length;
      if (cat.sub === "saved") updateGrid();
    }
    if (currentRoute() === "saved") render();
  }

  const BOOKMARK_SVG = `<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h9v11.5L8 11l-4.5 3V2.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

  /* =======================================================
     PRICING / LABELS
     ======================================================= */
  const subLabel = (p) => (CATS[p.cat].subs.find((s) => s[0] === p.sub) || ["", ""])[1];
  const defaultSel = (p) => p.opts.map(() => 0);
  function unitPrice(p, sel) {
    let mult = 1, delta = 0;
    p.opts.forEach((k, i) => {
      const c = OPT[k].choices[sel[i] || 0];
      delta += c[1] || 0;
      mult *= c[2] || 1;
    });
    return Math.round((p.price * mult + delta) * 100) / 100;
  }
  const selText = (p, sel) => p.opts
    .map((k, i) => (k === "weight" || k === "pack" ? "" : OPT[k].choices[sel[i] || 0][0]))
    .filter(Boolean)
    .join(" · ");
  const sizeText = (p, sel) => {
    const wi = p.opts.indexOf("weight");
    if (wi > -1 && sel[wi] === 1) return "1 KG";
    const pi = p.opts.indexOf("pack");
    if (pi > -1 && sel[pi] === 1) return "5 × 12 G";
    return p.size;
  };

  /* =======================================================
     SHARED BLOCKS
     ======================================================= */
  function cardHTML(p, showCat = false) {
    const tag = p.tag ? `<span class="card__tag badge${p.tag === "Limited" || p.tag === "New" ? " badge--lime" : ""}">${p.tag}</span>` : "";
    const isSaved = saved.has(p.id);
    return `
      <article class="card">
        <div class="card__media-wrap">
          <button type="button" class="card__media" data-qv="${p.id}" aria-label="Quick view: ${esc(p.name)}">
            <div class="ph"><img src="${p.img}" alt="${esc(p.name)}" loading="lazy" /></div>
            ${tag}
            <span class="card__qv label">Quick view${p.opts.length ? " · Options" : ""}</span>
          </button>
          <button type="button" class="card__save${isSaved ? " is-saved" : ""}" data-save="${p.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? "Remove from saved: " : "Save: "}${esc(p.name)}">${BOOKMARK_SVG}</button>
        </div>
        <div class="card__body">
          <span class="card__cat label">${showCat ? CATS[p.cat].title + " · " : ""}${subLabel(p)}</span>
          <button type="button" class="card__name" data-qv="${p.id}">${esc(p.name)}</button>
          <p class="card__desc">${esc(p.desc)}</p>
        </div>
        <div class="card__foot">
          <div class="card__price"><span class="price">${money(p.price)}</span><span class="card__size label">${p.size}</span></div>
          <button type="button" class="card__add" data-add="${p.id}">+ Add</button>
        </div>
      </article>`;
  }

  function benefitsHTML() {
    const items = [
      {
        n: 1, title: "Selected",
        text: "Direct-trade green lots cupped blind from Ethiopia, Kenya, Colombia and Panama.",
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="12" cy="12" rx="6" ry="8.5" transform="rotate(-25 12 12)"/><path d="M9.5 4.8c2.5 3 2.5 11.4 5 14.4"/></svg>`,
      },
      {
        n: 2, title: "Roasted",
        text: "Small 15 kg drum batches profiled every Tuesday to highlight clean origin character.",
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3c2 3.5 5 5.5 5 10a5 5 0 1 1-10 0c0-2.5 1.2-4.6 2.6-6.3.4 1.6 1.2 2.3 2.4 2.3 0-2.4-.5-4.3 0-6z"/></svg>`,
      },
      {
        n: 3, title: "Prepared",
        text: "Packed whole bean, ground to order for your brewer, or sealed in 12 g drip sachets.",
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3.5C9 8 6.5 11 6.5 14.2a5.5 5.5 0 0 0 11 0C17.5 11 15 8 12 3.5z"/></svg>`,
      },
      {
        n: 4, title: "Checked",
        text: "Every roast batch is colour-checked and cupped by our Q-graders before dispatch.",
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 10h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-4z"/><path d="M16 11h2a2 2 0 0 1 0 4h-2"/><path d="M8 6.5c0-1 .8-1.5.8-2.5M12 6.5c0-1 .8-1.5.8-2.5"/></svg>`,
      },
    ];
    return `
      <div class="benefits">
        ${items.map((it) => `
          <div class="benefit">
            <span class="benefit__icon benefit__icon--${it.n}" aria-hidden="true">${it.svg}</span>
            <h3 class="benefit__title">${it.title}</h3>
            <p>${it.text}</p>
          </div>`).join("")}
      </div>`;
  }

  /* =======================================================
     SLIDER STATE
     ======================================================= */
  let slideIdx = 0;
  let slideTimer = null;

  function setSlide(n) {
    slideIdx = (n + SLIDES.length) % SLIDES.length;
    $$(".slide").forEach((el, i) => {
      const on = i === slideIdx;
      el.classList.toggle("is-active", on);
      el.setAttribute("aria-hidden", String(!on));
    });
    $$(".slider__dot").forEach((d, i) => {
      const on = i === slideIdx;
      d.classList.toggle("is-active", on);
      d.setAttribute("aria-selected", String(on));
    });
  }
  function startSlider() {
    stopSlider();
    if (!$(".slider")) return;
    slideTimer = setInterval(() => setSlide(slideIdx + 1), 6000);
  }
  function stopSlider() {
    if (slideTimer) { clearInterval(slideTimer); slideTimer = null; }
  }

  /* =======================================================
     PAGES
     ======================================================= */
  function pageHome() {
    const slidesHTML = SLIDES.map((s, i) => `
      <div class="slide${i === 0 ? " is-active" : ""}" aria-hidden="${i !== 0}">
        <div class="slide__copy">
          <span class="pill-lime">${s.badge}</span>
          ${i === 0 ? `<h1 class="h1">${s.title}</h1>` : `<h2 class="h1">${s.title}</h2>`}
          <p class="slide__lede">${s.lede}</p>
          <div class="slide__ctas">
            <a class="btn btn--outline-white" href="${s.cta.href}">${s.cta.label}</a>
          </div>
        </div>
        <div class="slide__media">
          <div class="slide__stage"><img src="${s.img}" alt="${esc(s.alt)}" /></div>
        </div>
      </div>`).join("");

    const dotsHTML = SLIDES.map((s, i) =>
      `<button type="button" class="slider__dot${i === 0 ? " is-active" : ""}" data-slide="${i}" role="tab" aria-selected="${i === 0}" aria-label="Slide ${i + 1}: ${esc(s.title)}"></button>`
    ).join("");

    const catsHTML = ["coffee", "drips", "drinks", "food"].map((key) => {
      const c = CATS[key];
      const n = PRODUCTS.filter((p) => p.cat === key).length;
      return `
        <a class="cat" href="#/${key}">
          <div class="cat__title">${c.card}</div>
          <p class="cat__desc">${c.short}</p>
          <div class="ph"><img src="${c.img}" alt="${c.card}" loading="lazy" /></div>
          <div class="cat__foot">
            <span class="label label--muted">${pad(n)} items</span>
            <span class="cat__cta">Shop <span class="cat__arrow" aria-hidden="true">›</span></span>
          </div>
        </a>`;
    }).join("");

    return `
      <div class="wrap">
        <section class="slider" aria-roledescription="carousel" aria-label="Featured" data-slider>
          <div class="slider__track">${slidesHTML}</div>
          <div class="slider__controls">
            <div class="slider__dots" role="tablist" aria-label="Slides">${dotsHTML}</div>
            <div class="slider__arrows">
              <button type="button" class="slider__btn" data-slide-prev aria-label="Previous slide">‹</button>
              <button type="button" class="slider__btn" data-slide-next aria-label="Next slide">›</button>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="section__head">
            <h2 class="section-title">Crafted uniquely for you</h2>
            <a class="link label" href="#/coffee">All products ›</a>
          </div>
          <div class="cats">${catsHTML}</div>
        </section>

        <section class="section" id="story">
          <div class="story-split">
            <div class="story-split__copy">
              <span class="pill-lime">Our Story</span>
              <h2 class="story-split__headline">KŌR Coffee Roasters — a full-cycle specialty roastery developing modern coffee culture since 2019.</h2>
              <p class="story-split__text">We source traceable micro-lots directly from small farms, roast every Tuesday in 15 kg batches, and pack beans and nitrogen-flushed drip bags within 24 hours so specialty coffee is effortless at home, at work, or on the road.</p>
              <a class="btn btn--primary" href="#/story">Learn more ›</a>
            </div>
            <div class="story-split__media">
              <img src="${IMG.story}" alt="KŌR roastery and coffee craft" loading="lazy" />
            </div>
          </div>
        </section>

        <section class="section">
          <div class="section__head">
            <h2 class="section-title">Bestsellers</h2>
            <a class="link label" href="#/coffee">Shop coffee ›</a>
          </div>
          <div class="grid">${BESTSELLERS.map((id) => cardHTML(byId[id], true)).join("")}</div>
        </section>

        <section class="section">
          <div class="finder" data-finder>
            <div class="finder__left">
              <span class="pill-lime" style="align-self:flex-start">Coffee Finder</span>
              <h2 class="section-title">Find your coffee in 2 clicks</h2>
              <p class="finder__lede">Pick how you brew and the flavour direction you enjoy — we'll match two fresh roasts.</p>

              <div class="finder__group">
                <span class="label">01 / How do you brew?</span>
                <div class="finder__pills">
                  ${[["filter", "Pour Over / Filter"], ["espresso", "Espresso"], ["milk", "Milk Drinks"], ["drip", "Drip Bag"]].map(([id, lbl]) =>
                    `<button type="button" class="fpill${finder.method === id ? " is-active" : ""}" data-f-method="${id}">${lbl}</button>`
                  ).join("")}
                </div>
              </div>

              <div class="finder__group">
                <span class="label">02 / Flavour profile</span>
                <div class="finder__pills">
                  ${[["fruity", "Fruity & Floral"], ["sweet", "Sweet & Balanced"], ["rare", "Exotic & Limited"]].map(([id, lbl]) =>
                    `<button type="button" class="fpill${finder.profile === id ? " is-active" : ""}" data-f-profile="${id}">${lbl}</button>`
                  ).join("")}
                </div>
              </div>
            </div>

            <div class="finder__right">
              <div class="finder__right-head">
                <span class="label">Recommended for you</span>
                <a class="link label" style="color:rgba(243,240,234,0.75)" href="#/coffee">Browse all ›</a>
              </div>
              <div class="finder__cards" data-finder-cards>${finderCardsHTML()}</div>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="section__head">
            <h2 class="section-title">Great coffee, for great people</h2>
          </div>
          ${benefitsHTML()}
        </section>

        <div data-recent-slot>${recentStripHTML()}</div>
      </div>`;
  }

  /* ---------- Info / FAQ / Guides pages ---------- */
  const INFO_PAGES = {
    shipping: {
      title: "Shipping & Payment",
      lede: "Freshly roasted every Tuesday and dispatched across Europe within 48 hours.",
      cards: [
        ["Standard EU Shipping", "€5.90 flat rate across the EU (2–3 business days). Automatically free on orders over €60."],
        ["Express 24 h Delivery", "€9.90 tracked express courier for next-day delivery in major European cities."],
        ["Roast & Dispatch Schedule", "We roast every Tuesday on our 15 kg drum. Orders placed by Monday 20:00 ship Wednesday morning."],
        ["Payment Methods", "We accept Visa, Mastercard, Apple Pay and iDEAL. All prices include VAT."],
      ],
    },
    returns: {
      title: "Returns & Exchanges",
      lede: "Simple, fair returns for any damaged, incorrect or unopened items.",
      cards: [
        ["14-Day Return Window", "Unopened coffee bags and drip boxes can be returned within 14 days of delivery for a full refund."],
        ["Damaged or Wrong Order", "Email shop@kor.coffee with your KR-ORD number within 48 hours — we replace it at our cost immediately."],
        ["Freshness Guarantee", "Every bag is stamped with its roast date. If a shipment arrives delayed or damaged, we send a fresh batch."],
        ["Refund Timing", "Refunds are processed back to your original payment method within 3–5 business days."],
      ],
    },
    promo: {
      title: "Promo Code Terms",
      lede: "How KŌR discount codes work at checkout.",
      cards: [
        ["Welcome Code — KOR10", "Use code KOR10 in the Bag drawer for 10% off your order. Applies to all beans, drips, drinks and food."],
        ["Combining Discounts", "One promo code can be applied per order. Free shipping over €60 is calculated on your order subtotal."],
        ["Validity", "Promo codes are entered in the Bag before proceeding to Delivery details and appear on your order receipt."],
        ["Need Help?", "If a valid code does not apply, write to shop@kor.coffee and we will adjust your order manually."],
      ],
    },
    privacy: {
      title: "Privacy Policy",
      lede: "We collect only what is needed to roast, pack and deliver your order.",
      cards: [
        ["Order Information", "Your name, email and shipping address are used solely for order fulfilment and delivery updates."],
        ["Local Browser Storage", "Your bag, saved bookmarks, promo code and recently viewed items are stored locally in your browser."],
        ["No Third-Party Selling", "We never sell or rent customer data to third-party brokers or advertising networks."],
        ["Data Requests", "Contact shop@kor.coffee anytime to export or delete your customer record."],
      ],
    },
    contacts: {
      title: "Contacts",
      lede: "Questions about an order, wholesale lots or grind recommendations — reach us directly.",
      cards: [
        ["Online Store Support", "Email: shop@kor.coffee · Mon–Fri, 09:00—18:00 CET. Average reply time under 4 hours."],
        ["Wholesale & Offices", "Need recurring 1 kg espresso bags or office drip boxes? Mention your weekly volume in your email."],
        ["Roastery Dispatch", "KŌR Coffee Roasters B.V. · Roasted & packed weekly in small batches, shipped across the EU."],
        ["Social", "Follow harvest arrivals and roast logs on Instagram (@kor.roasters)."],
      ],
    },
  };

  const FAQ_ITEMS = [
    ["When do you roast and ship coffee?", "We roast every Tuesday in 15 kg batches. Orders placed before Monday 20:00 are packed and handed to the courier on Wednesday morning."],
    ["Should I choose Whole Bean or Ground?", "Whole Bean stays aromatic longest if you have a grinder at home. If not, select Espresso or Filter in Quick View and we grind immediately before sealing."],
    ["How do drip coffee bags work?", "Tear open the sachet, hook the paper ears onto your mug, pour 180 ml of 93°C water in three slow pours over 3 minutes, and remove the bag. Zero equipment needed."],
    ["How does free shipping work?", "Standard shipping is €5.90 across the EU and becomes free automatically once your subtotal reaches €60. Express 24 h shipping is €9.90."],
    ["How should I store my coffee beans?", "Keep beans in the original one-way valve bag, sealed tightly, away from direct sunlight and heat. Best enjoyed 5 to 45 days after the roast date."],
    ["Can I use a promo code on drip boxes?", "Yes — enter code KOR10 inside your Bag drawer for 10% off any combination of beans, drips, drinks and food."],
  ];

  function pageInfo(slug) {
    if (slug === "faq") {
      return `
        <div class="wrap">
          <nav class="crumbs label" aria-label="Breadcrumbs"><a href="#/">Home</a><span>/</span><span>FAQ</span></nav>
          <div class="cat-head">
            <div class="cat-head__title"><h1 class="h1">FAQ</h1><span class="label label--muted">${pad(FAQ_ITEMS.length)} questions</span></div>
            <p>Quick answers about roasting, grind sizes, drip bags and EU shipping.</p>
          </div>
          <div class="faq-list">
            ${FAQ_ITEMS.map(([q, a], i) => `<details class="faq-item"${i === 0 ? " open" : ""}><summary>${q}</summary><p>${a}</p></details>`).join("")}
          </div>
        </div>`;
    }
    const info = INFO_PAGES[slug] || INFO_PAGES.shipping;
    return `
      <div class="wrap">
        <nav class="crumbs label" aria-label="Breadcrumbs"><a href="#/">Home</a><span>/</span><span>${info.title}</span></nav>
        <div class="cat-head">
          <div class="cat-head__title"><h1 class="h1">${info.title}</h1></div>
          <p>${info.lede}</p>
        </div>
        <div class="info-body">
          ${info.cards.map(([h, p]) => `<article class="info-card"><h3>${h}</h3><p>${p}</p></article>`).join("")}
        </div>
      </div>`;
  }

  function pageGuides() {
    const guides = [
      {
        title: "V60 Pour Over", badge: "15 g · 250 ml · 93°C", prod: "eth-worka",
        steps: ["Rinse paper filter with hot water and add 15 g medium-fine coffee.", "0:00 — Pour 45 ml to saturate all grounds and let bloom for 45 s.", "0:45 — Pour steadily in concentric circles to 150 ml.", "1:30 — Final pour to 250 ml. Swirl gently; target drawdown 2:45."],
      },
      {
        title: "Specialty Drip Bag", badge: "12 g · 180 ml · 93°C", prod: "drip-eth",
        steps: ["Tear along the dotted line and hook the side ears onto your cup.", "0:00 — Pour 30 ml hot water to wet the coffee bed evenly.", "0:30 — Slowly fill to 100 ml without overflowing the filter.", "1:30 — Top up to 180 ml total. Remove bag at 3:00 and enjoy."],
      },
      {
        title: "House Espresso", badge: "18 g · 38 g · 93°C", prod: "house-esp",
        steps: ["Dose 18 g finely ground coffee into a dry, warm basket.", "Distribute evenly and tamp level with firm, consistent pressure.", "0:00–0:06 — Gentle pre-infusion until first drops appear.", "Stop the shot at 38 g yield around 27–30 seconds."],
      },
    ];
    return `
      <div class="wrap">
        <nav class="crumbs label" aria-label="Breadcrumbs"><a href="#/">Home</a><span>/</span><span>Brewing Guides</span></nav>
        <div class="cat-head">
          <div class="cat-head__title"><h1 class="h1">Brewing Guides</h1><span class="pill-lime">Live timer in Quick View</span></div>
          <p>Our baseline recipes for filter, drip bags and espresso. Open any lot to launch the interactive timer.</p>
        </div>
        <div class="guides-grid">
          ${guides.map((g) => `
            <article class="guide-card">
              <span class="label label--muted">${g.badge}</span>
              <h3>${g.title}</h3>
              <ol>${g.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
              <button type="button" class="btn btn--primary btn--sm" style="margin-top:auto" data-qv="${g.prod}">Open with timer ›</button>
            </article>`).join("")}
        </div>
      </div>`;
  }

  function pageStory() {
    const milestones = [
      ["2019", "First 5 kg Roaster", "Started with a single sample roaster, cupping seasonal Ethiopian and Kenyan washed lots for local subscribers."],
      ["2021", "Direct Farm Lots", "Established recurring harvest commitments with washing stations in Worka Sakaro, Nyeri and Cauca."],
      ["2023", "Specialty Drip Line", "Launched our nitrogen-flushed 12 g drip sachets so clean pour-over coffee travels anywhere without gear."],
      ["2026", "Full-Cycle Roastery", "Weekly 15 kg drum roasting, colour-checked batches, cold drinks and bakery shipped across Europe within 48 hours."],
    ].map(([yr, title, text]) => `
      <article class="milestone">
        <span class="milestone__year">${yr}</span>
        <h3 class="milestone__title">${title}</h3>
        <p>${text}</p>
      </article>`).join("");

    return `
      <div class="wrap">
        <nav class="crumbs label" aria-label="Breadcrumbs"><a href="#/">Home</a><span>/</span><span>Our Story</span></nav>
        <div class="cat-head">
          <div class="cat-head__title"><h1 class="h1">Our Story</h1><span class="pill-lime">Since 2019</span></div>
          <p>Full-cycle specialty coffee — from farm selection to weekly small-batch roasting.</p>
        </div>

        <section style="margin-top:32px">
          <div class="story-split">
            <div class="story-split__copy">
              <span class="pill-lime">Full-cycle craft</span>
              <h2 class="story-split__headline">Clean origin flavours, transparent sourcing, zero shortcuts.</h2>
              <p class="story-split__text">Every coffee on our shelf begins with blind green cupping. We roast light to medium-light on a 15 kg cast-iron drum to preserve natural sweetness, florals and acidity — never masking origin with dark roast bitterness.</p>
              <p class="story-split__text">Whether you brew V60 at home, pull espresso, or tear open a 12 g drip bag on a train, every lot is backed by our published brewing guide and roasted to order every Tuesday.</p>
            </div>
            <div class="story-split__media">
              <img src="${IMG.story}" alt="KŌR Coffee Roasters" />
            </div>
          </div>
        </section>

        <section class="section">
          <div class="section__head"><h2 class="section-title">Milestones</h2></div>
          <div class="timeline">${milestones}</div>
        </section>

        <section class="section">
          <div class="section__head"><h2 class="section-title">How we work</h2></div>
          ${benefitsHTML()}
        </section>

        <div class="story-cta">
          <div>
            <h2 class="section-title">Ready to brew?</h2>
            <p>Explore this week's fresh roasts and drip tasting boxes.</p>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap">
            <a class="btn btn--outline-white" href="#/coffee">Shop Coffee ›</a>
            <a class="btn btn--outline-white" href="#/drips">Shop Drips ›</a>
          </div>
        </div>
      </div>`;
  }

  function pageSaved() {
    const items = PRODUCTS.filter((p) => saved.has(p.id));
    return `
      <div class="wrap">
        <nav class="crumbs label" aria-label="Breadcrumbs"><a href="#/">Home</a><span>/</span><span>Saved</span></nav>
        <div class="cat-head">
          <div class="cat-head__title"><h1 class="h1">Saved</h1><span class="label label--muted">${pad(items.length)} ${items.length === 1 ? "item" : "items"}</span></div>
          <p>Your bookmarked coffee, drips, drinks and food.</p>
        </div>
        <div class="grid" style="margin-top:28px">
          ${items.length
            ? items.map((p) => cardHTML(p, true)).join("")
            : `<div class="empty">
                 <span class="h3">No saved items yet.</span>
                 <p class="muted">Tap the bookmark icon on any product to keep it here.</p>
                 <div class="drawer__links" style="margin-top:6px">${["coffee", "drips", "drinks", "food"].map((k) => `<a class="chip" href="#/${k}" style="display:inline-flex;align-items:center">${CATS[k].title}</a>`).join("")}</div>
               </div>`}
        </div>
      </div>`;
  }

  /* ---------- Catalog ---------- */
  let cat = null;

  function pageCatalog(key) {
    const c = CATS[key];
    const items = PRODUCTS.filter((p) => p.cat === key);
    const savedInCat = items.filter((p) => saved.has(p.id)).length;
    const chips = c.subs.map(([id, label]) => {
      const n = id === "all" ? items.length : items.filter((p) => p.sub === id).length;
      return `<button type="button" class="chip${id === "all" ? " is-active" : ""}" data-sub="${id}">${label}<sup>${n}</sup></button>`;
    }).join("") + `<button type="button" class="chip" data-sub="saved">Saved<sup>${savedInCat}</sup></button>`;

    return `
      <div class="wrap">
        <nav class="crumbs label" aria-label="Breadcrumbs"><a href="#/">Home</a><span>/</span><span>${c.title}</span></nav>
        <div class="cat-head">
          <div class="cat-head__title"><h1 class="h1">${c.title}</h1><span class="label label--muted" data-count></span></div>
          <p>${c.lede}</p>
        </div>
        <div class="toolbar">
          <div class="chips" role="tablist" aria-label="Filter">${chips}</div>
          <div class="toolbar__right">
            <label class="tfield tfield--search"><span class="label label--muted hide-sm">Find</span><input type="search" placeholder="Search ${c.title.toLowerCase()}" data-cat-search /></label>
            <label class="tfield"><span class="label label--muted hide-sm">Sort</span>
              <select data-sort>
                <option value="featured">Featured</option>
                <option value="asc">Price: low to high</option>
                <option value="desc">Price: high to low</option>
              </select>
            </label>
          </div>
        </div>
        <div class="grid" data-grid></div>
        <div data-recent-slot>${recentStripHTML()}</div>
      </div>`;
  }

  function updateGrid() {
    if (!cat) return;
    const q = cat.q.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (p.cat !== cat.key) return false;
      if (cat.sub === "all") return true;
      if (cat.sub === "saved") return saved.has(p.id);
      return p.sub === cat.sub;
    });
    if (q) list = list.filter((p) => [p.name, p.desc, subLabel(p), p.specs.map((s) => s[1]).join(" ")].join(" ").toLowerCase().includes(q));
    if (cat.sort === "asc") list = [...list].sort((a, b) => a.price - b.price);
    if (cat.sort === "desc") list = [...list].sort((a, b) => b.price - a.price);

    $("[data-count]").textContent = `${pad(list.length)} ${list.length === 1 ? "item" : "items"}`;
    const grid = $("[data-grid]");
    grid.innerHTML = list.length
      ? list.map((p) => cardHTML(p)).join("")
      : `<div class="empty">
           <span class="h3">${cat.sub === "saved" ? "No saved items in this category." : "Nothing found."}</span>
           <button type="button" class="btn btn--line btn--sm" data-clear-filters>Clear filters</button>
         </div>`;
  }

  /* =======================================================
     ROUTER
     ======================================================= */
  const app = $("#app");
  const fullRoute = () => location.hash.replace(/^#\/?/, "");
  const currentRoute = () => fullRoute().split(/[/?]/)[0];

  function render() {
    const full = fullRoute();
    const r = currentRoute();
    closeOverlays();
    stopSlider();
    cat = null;
    if (CATS[r]) {
      app.innerHTML = pageCatalog(r);
      cat = { key: r, sub: "all", sort: "featured", q: "" };
      updateGrid();
      document.title = `${CATS[r].title} — KŌR`;
    } else if (r === "story") {
      app.innerHTML = pageStory();
      document.title = "Our Story — KŌR";
    } else if (r === "guides") {
      app.innerHTML = pageGuides();
      document.title = "Brewing Guides — KŌR";
    } else if (r === "info") {
      const slug = full.split("/")[1] || "shipping";
      app.innerHTML = pageInfo(slug);
      document.title = `${(INFO_PAGES[slug]?.title || "FAQ")} — KŌR`;
    } else if (r === "saved") {
      app.innerHTML = pageSaved();
      document.title = "Saved — KŌR";
    } else {
      slideIdx = 0;
      app.innerHTML = pageHome();
      document.title = "KŌR — Specialty Coffee Roasters";
      const slider = $("[data-slider]");
      if (slider) {
        slider.addEventListener("mouseenter", stopSlider);
        slider.addEventListener("mouseleave", startSlider);
        let touchX = 0;
        slider.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; stopSlider(); }, { passive: true });
        slider.addEventListener("touchend", (e) => {
          const dx = e.changedTouches[0].clientX - touchX;
          if (Math.abs(dx) > 40) setSlide(slideIdx + (dx < 0 ? 1 : -1));
          startSlider();
        }, { passive: true });
        startSlider();
      }
    }
    app.classList.remove("page-enter");
    void app.offsetWidth;
    app.classList.add("page-enter");
    $$("[data-route]").forEach((a) => a.classList.toggle("is-active", a.dataset.route === r || a.dataset.route === full));
    const moreBtn = $("[data-toggle-more]");
    if (moreBtn) moreBtn.classList.toggle("is-active", r === "story" || r === "guides" || r === "info");
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", render);

  /* =======================================================
     BAG & CHECKOUT
     ======================================================= */
  const STORE_KEY = "kor-bag-v2";
  const SHIPPING = 5.9, FREE_OVER = 60;
  const PROMOS = { KOR10: { rate: 0.1, label: "KOR10 (−10%)" } };
  const PROMO_KEY = "kor-promo-v1";

  let bag = {};
  try { bag = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { bag = {}; }
  Object.keys(bag).forEach((k) => {
    const it = bag[k];
    if (!it || !byId[it.id] || !(it.qty > 0)) delete bag[k];
  });

  let promoCode = "";
  try {
    const savedPromo = localStorage.getItem(PROMO_KEY);
    if (savedPromo && PROMOS[savedPromo]) promoCode = savedPromo;
  } catch { promoCode = ""; }

  const bagEl = $("[data-bag]");
  const scrim = $("[data-scrim]");
  const listEl = $("[data-bag-list]");
  const bagFoot = $("[data-bag-foot]");
  const coForm = $("[data-checkout-form]");
  const orderEl = $("[data-order-confirm]");
  const shipBar = $("[data-ship-bar]");
  const promoForm = $("[data-promo-form]");
  const promoInput = $("[data-promo-input]");
  const promoApplied = $("[data-promo-applied]");
  const promoErr = $("[data-promo-err]");
  const coErr = $("[data-co-err]");
  let payMethod = "Card";
  const EXPRESS_SHIPPING = 9.9;

  function bagTotals() {
    let count = 0, subtotal = 0;
    Object.values(bag).forEach((it) => {
      const p = byId[it.id];
      count += it.qty;
      subtotal += unitPrice(p, it.sel) * it.qty;
    });
    subtotal = Math.round(subtotal * 100) / 100;
    const promo = PROMOS[promoCode] || null;
    const discount = promo ? Math.round(subtotal * promo.rate * 100) / 100 : 0;
    const afterDiscount = Math.max(0, Math.round((subtotal - discount) * 100) / 100);
    return { count, subtotal, promo, discount, afterDiscount };
  }

  function renderBag() {
    const keys = Object.keys(bag);
    const t = bagTotals();
    $$("[data-bag-count]").forEach((el) => (el.textContent = t.count));
    $("[data-subtotal]").textContent = money(t.subtotal);
    $("[data-to-checkout]").disabled = t.count === 0;

    if (t.count > 0 && orderEl.hidden && coForm.hidden) {
      const rem = Math.max(0, Math.round((FREE_OVER - t.subtotal) * 100) / 100);
      const pct = Math.min(100, Math.round((t.subtotal / FREE_OVER) * 100));
      shipBar.hidden = false;
      $("[data-ship-text]").textContent = rem > 0 ? `Add ${money(rem)} more for free shipping` : "Free shipping unlocked";
      $("[data-ship-pct]").textContent = pct + "%";
      const fill = $("[data-ship-fill]");
      fill.style.width = pct + "%";
      fill.classList.toggle("is-done", rem === 0);
    } else {
      shipBar.hidden = true;
    }

    const hasPromo = Boolean(t.promo) && t.count > 0;
    promoForm.hidden = t.count === 0 || hasPromo;
    promoApplied.hidden = !hasPromo;
    if (hasPromo) $("[data-promo-label]").textContent = t.promo.label;
    $("[data-discount-row]").hidden = !hasPromo;
    $("[data-total-row]").hidden = !hasPromo;
    if (hasPromo) {
      $("[data-discount-code]").textContent = promoCode;
      $("[data-discount-val]").textContent = "−" + money(t.discount);
      $("[data-bag-total]").textContent = money(t.afterDiscount);
    }

    $("[data-bag-note]").textContent = t.subtotal >= FREE_OVER
      ? "Free shipping unlocked · Dispatches within 48 h"
      : "Shipping €5.90 · Free shipping over €60";

    listEl.innerHTML = keys.length
      ? keys.map((k) => {
          const it = bag[k], p = byId[it.id];
          const opts = selText(p, it.sel);
          return `
          <div class="bag-item">
            <div class="ph"><img src="${p.img}" alt="" /></div>
            <div>
              <div class="bag-item__name">${esc(p.name)}</div>
              <div class="bag-item__meta label">${sizeText(p, it.sel)}${opts ? " · " + opts : ""}</div>
              <div class="bag-item__controls">
                <div class="stepper">
                  <button type="button" data-qty="${k}" data-d="-1" aria-label="Decrease">−</button>
                  <output>${it.qty}</output>
                  <button type="button" data-qty="${k}" data-d="1" aria-label="Increase">+</button>
                </div>
              </div>
            </div>
            <div class="bag-item__right">
              <span class="price">${money(unitPrice(p, it.sel) * it.qty)}</span>
              <button type="button" class="link label muted" data-remove="${k}">Remove</button>
            </div>
          </div>`;
        }).join("")
      : `<div class="drawer__empty">
           <p class="h3">Your bag is empty.</p>
           <div class="drawer__links">${["coffee", "drips", "drinks", "food"].map((key) => `<a class="chip" href="#/${key}" style="display:inline-flex;align-items:center">${CATS[key].title}</a>`).join("")}</div>
           ${recent.length ? `
             <div class="recent-mini">
               <span class="label label--muted">Recently viewed</span>
               <div class="recent-mini__list">
                 ${recent.slice(0, 3).map((id) => {
                   const p = byId[id];
                   return `<button type="button" class="rel-card" data-qv="${p.id}"><div class="ph"><img src="${p.img}" alt="" /></div><div><div class="rel-card__name">${esc(p.name)}</div><div class="rel-card__price">${money(p.price)} · ${p.size}</div></div></button>`;
                 }).join("")}
               </div>
             </div>` : ""}
         </div>`;

    try { localStorage.setItem(STORE_KEY, JSON.stringify(bag)); } catch { /* ignore */ }
  }

  function addToBag(id, sel, qty = 1) {
    const p = byId[id];
    const key = id + "|" + sel.join(",");
    bag[key] = { id, sel, qty: Math.min((bag[key] ? bag[key].qty : 0) + qty, 20) };
    renderBag();
    const hdr = $(".header [data-open-bag]");
    hdr.classList.add("bump");
    setTimeout(() => hdr.classList.remove("bump"), 1100);
    const opts = selText(p, sel);
    toast(`Added — ${p.name}${opts ? " · " + opts : ""}${qty > 1 ? " × " + qty : ""}`);
  }

  function setQty(key, q) {
    if (!bag[key]) return;
    if (q <= 0) delete bag[key]; else bag[key].qty = Math.min(q, 20);
    renderBag();
  }

  promoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = promoInput.value.trim().toUpperCase();
    if (PROMOS[code]) {
      promoCode = code;
      promoInput.value = "";
      promoErr.hidden = true;
      try { localStorage.setItem(PROMO_KEY, promoCode); } catch { /* ignore */ }
      renderBag();
    } else {
      promoErr.textContent = code ? `Code “${code}” is not valid. Try KOR10.` : "Enter a promo code.";
      promoErr.hidden = false;
    }
  });
  promoInput.addEventListener("input", () => { promoErr.hidden = true; });

  function clearPromo() {
    promoCode = "";
    promoErr.hidden = true;
    try { localStorage.removeItem(PROMO_KEY); } catch { /* ignore */ }
    renderBag();
  }

  function checkoutShipping(t) {
    const mode = coForm.elements.delivery ? coForm.elements.delivery.value : "standard";
    if (mode === "express") return EXPRESS_SHIPPING;
    return t.subtotal < FREE_OVER ? SHIPPING : 0;
  }

  function updateCheckoutSummary() {
    const t = bagTotals();
    const ship = checkoutShipping(t);
    $("[data-std-price]").textContent = t.subtotal >= FREE_OVER ? "Free" : money(SHIPPING);
    $("[data-co-sub]").textContent = money(t.subtotal);
    $("[data-co-disc-row]").hidden = t.discount === 0;
    if (t.discount > 0) $("[data-co-disc]").textContent = "−" + money(t.discount);
    $("[data-co-ship]").textContent = ship ? money(ship) : "Free";
    $("[data-co-total]").textContent = money(t.afterDiscount + ship);
  }

  function showCheckoutStep() {
    if (!Object.keys(bag).length) return;
    listEl.hidden = true;
    bagFoot.hidden = true;
    shipBar.hidden = true;
    orderEl.hidden = true;
    coForm.hidden = false;
    coErr.hidden = true;
    $$(".is-invalid", coForm).forEach((el) => el.classList.remove("is-invalid"));
    updateCheckoutSummary();
    coForm.elements.name.focus({ preventScroll: true });
  }

  function showBagStep() {
    coForm.hidden = true;
    orderEl.hidden = true;
    listEl.hidden = false;
    bagFoot.hidden = false;
    renderBag();
  }

  coForm.addEventListener("change", (e) => {
    if (e.target.name === "delivery") updateCheckoutSummary();
  });
  coForm.addEventListener("input", (e) => {
    e.target.classList.remove("is-invalid");
    coErr.hidden = true;
  });

  coForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fields = [coForm.elements.name, coForm.elements.email, coForm.elements.address];
    let ok = true;
    fields.forEach((f) => {
      const valid = f.value.trim() !== "" && f.checkValidity();
      f.classList.toggle("is-invalid", !valid);
      if (!valid) ok = false;
    });
    coErr.hidden = ok;
    if (!ok) return;
    placeOrder({
      name: coForm.elements.name.value.trim(),
      address: coForm.elements.address.value.trim(),
      delivery: coForm.elements.delivery.value === "express" ? "Express (24 h)" : "Standard (2–3 days)",
      payment: payMethod,
    });
  });

  function placeOrder(info) {
    const keys = Object.keys(bag);
    if (!keys.length) return;
    const t = bagTotals();
    const shipping = checkoutShipping(t);
    const ref = "KR-ORD-" + String(Math.floor(1000 + Math.random() * 9000));
    const rows = [
      ["Order", ref],
      ["Customer", esc(info.name)],
      ["Ship to", esc(info.address)],
      ["Delivery", `${info.delivery} · ${info.payment}`],
    ];
    keys.forEach((k) => {
      const it = bag[k], p = byId[it.id];
      rows.push([`${pad(it.qty)} × ${esc(p.name)}`, money(unitPrice(p, it.sel) * it.qty)]);
    });
    rows.push(["Subtotal", money(t.subtotal)]);
    if (t.discount > 0) rows.push([`Discount (${promoCode})`, "−" + money(t.discount)]);
    rows.push(["Shipping", shipping ? money(shipping) : "Free"]);
    $("[data-order-table]").innerHTML =
      rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("") +
      `<dt>Total</dt><dd class="is-total">${money(t.afterDiscount + shipping)}</dd>`;

    bag = {};
    promoCode = "";
    try { localStorage.removeItem(PROMO_KEY); } catch { /* ignore */ }
    coForm.reset();
    coForm.hidden = true;
    listEl.hidden = true;
    bagFoot.hidden = true;
    shipBar.hidden = true;
    orderEl.hidden = false;
    renderBag();
    $("[data-order-back]").focus({ preventScroll: true });
  }

  function resetOrderView() {
    coForm.hidden = true;
    listEl.hidden = false;
    bagFoot.hidden = false;
    orderEl.hidden = true;
    renderBag();
  }

  /* =======================================================
     OVERLAYS (Bag, Quick View, Search, Toast)
     ======================================================= */
  let lastFocus = null;
  const qvEl = $("[data-qv]");

  function syncLock() {
    const open = bagEl.classList.contains("is-open") || qvEl.classList.contains("is-open");
    document.body.classList.toggle("is-locked", open);
  }

  function openBag() {
    closeQV(); closeSearch();
    if (!orderEl.hidden || !coForm.hidden) resetOrderView();
    lastFocus = document.activeElement;
    scrim.hidden = false;
    requestAnimationFrame(() => scrim.classList.add("is-visible"));
    bagEl.classList.add("is-open");
    bagEl.setAttribute("aria-hidden", "false");
    syncLock();
    $("[data-close]", bagEl).focus({ preventScroll: true });
  }
  function closeBag() {
    if (!bagEl.classList.contains("is-open")) return;
    scrim.classList.remove("is-visible");
    bagEl.classList.remove("is-open");
    bagEl.setAttribute("aria-hidden", "true");
    setTimeout(() => { if (!bagEl.classList.contains("is-open")) scrim.hidden = true; }, 300);
    syncLock();
    if (!orderEl.hidden || !coForm.hidden) setTimeout(resetOrderView, 450);
  }

  /* ---------- Quick View + Tasting Profile + Brew Timer + Related ---------- */
  let qv = null;
  let timer = { sec: 0, running: false, id: null };

  const fmtSec = (s) => `${Math.floor(s / 60)}:${pad(s % 60)}`;

  function stopTimer() {
    if (timer.id) { clearInterval(timer.id); timer.id = null; }
    timer.running = false;
  }

  function updateTimerUI() {
    const brew = qv ? brewFor(qv.p) : null;
    const clock = $("[data-timer-clock]");
    if (!brew || !clock) return;
    clock.textContent = `${fmtSec(timer.sec)} / ${brew.time}`;
    const fill = $("[data-timer-fill]");
    if (fill) fill.style.width = Math.min(100, Math.round((timer.sec / brew.totalSec) * 100)) + "%";
    const toggle = $("[data-timer-toggle]");
    if (toggle) toggle.textContent = timer.running ? "Pause" : (timer.sec > 0 && timer.sec < brew.totalSec ? "Resume" : "Start timer");
    // Highlight current active pour step
    let activeIdx = 0;
    brew.steps.forEach(([at], i) => { if (timer.sec >= at) activeIdx = i; });
    $$("[data-timer-step]").forEach((el, i) => el.classList.toggle("is-now", (timer.running || timer.sec > 0) && i === activeIdx));
  }

  function toggleTimer() {
    const brew = qv ? brewFor(qv.p) : null;
    if (!brew) return;
    if (timer.running) {
      stopTimer();
      updateTimerUI();
      return;
    }
    if (timer.sec >= brew.totalSec) timer.sec = 0;
    timer.running = true;
    updateTimerUI();
    timer.id = setInterval(() => {
      timer.sec += 1;
      if (timer.sec >= brew.totalSec) {
        timer.sec = brew.totalSec;
        stopTimer();
      }
      updateTimerUI();
    }, 1000);
  }

  function resetTimer() {
    stopTimer();
    timer.sec = 0;
    updateTimerUI();
  }

  function renderQV() {
    const { p, sel, qty } = qv;
    const c = CATS[p.cat];
    const isSaved = saved.has(p.id);
    const brew = brewFor(p);
    const taste = TASTE[p.id];
    const rel = relatedFor(p);
    $("[data-qv-crumb]").textContent = `${c.title} / ${subLabel(p)}`;
    const specs = [["Size", sizeText(p, sel)], ...p.specs];

    const tasteHTML = taste ? `
      <div class="taste" data-taste-profile>
        ${[["Acidity", taste[0]], ["Sweetness", taste[1]], ["Body", taste[2]]].map(([lbl, val]) => `
          <div class="taste__row">
            <span class="label label--muted">${lbl}</span>
            <div class="taste__bars" aria-label="${lbl}: ${val} of 5">
              ${[1, 2, 3, 4, 5].map((n) => `<span class="taste__seg${n <= val ? " is-on" : ""}"></span>`).join("")}
            </div>
          </div>`).join("")}
      </div>` : "";

    const brewHTML = brew ? `
      <div class="brew" data-brew-guide>
        <div class="brew__head">
          <span class="label">Brewing Guide</span>
          <span class="label label--muted">${brew.method}</span>
        </div>
        <div class="brew__grid">
          <div class="brew__cell"><span class="label label--muted">Dose</span><span class="brew__val">${brew.dose}</span></div>
          <div class="brew__cell"><span class="label label--muted">Water</span><span class="brew__val">${brew.water}</span></div>
          <div class="brew__cell"><span class="label label--muted">Temp</span><span class="brew__val">${brew.temp}</span></div>
          <div class="brew__cell"><span class="label label--muted">Time</span><span class="brew__val">${brew.time}</span></div>
        </div>
        <div class="timer">
          <div class="timer__top">
            <span class="timer__clock" data-timer-clock>${fmtSec(timer.sec)} / ${brew.time}</span>
            <div class="timer__actions">
              <button type="button" class="timer__btn" data-timer-toggle>${timer.running ? "Pause" : "Start timer"}</button>
              <button type="button" class="timer__btn timer__btn--ghost" data-timer-reset>Reset</button>
            </div>
          </div>
          <div class="timer__track"><div class="timer__fill" data-timer-fill></div></div>
          <div class="timer__steps">
            ${brew.steps.map(([at, text]) => `<div class="timer__step" data-timer-step><span>${text}</span><span class="mono">${fmtSec(at)}</span></div>`).join("")}
          </div>
        </div>
      </div>` : "";

    $("[data-qv-body]").innerHTML = `
      <div class="ph"><img src="${p.img}" alt="${esc(p.name)}" /></div>
      <div class="qv__info">
        ${p.tag ? `<span class="badge${p.tag === "Limited" || p.tag === "New" ? " badge--lime" : ""}" style="align-self:flex-start">${p.tag}</span>` : ""}
        <div class="qv__top">
          <h3 class="h3">${esc(p.name)}</h3>
          <button type="button" class="qv__save${isSaved ? " is-saved" : ""}" data-save="${p.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? "Remove from saved: " : "Save: "}${esc(p.name)}">${BOOKMARK_SVG}</button>
        </div>
        <p class="qv__desc">${esc(p.desc)}</p>
        <dl class="qv__specs label">${specs.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
        ${tasteHTML}
        ${brewHTML}
        ${p.opts.map((k, gi) => `
          <div class="opt">
            <span class="label label--muted">${OPT[k].name}</span>
            <div class="opt__row">
              ${OPT[k].choices.map((ch, ci) => {
                const extra = ch[2] && ch[2] !== 1 ? "" : ch[1] ? `<small>+${money(ch[1])}</small>` : "";
                return `<button type="button" class="seg${sel[gi] === ci ? " is-active" : ""}" data-opt="${gi}" data-choice="${ci}">${ch[0]}${extra}</button>`;
              }).join("")}
            </div>
          </div>`).join("")}
        <div class="drawer__row" style="padding-top:4px"><span class="label label--muted">Price</span><span class="price qv__price">${money(unitPrice(p, sel) * qty)}</span></div>
        <div class="qv__buy">
          <div class="stepper">
            <button type="button" data-qv-qty="-1" aria-label="Decrease">−</button>
            <output>${qty}</output>
            <button type="button" data-qv-qty="1" aria-label="Increase">+</button>
          </div>
          <button type="button" class="btn btn--primary" data-qv-add>Add to bag ›</button>
        </div>
      </div>`;

    // Render "You may also like" strip below .qv
    let relEl = $("[data-qv-rel]", qvEl);
    if (!relEl) {
      relEl = document.createElement("div");
      relEl.className = "qv__rel";
      relEl.setAttribute("data-qv-rel", "");
      $(".modal__panel", qvEl).appendChild(relEl);
    }
    relEl.innerHTML = `
      <div class="qv__rel-head"><span class="label label--muted">You may also like</span></div>
      <div class="qv__rel-grid">
        ${rel.map((r) => `
          <button type="button" class="rel-card" data-qv="${r.id}">
            <div class="ph"><img src="${r.img}" alt="${esc(r.name)}" /></div>
            <div>
              <div class="rel-card__name">${esc(r.name)}</div>
              <div class="rel-card__price">${money(r.price)} · ${r.size}</div>
            </div>
          </button>`).join("")}
      </div>`;
    updateTimerUI();
  }

  function openQV(id) {
    const p = byId[id];
    if (!p) return;
    closeSearch();
    closeMore();
    stopTimer();
    timer.sec = 0;
    pushRecent(id);
    lastFocus = document.activeElement;
    qv = { p, sel: defaultSel(p), qty: 1 };
    renderQV();
    qvEl.classList.add("is-open");
    qvEl.setAttribute("aria-hidden", "false");
    $(".modal__panel", qvEl).scrollTop = 0;
    syncLock();
    setTimeout(() => { const b = $("[data-qv-add]"); b && b.focus({ preventScroll: true }); }, 50);
  }
  function closeQV() {
    if (!qvEl.classList.contains("is-open")) return;
    stopTimer();
    qvEl.classList.remove("is-open");
    qvEl.setAttribute("aria-hidden", "true");
    syncLock();
    lastFocus && document.contains(lastFocus) && lastFocus.focus({ preventScroll: true });
  }

  /* ---------- More dropdown ---------- */
  const moreEl = $("[data-more-menu]");
  const moreBtn = $("[data-toggle-more]");

  function openMore() {
    closeSearch();
    moreEl.hidden = false;
    moreBtn.classList.add("is-open");
    moreBtn.setAttribute("aria-expanded", "true");
  }
  function closeMore() {
    if (moreEl.hidden) return;
    moreEl.hidden = true;
    moreBtn.classList.remove("is-open");
    moreBtn.setAttribute("aria-expanded", "false");
  }

  /* ---------- Search ---------- */
  const searchEl = $("[data-search]");
  const searchIn = $("[data-search-input]");
  const searchRes = $("[data-search-results]");

  function openSearch() {
    closeMore();
    searchEl.hidden = false;
    searchIn.focus();
    runSearch();
  }
  function closeSearch() {
    if (searchEl.hidden) return;
    searchEl.hidden = true;
    searchIn.value = "";
    searchRes.innerHTML = "";
  }
  function runSearch() {
    const q = searchIn.value.trim().toLowerCase();
    if (!q) { searchRes.innerHTML = ""; return; }
    const hits = PRODUCTS.filter((p) =>
      [p.name, p.desc, CATS[p.cat].title, subLabel(p)].join(" ").toLowerCase().includes(q)).slice(0, 9);
    searchRes.innerHTML = hits.length
      ? `<div class="search__list">${hits.map((p) => `
          <button type="button" class="search__item" data-qv="${p.id}">
            <div class="ph"><img src="${p.img}" alt="" /></div>
            <div><div class="search__name">${esc(p.name)}</div><div class="label label--muted">${CATS[p.cat].title} · ${p.size}</div></div>
            <span class="price">${money(p.price)}</span>
          </button>`).join("")}</div>`
      : `<p class="search__empty">No matches for “${esc(searchIn.value.trim())}”.</p>`;
  }
  searchIn.addEventListener("input", runSearch);

  /* ---------- Newsletter ---------- */
  const nlForm = $("[data-nl-form]");
  const nlMsg = $("[data-nl-msg]");
  nlForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = nlForm.elements.email;
    if (!input.value.trim() || !input.checkValidity()) {
      nlMsg.textContent = "Please enter a valid email address.";
      nlMsg.classList.add("is-err");
      nlMsg.hidden = false;
      input.focus();
      return;
    }
    nlMsg.textContent = `Subscribed (${input.value.trim()}) — use code KOR10 for 10% off.`;
    nlMsg.classList.remove("is-err");
    nlMsg.hidden = false;
    input.value = "";
  });

  /* ---------- Toast ---------- */
  const toastEl = $("[data-toast]");
  let toastT;
  function toast(text) {
    $("[data-toast-text]").textContent = text;
    toastEl.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => (toastEl.hidden = true), 2800);
  }

  function closeOverlays() { closeBag(); closeQV(); closeSearch(); closeMore(); }

  /* =======================================================
     EVENTS
     ======================================================= */
  document.addEventListener("click", (e) => {
    const t = e.target;
    let el;

    if ((el = t.closest("[data-slide]"))) { setSlide(+el.dataset.slide); startSlider(); return; }
    if (t.closest("[data-slide-prev]")) { setSlide(slideIdx - 1); startSlider(); return; }
    if (t.closest("[data-slide-next]")) { setSlide(slideIdx + 1); startSlider(); return; }

    if ((el = t.closest("[data-save]"))) { toggleSaved(el.dataset.save); return; }
    if ((el = t.closest("[data-add]"))) {
      const p = byId[el.dataset.add];
      addToBag(p.id, defaultSel(p));
      el.classList.add("is-added");
      el.textContent = "Added";
      clearTimeout(el._t);
      el._t = setTimeout(() => { el.classList.remove("is-added"); el.textContent = "+ Add"; }, 1200);
      return;
    }
    if ((el = t.closest("[data-qv]")) && el !== qvEl) { openQV(el.dataset.qv); return; }

    if ((el = t.closest("[data-opt]"))) { qv.sel[+el.dataset.opt] = +el.dataset.choice; renderQV(); return; }
    if ((el = t.closest("[data-qv-qty]"))) { qv.qty = Math.max(1, Math.min(20, qv.qty + +el.dataset.qvQty)); renderQV(); return; }
    if (t.closest("[data-qv-add]")) { addToBag(qv.p.id, [...qv.sel], qv.qty); closeQV(); return; }

    if ((el = t.closest("[data-f-method]"))) {
      finder.method = el.dataset.fMethod;
      $$("[data-f-method]").forEach((b) => b.classList.toggle("is-active", b === el));
      renderFinderResults();
      return;
    }
    if ((el = t.closest("[data-f-profile]"))) {
      finder.profile = el.dataset.fProfile;
      $$("[data-f-profile]").forEach((b) => b.classList.toggle("is-active", b === el));
      renderFinderResults();
      return;
    }
    if (t.closest("[data-timer-toggle]")) { toggleTimer(); return; }
    if (t.closest("[data-timer-reset]")) { resetTimer(); return; }

    if ((el = t.closest("[data-pay]"))) {
      payMethod = el.dataset.pay;
      $$("[data-pay]").forEach((b) => b.classList.toggle("is-active", b === el));
      return;
    }
    if (t.closest("[data-to-checkout]")) { showCheckoutStep(); return; }
    if (t.closest("[data-back-to-bag]")) { showBagStep(); return; }

    if ((el = t.closest("[data-qty]"))) { setQty(el.dataset.qty, (bag[el.dataset.qty]?.qty || 0) + Number(el.dataset.d)); return; }
    if ((el = t.closest("[data-remove]"))) { setQty(el.dataset.remove, 0); return; }
    if (t.closest("[data-order-back]")) { closeBag(); return; }
    if (t.closest("[data-promo-clear]")) { clearPromo(); return; }

    if (t.closest("[data-toggle-more]")) { moreEl.hidden ? openMore() : closeMore(); return; }
    if (t.closest("[data-clear-recent]")) { clearRecent(); return; }
    if (!moreEl.hidden && !t.closest(".header")) closeMore();

    if (t.closest("[data-open-bag]")) { toastEl.hidden = true; closeMore(); openBag(); return; }
    if (t.closest("[data-open-search]")) { searchEl.hidden ? openSearch() : closeSearch(); return; }
    if (t.closest("[data-close-search]")) { closeSearch(); return; }

    if ((el = t.closest("[data-close]"))) {
      if (bagEl.contains(el)) closeBag();
      else if (qvEl.contains(el)) closeQV();
      return;
    }
    if (t === scrim) { closeBag(); return; }
    if (t === qvEl) { closeQV(); return; }

    if ((el = t.closest("[data-sub]")) && cat) {
      cat.sub = el.dataset.sub;
      $$("[data-sub]").forEach((c) => c.classList.toggle("is-active", c === el));
      updateGrid();
      return;
    }
    if (t.closest("[data-clear-filters]") && cat) {
      cat.sub = "all"; cat.q = "";
      $("[data-cat-search]").value = "";
      $$("[data-sub]").forEach((c) => c.classList.toggle("is-active", c.dataset.sub === "all"));
      updateGrid();
      return;
    }

    if ((el = t.closest('a[href^="#/"]'))) {
      if (bagEl.contains(el)) closeBag();
      const target = el.getAttribute("href").replace(/^#\/?/, "");
      if (target === currentRoute()) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); closeSearch(); }
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.matches("[data-cat-search]") && cat) { cat.q = e.target.value; updateGrid(); }
  });
  document.addEventListener("change", (e) => {
    if (e.target.matches("[data-sort]") && cat) { cat.sort = e.target.value; updateGrid(); }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (qvEl.classList.contains("is-open")) closeQV();
      else if (bagEl.classList.contains("is-open")) closeBag();
      else if (!moreEl.hidden) closeMore();
      else closeSearch();
    } else if (e.key === "ArrowRight" && $(".slider") && document.activeElement.tagName !== "INPUT") {
      setSlide(slideIdx + 1); startSlider();
    } else if (e.key === "ArrowLeft" && $(".slider") && document.activeElement.tagName !== "INPUT") {
      setSlide(slideIdx - 1); startSlider();
    }
  });

  /* =======================================================
     INIT
     ======================================================= */
  persistSaved();
  renderBag();
  render();
})();
