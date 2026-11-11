# SEO

## On-page
- Every route sets its own `<title>`, `description`, Open Graph and Twitter tags via the
  `Seo` component (`src/components/seo/Seo.tsx`). Tags are injected into `<head>` on mount;
  `index.html` ships safe defaults to avoid a flash of missing metadata.
- Titles follow `Page — Aagomon`; descriptions are ≤160 characters and benefit-led.
- A `rel="canonical"` link is set per route by `Seo.tsx` (points at the `www`
  domain in `src/lib/site.ts`).

## Structured data (JSON-LD)
Generated in `src/lib/seo.ts` and injected per route:
- **Organization** — name, email, founding date, slogan, contact point.
- **WebSite** — name, URL, language (no `SearchAction`; the site has no search page, so we do not advertise one).
- **SoftwareApplication** — category "Hotel Operations Software", free pilot `Offer`,
  `operatingSystem: Web`.
- **FAQPage** — every FAQ question/answer (validated shape).

Validate at: https://search.google.com/test/rich-results and
https://validator.schema.org/.

## Crawl control
- `public/robots.txt` — allows `/`, disallows `/legal/`, references the sitemap.
- `public/sitemap.xml` — home + all nine policy URLs with priorities.
- `public/manifest.json` — PWA manifest for installability.

## Social / sharing
- `public/og-image.svg` — branded 1200×630 card. Note: some platforms prefer raster (PNG/JPG);
  convert before a major launch if OG previews render inconsistently.
- `twitter:card = summary_large_image`.

## Notes & next steps
- The site is a client-rendered SPA. Googlebot renders JS and reads JSON-LD, so indexing is
  fine for a single landing page. If crawl coverage or "crawl as static" becomes important,
  add pre-rendering (see `Architecture.md`).
- Canonical URLs use `https://www.aagomon.com` (set in `src/lib/site.ts`). Update there if the
  domain changes.
- Submit `sitemap.xml` in Search Console and Bing Webmaster Tools at launch.
