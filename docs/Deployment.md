# Deployment Guide

Aagomon is a **static site** — `npm run build` produces a `dist/` folder with no server
runtime. Deploy it to any static host.

## Build
```bash
npm install
npm run build      # tsc -b && vite build  ->  dist/
npm run preview    # local preview of the production build
```

## SPA routing requirement
The site uses client-side routing (`/legal/:slug`). Configure the host so **all paths fall
back to `index.html`** (SPA rewrite). Vite's preview server does this automatically.

### Vercel
- Framework preset: *Vite*. Build command `npm run build`, output `dist`.
- Add a rewrite: all paths → `/index.html` (Vercel does this for Vite SPAs by default).

### Netlify
- Build `npm run build`, publish `dist`.
- `public/_redirects`: `/*  /index.html  200`

### Cloudflare Pages
- Build `npm run build`, output `dist`.
- SPA fallback is automatic for `/` builds; otherwise add a redirect rule.

### Static (S3 + CloudFront / nginx)
- Upload `dist/`; set error/404 document to `index.html` (or rewrite unknown non-asset
  paths to `/index.html`).

## Headers (recommended)
- Cache hashed assets long: `Cache-Control: public, max-age=31536000, immutable` for
  `/assets/*`.
- `index.html`: `Cache-Control: no-cache` (so deploys propagate).
- Security headers where the host allows: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `HSTS` (HTTPS only).

## Environment / config
- The domain lives in `src/lib/site.ts` (`url`). Change it there, rebuild, and regenerate
  `sitemap.xml` / update `robots.txt` accordingly.
- No runtime environment variables are required for the marketing site.

## Pre-render (optional future step)
To improve first-crawl robustness, add static pre-rendering (React Router 7 framework mode
or a `react-dom/server` prerender over the static routes). This is additive and does not
require changing the existing component code.
