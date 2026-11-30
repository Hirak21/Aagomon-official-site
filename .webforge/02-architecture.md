# 02 — Technical & SEO Architecture (AaaS Edition)

## 1. Stack Selection & Rationale
- **Framework:** Vite 6 + React 19 + React Router DOM v7 (preserving all existing routes, tests, and `POST /v1/public/marketing/inquiries` CEO intake API).
- **Styling & Typography:** Tailwind CSS v3.4 + CSS tokens (`--background: #FAF8F5`, `--primary: #4C2C10`, `--brand: #59160D`, `--gold-strong: #845B15`), `@fontsource-variable/lora`, `@fontsource-variable/inter`, `Noto Serif Bengali`.
- **Motion:** Subtle GSAP + ScrollTrigger glide (`useGsapReveal`) with `prefers-reduced-motion` and `opacity: 1` initial visibility guarantee + interactive autonomous replay state transitions. 3D/WebGL forbidden.

## 2. Updated Component Tree
```text
src/components/marketing/
├── MarketingShell.jsx             # Clean sticky editorial header, mobile drawer, AaaS footer
├── HeroAgentStage.jsx             # Single-frame architectural live runtime preview (AS/HI/EN WhatsApp, domain_events, room/folio state)
├── TransformationSection.jsx      # Sticky editorial thesis + hairline SaaS vs AaaS rows
├── AutonomousChainSection.jsx     # Interactive 5-stage WhatsApp -> Hold -> PIN -> Ticket -> UPI replay
├── InteractiveWorkbench.jsx       # 5-tab stateful sandbox + live domain_events trace strip
├── AgenticPillarsSection.jsx      # 3-Pillar AaaS Digital Workforce
├── LifecycleComparisonSection.jsx # Execution Delta matrix (Legacy SaaS vs Aagomon AaaS)
├── PropertyFitAndLedger.jsx       # Real-property fit + Runtime module ledger
├── FaqSection.jsx                 # AaaS, pricing, GST, OTA iCal & security FAQs
└── ClosingCtaBand.jsx             # High-conviction deployment/demo CTA
```
