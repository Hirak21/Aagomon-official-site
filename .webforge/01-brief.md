# 01 — Project Brief & Brand Plan: Aagomon (AaaS — Agent-as-a-Service)

## 1. Core Positioning Shift: SaaS → AaaS
- **Category Definition:** **AaaS — Agent-as-a-Service for Hospitality Operations** (NOT SaaS, NOT a passive booking dashboard).
- **Messaging Principle:** *Old SaaS gives staff more buttons to click. Aagomon AaaS does the work.*
- **What Aagomon Actually Runs Autonomously:**
  An active digital workforce coordinating front-desk enquiries, trilingual Assamese/Hindi/English WhatsApp bookings (15-min ACID holds + UPI deep links + salted-HMAC 6-digit Arrival PINs), live room-state locks, auto-dispatched SLA housekeeping & kitchen tickets, two-way tokenized OTA iCal sync, and largest-remainder integer-paise Cash/UPI split billing.

## 2. Reference Audit & Brand Plan
- **Structural & Cleanliness Base (`/home/hrk/Projects/Aagomon-Official-Site`):** Preserves warm cream (`#FAF8F5`) + crisp white (`#FFFFFF`) surfaces, Soil Brown (`#4C2C10`), Maroon (`#59160D`), WCAG-verified Brass (`#845B15` / `#D2A441`), `Lora Variable` + `Inter Variable`, zero SaaS gradients, and all route/API contracts (`POST /v1/public/marketing/inquiries`).
- **Domain Proof & Copy Sources (`/home/hrk/Projects/Aagomon-markenting`, `/home/hrk/Projects/aagomon-website`, `/home/hrk/Projects/AAGOMON-Hospitality-OS-SAAS-Software`):** Grounds every claim in real shipped architecture (WhatsApp M2M Bridge, `domain_events` outbox, `agent_tickets`, `folio_math.py`, `kyc.py`, `ical_sync.py`, `public_connector.py`, `cli/aagomon.py`).

## 3. Component & Page Map
1. **Hero (`LandingPage.jsx` + `HeroAgentStage.jsx`):** Centered editorial AaaS category statement (`Agent-as-a-Service · Hospitality`), crisp 2-line display headline (`Hospitality runs itself. / Your desk stays calm.`), SaaS-vs-AaaS subheadline (`Old SaaS gives staff more buttons to click...`), 2 actions (`Book a Live Demo` -> `/contact`, `Try Live Sandbox` -> `#workbench`), anchored visually by the single-frame architectural `HeroAgentStage` (no stock photos or sticker cards).
2. **The Shift: Legacy SaaS → Aagomon AaaS (`TransformationSection.jsx`):** Side-by-side operational contrast (`Legacy SaaS: Manual Clicks` vs. `Aagomon AaaS: Autonomous Execution`).
3. **Live Agentic Execution Trace (`AutonomousChainSection.jsx`) + 5-Tab Workbench (`InteractiveWorkbench.jsx`):** Interactive end-to-end replay (`WhatsApp Message -> Bridge Inventory & 15m Hold -> UPI & Arrival PIN -> SLA Housekeeping/Kitchen Dispatch -> Split Cash/UPI Settlement`) plus live stateful sandbox with event-stream telemetry.
4. **Agentic Workforce & Execution Matrix (`AgenticPillarsSection.jsx` + `LifecycleComparisonSection.jsx`):** Three deterministic AaaS pillars + Legacy SaaS vs. Aagomon AaaS comparison table.
5. **Operational Proof, Property Fit & FAQ (`PropertyFitAndLedger.jsx` + `FaqSection.jsx`):** Built for real properties (`2–40+ rooms`, mobile-first, zero staff friction) + Core Always-On vs. Runtime-Toggleable module ledger + transparent pricing/FAQ.
6. **Subpages (`/product`, `/workflow`, `/pricing`, `/contact`, `/privacy`, `/terms`):** Preserved route headings and API contracts elevated with AaaS terminology and structured JSON-LD metadata.
