# Changelog

All notable changes to the Aagomon website and pilot API are documented here.

## [2.0.0] — 2026-07-20 · Pilot Launch

### Added
- Cloudflare Worker backend (`worker/`) for `POST /api/pilot`.
- D1 database schema (`migrations/0001_init.sql`) storing pilot requests.
- Founder email notification via Resend (best-effort, fail-open).
- Spam protection: honeypot field + per-IP rate limiting (5 requests / 10 min).
- Async form submission with loading / success / error states (no page leave).
- `worker/wrangler.jsonc`, `worker/tsconfig.json`, `.dev.vars.example`.
- `DEPLOYMENT.md`, `RELEASE_NOTES.md`.
- Vite dev proxy: `/api` → `http://localhost:8787`.

### Changed
- **Pilot form** no longer opens the visitor's email client; submits to the
  backend and shows inline success/error with focus + `aria-live` handling.
- Hero dashboard is now a calm, ~95% static mockup (removed continuous fake
  activity). Only the Product Tour dashboard remains interactive.
- CTA copy unified to "Request a demo" → `#pilot`.

### Fixed
- Earlier `SearchAction` removed from `webSiteJsonLd` (no site search exists).
- Added `rel="canonical"` link.

### Accessibility
- Form keeps labeled fields, `autocomplete`, inline `aria-describedby` errors,
  focus-first-error, persistent `aria-live` status region, and reduced-motion
  safety. Honeypot is `aria-hidden` and out of the tab order.

## [1.0.0] — Pilot-stage prototype
- Initial Vite + React + Tailwind v4 marketing site (CSR SPA).
- Mailto-based pilot capture (replaced in 2.0.0).
