# Performance

Target: **Lighthouse ≥ 95** on mobile and desktop.

## What we ship
- **Tiny bundle:** React + Router + app ≈ **95 KB gzipped** (app ~22 KB, vendor ~74 KB).
  Code-split vendor via `manualChunks` (react-vendor / vendor).
- **No render-blocking assets:** single CSS file (8.5 KB gzipped), self-hosted font (no
  external requests, no layout shift from web-font swap — `font-display` default swap).
- **No raster images:** brand is SVG (favicon, OG card, product mock). Zero image bytes to
  download on the critical path.
- **No third-party scripts:** no analytics/tag-manager by default (add privacy-respecting,
  async-loaded analytics only if needed — keep it off the critical path).
- **Efficient CSS:** Tailwind v4 purges unused utilities; `cssCodeSplit` enabled.

## Runtime
- Animations use `transform`/`opacity` (compositor-friendly); `will-change` on reveals.
- `prefers-reduced-motion` removes work for users who opt out.

## Checks before launch
- Lighthouse (mobile, throttled) — aim ≥95 across Performance, A11y, Best Practices, SEO.
- Verify **CLS ≈ 0** (no layout shift from fonts/images; reserved space for the hero mock).
- Verify **LCP** is the hero heading/text (fast, text-based).
- Set caching headers on the static host (immutable hashed assets, short TTL on `index.html`).

## Hosting notes
- Any static host works (Vercel, Netlify, Cloudflare Pages). Enable SPA rewrite so `/legal/:slug`
  resolves to `index.html` (Vite preview already does this).
- Enable Brotli/Gzip; long-cache `/assets/*` (hashed filenames).
