# Release Notes — Aagomon Website v2 (Pilot Launch)

**Status:** Production-ready for pilot launch (mailto dependency removed).
**Date:** 2026-07-20

## What this release delivers

A refined, calm marketing site for hotel owners plus a real backend for demo
requests — replacing the prototype `mailto:` flow.

### Marketing site (v2)
- Hero reframed around operational relief; dashboard is now a calm, ~95% static
  mockup (no competing animations).
- New sections: *Why Aagomon Exists*, *Transformation* (Before → After),
  *Trust* (verified-only), plus a calm→interactive split where the Product Tour
  carries all rich, live demonstrations.
- Consistent "Request a demo" CTA → `#pilot`; accessible form validation.

### Backend (new)
- **Cloudflare Worker** (`worker/`) handling `POST /api/pilot`.
- **D1 (SQLite)** stores every request — no lead is ever lost.
- **Resend** emails the founder on each submission (best-effort; failure never
  drops the lead).
- Spam controls: hidden honeypot field + per-IP rate limit (5 / 10 min).
- Full client-side states: loading, success, error — submitted without leaving
  the page, with focus management and live-region announcements.

## Verification performed
- `npm run build` ✅ · `npm run lint` ✅ · Worker `tsc --noEmit` ✅
- Live Worker smoke test: health `200`, valid POST stored `ok:true`,
  honeypot silent `ok:true`, invalid → field errors, rate limit → `429` on 6th.

## Go / No-Go
**GO** for pilot launch. Remaining items are documented as known limitations
and post-launch priorities, not blockers.

## Deploy order
1. `worker/wrangler.jsonc` → set D1 `database_id`, vars.
2. `wrangler d1 migrations apply aagomon-pilot --remote` + `wrangler secret put RESEND_API_KEY`.
3. `wrangler deploy`.
4. Add `/api/*` Worker route on the site zone.
5. Build & deploy `dist/` to the same zone.

See `DEPLOYMENT.md` for full steps.
