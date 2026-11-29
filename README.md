# Aagomon Official Website

Standalone public marketing site for **Aagomon Hospitality Operations System** by Nilachal Tech Solutions (Guwahati, Assam).

## Routes
- `/` — Landing & reception overview (`LandingPage.jsx`)
- `/product` — Operational modules (`ProductPage.jsx`)
- `/workflow` — Front-desk to housekeeping lifecycle & role overview (`WorkflowPage.jsx`)
- `/pricing` — Starter & Standard pilot pricing (`PricingPage.jsx`)
- `/contact` — Demo enquiry form (`ContactPage.jsx`)
- `/privacy`, `/terms` — Privacy policy & Terms of Service (`LegalPage.jsx`)

## Development
```bash
npm install
npm run dev
npm test
npm run build
```

## Environment Variables
Copy `.env.example` to `.env`:
- `VITE_APP_URL`: URL of the authenticated Aagomon PMS portal (e.g. `https://app.aagomon.com`).
- `VITE_BACKEND_URL`: API origin hosting the lead intake endpoint `POST /api/v1/public/marketing/inquiries`
  (e.g. `https://app.aagomon.com`). Leave empty for same-origin/proxy deployments; requests then go to
  `/api/v1/public/marketing/inquiries` on the site's own origin. Read at build time via `import.meta.env.VITE_BACKEND_URL`
  in `src/lib/api.js`, which sets the shared axios `baseURL` to `${VITE_BACKEND_URL}/api`.
