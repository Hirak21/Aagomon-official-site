# Aagomon — Marketing Website

Calm, practical operations software for small hospitality businesses
(hotels, guest houses, homestays, boutique properties). This repository is the
**public marketing site**.

> Tagline: *Hotel operations, without the chaos.*
> Stage: **Pilot Program** — honest, founder-led, free during the pilot.

## Stack
- Vite 8 · React 19 · TypeScript (strict)
- Tailwind CSS v4 (design tokens in `src/index.css`)
- React Router 7 (`react-router-dom`)
- oxlint

## Getting started
```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build -> dist/
npm run preview    # preview the production build
npm run lint       # oxlint
```

## Structure
```
src/
  components/  layout · sections · showcase · seo · ui
  data/        content.ts · faq.ts · legal.ts
  lib/         site.ts · seo.ts · theme.ts · useReveal.ts
  pages/       Home · Legal · NotFound
public/        favicon.svg · og-image.svg · manifest.json · robots.txt · sitemap.xml
docs/          Architecture · Brand · Design-System · Content-Strategy · SEO ·
               Accessibility · Performance · Implementation-Plan · Launch-Checklist · Deployment
```

## Notes
- The site is a client-rendered SPA. SEO is delivered via per-route meta, JSON-LD, a
  sitemap, robots, and a manifest. See `docs/Architecture.md` for the SSG upgrade path.
- All policy pages are data-driven from `src/data/legal.ts`.
- We never fabricate customers, stats, reviews, certifications, or awards. Pricing is
  presented only as "free during the pilot."

## Docs
See the [`docs/`](./docs) folder for architecture, brand, design system, content, SEO,
accessibility, performance, the implementation plan, the launch checklist, and deployment.
# Aagomon-official-site
