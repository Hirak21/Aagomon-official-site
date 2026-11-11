# Deployment Guide — Aagomon Website + Pilot API

This covers deploying the static marketing site and the pilot-request backend
(Cloudflare Worker + D1 + Resend).

---

## 1. Frontend (static site)

```bash
npm install
npm run build        # outputs to dist/ (25.9 KB gzip app bundle)
npm run lint         # oxlint
```

Deploy `dist/` to any static host. Recommended: **Cloudflare Pages** on the same
zone as the API so `/api/*` is same-origin (no CORS).

---

## 2. Backend (Cloudflare Worker)

### Prerequisites
- Cloudflare account (free tier is enough for pilot volume).
- `wrangler login` authenticated.
- A [Resend](https://resend.com) account + API key (free tier: 3,000 emails/mo).

### Create the D1 database
```bash
cd worker
wrangler d1 create aagomon-pilot
```
Copy the returned `database_id` into `worker/wrangler.jsonc`
(`d1_databases[0].database_id`), replacing `REPLACE_WITH_YOUR_D1_ID`.

### Apply the schema (remote)
```bash
cd worker
wrangler d1 migrations apply aagomon-pilot --remote
```

### Configure secrets & vars
```bash
wrangler secret put RESEND_API_KEY        # paste your Resend key
```
Edit `worker/wrangler.jsonc` `vars`:
- `NOTIFY_EMAIL` — founder/team inbox that receives lead emails.
- `ALLOWED_ORIGIN` — the site origin (`https://www.aagomon.com`). Used only as a
  CORS fallback; same-origin requests need no CORS.

### Resend sender domain
The Worker sends from `pilot@aagomon.com`. In the Resend dashboard, either
verify the `aagomon.com` domain, or temporarily use Resend's verified sender
(`onboarding@resend.dev`) until the domain is verified.

### Deploy
```bash
cd worker
wrangler deploy
```

### Route the API (same origin)
On the Cloudflare dashboard, add a **Worker route** so the site's zone serves
`/api/*` from this Worker, e.g.:
- Pattern: `aagomon.com/api/*` (or `www.aagomon.com/api/*`)
- Zone: `aagomon.com`

This keeps the form request same-origin and avoids CORS entirely. If you instead
expose the Worker on a separate subdomain (`api.aagomon.com`), set
`ALLOWED_ORIGIN` to the site origin and the Worker's CORS handler will permit it.

---

## 3. Local development

```bash
cp worker/.dev.vars.example worker/.dev.vars   # add your RESEND_API_KEY
# terminal 1 — frontend
npm run dev
# terminal 2 — worker (Vite proxies /api -> http://localhost:8787)
cd worker && npm run dev
```
Local D1 state is created automatically on first `wrangler dev --local`.

---

## 4. Verification after deploy
```bash
curl https://www.aagomon.com/api/health        # -> {"ok":true}
# Submit the live form once and confirm a lead row appears in D1
# and a notification email arrives at NOTIFY_EMAIL.
```
