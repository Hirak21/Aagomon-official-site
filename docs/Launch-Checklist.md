# Launch Checklist

## Pre-launch
- [ ] Set the real domain in `src/lib/site.ts` (`url`) and regenerate `sitemap.xml`.
- [ ] Verify all `legalLinks` resolve and copy is up to date.
- [ ] Replace placeholder social URLs with real, owned profiles (Footer + `seo.ts` `sameAs`).
- [ ] Convert `public/og-image.svg` to PNG/JPG if social platforms render it inconsistently.
- [ ] Confirm `robots.txt` `Sitemap:` URL points at the production domain.
- [ ] Decide analytics approach (privacy-respecting, async, non-blocking) — optional.

## Build & verify
- [ ] `npm run build` passes (typecheck + bundle).
- [ ] `npm run lint` is clean.
- [ ] `npm run preview` serves all routes (home, `/legal`, `/legal/:slug`, 404) with SPA fallback.
- [ ] Headless render check: home shows content + valid OG/Twitter meta + JSON-LD.

## Quality gates (run at launch)
- [ ] **Lighthouse ≥ 95** mobile + desktop (Performance, A11y, Best Practices, SEO).
- [ ] **axe / WCAG 2.1 AA** audit passes.
- [ ] **Keyboard-only** pass (nav, menu, FAQ, form, footer).
- [ ] **Screen-reader** pass (headings, skip link, labels, table).
- [ ] **Reduced-motion** check (animations disabled).
- [ ] **Dark mode** check (toggle + no flash on load).
- [ ] **Mobile** check at 360 / 390 / 414 px widths.
- [ ] **Cross-browser** spot check (Chrome, Safari, Firefox, Edge).

## SEO & indexing
- [ ] Submit `sitemap.xml` to Google Search Console and Bing Webmaster Tools.
- [ ] Validate structured data: https://validator.schema.org and Rich Results test.
- [ ] Verify `robots.txt` is reachable and correct.
- [ ] Spot-check social share preview (OG image + title + description).

## Hosting
- [ ] Static host configured (Vercel/Netlify/Cloudflare Pages).
- [ ] SPA rewrite so client routes return `index.html`.
- [ ] Caching: immutable hashed `/assets/*`, short TTL on `index.html`.
- [ ] Brotli/Gzip enabled.
- [ ] HTTPS enforced; security headers (CSP, HSTS) where supported.

## Post-launch
- [ ] Monitor for crawl errors in Search Console.
- [ ] Capture pilot requests from the form; wire to backend when scaling.
- [ ] Plan pre-rendering upgrade (see `Architecture.md`) if crawl coverage matters.
