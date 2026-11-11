# Architecture

## Overview
Aagomon's marketing site is a **single-page application (SPA)** built with:

- **Vite 8** — fast dev server, modern build (Rolldown), zero framework overhead.
- **React 19** — component model, concurrent rendering.
- **TypeScript** (strict, `noUnusedLocals` / `noUnusedParameters`) — type safety.
- **Tailwind CSS v4** — design-token-driven styling via `@theme`.
- **React Router 7** (`react-router-dom`) — client-side routing for the home page and legal/policy pages.
- **oxlint** — fast linting in CI/local.

## Why an SPA (and a deliberate challenge to the brief's implied stack)

The brief lists aggressive acceptance criteria: Lighthouse > 95, WCAG AA, complete SEO,
valid structured data. A naive reading might assume "marketing site ⇒ SSR/SSG framework."

We challenged that assumption and chose a **lean Vite SPA** instead of a heavier SSR setup
(Next.js / React Router framework mode) for three reasons:

1. **Risk vs. reward.** The site is one long landing page plus a handful of static legal
   pages. SSR/SSG would add build/runtime complexity (server entry, hydration, data loading)
   with little measurable benefit for a single-page marketing site.
2. **Speed of delivery & robustness.** The build is tiny (~95 KB gzipped JS) and the
   success criterion "build succeeds" is easy to keep green.
3. **SEO is achievable without SSR.** Crawlability is delivered through per-route meta tags,
   JSON-LD structured data, `sitemap.xml`, `robots.txt`, and a real `manifest.json` — not by
   server-rendering. Google renders JS and reads JSON-LD.

### The honest trade-off
Client-rendered content is *slightly* less ideal for the very first crawl than pre-rendered
HTML. **Recommendation (documented, not yet implemented):** when the site grows or before a
major launch push, add static pre-rendering — either upgrade to React Router 7 *framework
mode* or run a lightweight `react-dom/server` prerender step over the static routes. This is a
clean, additive change that does not require re-architecting what exists today.

## Routing
`BrowserRouter` with three route shapes:

| Path            | Component      | Purpose                                  |
| --------------- | -------------- | ---------------------------------------- |
| `/`             | `Home`         | The full marketing landing page.         |
| `/legal`        | `Legal`        | Index of all policy documents.           |
| `/legal/:slug`  | `Legal`        | A single policy document (data-driven).  |
| `*`             | `NotFound`     | 404 with helpful navigation.             |

`ScrollManager` (in `src/components/layout`) handles two cases on navigation:
- A hash target (`/#features`) → smooth-scroll to the section once it has mounted.
- No hash → scroll to top.

This keeps in-page anchor navigation working across route changes.

## Folder structure
```
src/
  components/
    layout/     Navbar, Footer, AnnouncementBar, ScrollManager
    sections/   Hero, Problem, Solution, Features, Showcase, WhyChoose, Faq, Pilot, TrustedFor
    showcase/   DashboardCard (animated product mock), Frames (device frames)
    seo/        Seo (per-route meta + JSON-LD injection)
    ui/         Button, Badge, Icon, Logo, Reveal, SectionHeading
  data/         content.ts (features/flow/comparison), faq.ts, legal.ts
  lib/          site.ts (config), seo.ts (JSON-LD), theme.ts (dark mode), useReveal.ts
  pages/        Home, Legal, NotFound
  App.tsx       Router + routes
  main.tsx      Entry
public/         favicon.svg, og-image.svg, manifest.json, robots.txt, sitemap.xml
```

## Data flow
Content lives in typed `data/` modules. Sections are presentational and receive data via
imports. Legal pages are fully data-driven from `data/legal.ts`, so adding a policy is a
single entry — no new component.

## State
- **Theme:** `useTheme` toggles a `.dark` class on `<html>`, persisted to `localStorage`.
  An inline script in `index.html` applies the stored theme *before paint* to avoid flash.
- **Forms:** the pilot request form is client-only (no backend yet); it validates and shows
  a success state, with a direct email fallback. This is honest for a pilot-stage product.

## Build & output
`npm run build` → `tsc -b` (typecheck) + `vite build`. Output is static `dist/` that can be
served by any static host (Vercel, Netlify, Cloudflare Pages, S3+CDN).
