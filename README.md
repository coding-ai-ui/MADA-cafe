# MADA — Café & Chocolate

An interactive, bilingual café storefront built with React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, GSAP/ScrollTrigger, and Lucide. Frontend only: no backend, authentication, database, Odoo connection, payment processing, or order submission.

## Run

Node.js 22.12+ or 24 is recommended. This cloud environment uses Node 24 and npm 11.

```bash
cd /workspace/MADA-cafe
npm ci --cache /workspace/.npm-cache --no-audit --no-fund
npm run dev -- --host 0.0.0.0 --port 3000
```

For a local checkout on your own computer, `npm ci` can use the default npm cache. No environment variables or API keys are required. The cloud checkout is already isolated; no additional worktree is needed.

```bash
npm run build
npm run preview -- --host 0.0.0.0 --port 3001
npm test
```

The browser tests use the cloud's `/usr/bin/chromium`. On another machine, change `executablePath` in `playwright.config.ts` or install Playwright Chromium and omit that override.

## Pages and shopping

- `/` — cinematic hero, categories, favourites, chocolate collection, coffee collection, offer, and brand story.
- `/shop` — instant bilingual search, category filters, price/name sorting, quick views, and recent products. Filter state is encoded in the URL.
- `/product/:id` — product details, ingredients, allergens, size/milk/sweetness customization, quantities, and favorites.
- `/chocolate`, `/offers`, `/favorites`, `/cart`, `/checkout`, `/about`, `/contact`, plus a custom fallback page.
- Persistent cart, favorites, recent products, language, and coupon in browser localStorage. Corrupt storage falls back safely; disabled storage is reported.
- The cart merges identical configurations, keeps distinct configurations separate, supports quantities/removal, and calculates totals.
- `MOMENTS10` applies a 10% demo discount. No minimum spend. Collection is free in this demo.
- Checkout requires only a sample name. It clears the demo cart and displays confirmation without making network requests or storing the form details.
- The contact form displays a demo confirmation; it does not send or store messages.
- English and Arabic content, document language/direction switching, native keyboard-trapping dialogs, focus restoration, visible focus styles, and reduced-motion support.

## Content provenance — important

The original reference was `https://store.madacafe.ae/`. Access returned a proxy CONNECT 403 under this environment's network policy. **No original logo, real product details, prices, locations, or opening hours could be verified.**

- All nine entries in `src/catalog.json`, including AED prices, ingredients, and allergens, are illustrative demo content with English and Arabic copy.
- `Wordmark` in `src/components.tsx` is a temporary typographic treatment, not the original MADA logo.
- `public/images/hero.webp` and `products.webp` are generated illustrative photographs, stored locally. The latter is a six-cell product image atlas; `image` indexes 0–5 select a cell. Related illustrative variants share a photograph.
- The app explicitly discloses these limitations in both languages. No live website was changed.
- Replace the wordmark, catalog, and image assets with verified brand materials before representing this as the official MADA storefront. The chocolate terminology is part of the requested concept, not a verified sourcing claim.
- A draft network addition for `store.madacafe.ae` was saved for environment-settings review. Saving a draft does not apply network policy or publish the environment.

`node scripts/optimize-images.mjs <source-directory>` converts `hero.png` and `products.png` to optimized WebP. Original generated PNGs are retained outside the repository at `/workspace/mada-image-originals` in this instance; the application only needs the committed WebP assets.

## Project structure

- `src/catalog.json` — replaceable bilingual demo catalog.
- `src/data.ts` — product types, categories, customization labels.
- `src/store.tsx` — validated local persistence, cart arithmetic, favorites, recent history, language, feedback.
- `src/components.tsx` — reusable navigation, product cards, configuration, accessible dialogs, cart and pricing.
- `src/pages.tsx` — page layouts and homepage GSAP animation.
- `src/styles.css` — responsive brand system, RTL and reduced-motion rules, Tailwind entry point.
- `tests/storefront.spec.ts` — functional, viewport, persistence, keyboard and automated accessibility checks.

## Deployment

`npm run build` produces `dist/`. Serve it as a static SPA, rewriting non-asset routes to `index.html` so direct product/page links work. There are no external runtime fonts, images, data services, or secrets. GitHub Pages automation is configured in `.github/workflows/deploy-pages.yml`; see `DEPLOYMENT.md` for initial enablement and the repository-path build. A successful deployment must be verified separately.

The cloud dev server uses port 3000. A user-facing cloud preview requires an HTTP preview for that port in environment settings, or supported SSH forwarding; cloud localhost is not a public URL.
