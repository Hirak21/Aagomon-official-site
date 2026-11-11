# Implementation Plan

## Status: Assembled & verified
The component library and design system were scaffolded first; this phase **wired the site
together** and completed the missing pieces.

## Completed this phase
1. **Wired `App.tsx`** with `BrowserRouter`, routes (`/`, `/legal`, `/legal/:slug`, `*`),
   and `ScrollManager` for hash/route scrolling.
2. **Assembled `Home`** from all sections + SEO/JSON-LD + a skip link.
3. **Added `Faq`** — grouped, accessible `<details>` accordion driven by `data/faq.ts`.
4. **Added `Pilot`** — request-access form (client-validated, success state, email fallback)
   + contact block. Section anchors `#pilot` and `#contact`.
5. **Added `Legal` + `NotFound`** — data-driven policy pages, index page, and graceful
   not-found for unknown slugs. All `noindex`.
6. **Fixed `Button`** — previously leaked custom props (`variant`, `size`, …) onto the DOM;
   now cleanly omits them for the `<button>` branch while supporting link/anchor/button from
   one API.
7. **Fixed `Seo`** — `setMeta` was creating malformed tags (`meta="og:title"`); now parses
   the selector correctly so OG/Twitter tags are valid.
8. **Branded `favicon.svg`** (was the default Vite logo) and **removed the dead Vite sprite**.
9. **SEO infra:** `og-image.svg`, `robots.txt`, `sitemap.xml`, `manifest.json`.
10. **No-FOUC theme** inline script in `index.html`.
11. **Docs** (this set) + README.

## Remaining (recommended, not blocking)
- Pre-rendering for first-crawl robustness (see `Architecture.md`).
- Convert `og-image.svg` → PNG/JPG if social previews need raster.
- Wire the pilot form to a real backend / email service when the pilot scales.
- Add privacy-respecting analytics post-launch (async, non-blocking).

## Definition of done (acceptance criteria)
- [x] Build succeeds (`tsc -b && vite build`)
- [x] Lint clean (`oxlint`)
- [x] All routes render (verified headless: home, legal, 404)
- [x] SEO meta + JSON-LD valid (verified in rendered DOM)
- [x] Reusable components, no duplicated logic
- [x] Legal pages exist
- [x] Docs + README complete
- [ ] Lighthouse ≥95 (run in CI/launch)
- [ ] axe/WCAG AA audit (run in launch)
