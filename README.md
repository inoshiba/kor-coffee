# KŌR — Specialty Coffee Roasters

A minimalist e-commerce storefront for a specialty coffee roaster, built as a zero-dependency single-page application in vanilla HTML, CSS, and JavaScript.

**Live Demo:** [https://inoshiba.github.io/kor-coffee/](https://inoshiba.github.io/kor-coffee/)

![KŌR Storefront Preview](assets/preview-desktop.png)

## Highlights

- **Zero-framework SPA** — client-side hash router (`#/`, `#/coffee`, `#/drips`, `#/drinks`, `#/food`, `#/story`, `#/guides`, `#/saved`, `#/info/*`) with 14 live routes, zero dead links, and works directly via `file://` or static hosting.
- **Visual System** — muted warm stone (`#E9E6E0` / `#DFDBD3`), deep smoked pine (`#18201D`), and burnished amber (`#C99A5B`) with `Plus Jakarta Sans` + `IBM Plex Mono`. All 21 studio packshots are unique and white-balance normalized to blend seamlessly into the cards.
- **Interactive Product UX**:
  - **Hero Carousel** with keyboard navigation (`←` / `→`), touch swipe on mobile, and hover pause.
  - **2-Click Coffee Finder** matching brew method × flavour profile to live catalog items.
  - **Quick View** with grind/weight/milk/pack options, 5-segment tasting profile meters (`Acidity`, `Sweetness`, `Body`), a live step-by-step **Brew Timer**, and a `You may also like` strip.
  - **Bag & 2-Step Checkout** with `localStorage` persistence, free shipping progress bar (€60 threshold), promo code support (`KOR10` — 10% off), Standard/Express delivery selector, validation, and order receipt (`KR-ORD-XXXX`).
  - **Saved Items & Recently Viewed** stored locally, plus a full-width 4-column `More ▾` dropdown menu and interactive FAQ accordion.

## Tech Stack

- **HTML5** — semantic markup, accessible dialogs/tabs/breadcrumbs, inline SVG favicon.
- **CSS3** — custom properties, CSS Grid & Flexbox, responsive layouts (`1440px` / `768px` / `375px`), `prefers-reduced-motion` support.
- **Vanilla JavaScript (ES6+)** — delegated event handling, hash routing, state management with `localStorage`.

## Project Structure

```text
kor-coffee/
├── index.html            # App shell, header, mega-menu, drawer & modals
├── styles.css            # Design tokens, layout grid, responsive styles
├── app.js                # Catalog data, router, Quick View, timer, checkout
├── kor-standalone.html   # Single-file offline bundle (fonts + images inlined)
├── assets/               # 21 normalized studio packshots + story & preview images
└── README.md
```

## Running Locally

No build step or server required:

1. Clone or download this repository.
2. Open `index.html` (or the self-contained `kor-standalone.html`) in any modern browser.
