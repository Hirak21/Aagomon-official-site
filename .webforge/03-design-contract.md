# 03 — Creative Direction & Design Contract (Flagship Editorial AaaS Redesign)

## 1. Aesthetic Thesis
**Architectural Restraint Meets Autonomous Precision:** Anchored by Aagomon's authentic brandkit (`#FAF8F5` Warm Cream paper, `#FFFFFF` crisp gallery surfaces, `#4C2C10` Soil Brown ink, `#59160D` Maroon accent, `#845B15` / `#C58D43` Brass hairline trim, `Lora Variable` display serif, `Inter Variable` tabular UI sans) with strict **90/10 discipline**. Rather than stock hotel photos overlaid with sticker cards or repetitive rounded SaaS grids, the page pairs generous architectural whitespace (`py-20 sm:py-28`), flush `1px` hairline structural divisions, and a calm real-time Aagomon Agent Stage that lets working execution sell the product.

## 2. Hero Concept & Constraints (Replaces Cluttered 2-Column Sticker Hero)
- **Layout:** Centered, generous editorial hero (`max-w-4xl` copy block above a `max-w-5xl` machined **Live Agent Stage**).
- **Headline (Strictly 1–2 Lines on Desktop):** `Hospitality runs itself.` / `Your desk stays calm.` (`clamp(2.45rem, 5.1vw, 4.35rem)`, `leading-[1.06]`, `-0.03em` tracking).
- **Subheadline:** Crisp 2-sentence AaaS thesis contrasting passive SaaS buttons with Aagomon's autonomous digital workforce.
- **Actions (Maximum 2):**
  1. Primary CTA (`bg-brand text-white`): `Book a Live Demo` -> `/contact`
  2. Secondary Interactive Trigger (`border-border bg-card`): `Try Live Sandbox` -> `#workbench`
- **Visual Anchor (`HeroAgentStage`):** A refined, minimal single-frame 3-column architectural command stage featuring Aagomon's official monogram (`aagomon-mark-dark.png`), live trilingual WhatsApp trigger (`Assamese / Hindi / English`), real-time `domain_events` trace, and synchronized room/folio state — zero stock reception photos and zero pasted sticker cards.

## 3. Section Rhythm (Zero Repeated Card Grids)
1. **Hero + Live Agent Stage (`LandingPage.jsx`):** Centered display typography + single architectural live execution stage.
2. **The Shift: `SaaS → AaaS` (`TransformationSection.jsx`):** Sticky editorial left thesis + flush `1px` hairline comparison rows on the right (no puffy card wrappers).
3. **Live AaaS Loop (`AutonomousChainSection.jsx`):** Interactive 5-stage playable workflow (`WhatsApp → Bridge Hold → Arrival PIN → Housekeeping/Kitchen → Split Billing`) inside a refined hairline stage.
4. **Interactive AaaS Sandbox (`InteractiveWorkbench.jsx` `#workbench`):** Museum-grade framed 5-tab interactive simulator with live `domain_events` telemetry strip.
5. **Workforce Architecture (`AgenticPillarsSection.jsx`):** Flush 3-column `1px` hairline specification matrix (`border-y divide-x`, no repetitive rounded cards).
6. **Legacy SaaS vs. Aagomon AaaS Matrix (`LifecycleComparisonSection.jsx`):** High-legibility tabular comparison.
7. **Built for Real Properties & Capability Index (`PropertyFitAndLedger.jsx`):** Interactive property switcher + hairline capability index (`Core Always-On` vs. `Runtime Toggle` vs. `CLI & Onboarding`).
8. **Plain-Spoken FAQ + High-Conviction Closing CTA + Clean 4-Column Footer.**

## 4. WCAG AA Contrast & 90/10 Restraint
- `--background`: `#FAF8F5` (`36 33% 97%`) & `--card`: `#FFFFFF` (~90% of visual field)
- `--primary`: `#4C2C10` (`11.83:1` vs cream) | `--brand`: `#59160D` (`12.82:1` vs cream — reserved strictly for primary CTAs, active stage markers & key focal emphasis)
- `--gold-strong`: `#845B15` (`5.68:1` vs cream, `6.02:1` vs white) | `--muted-foreground`: `#80644B` (`5.09:1` vs cream)
- `--border`: `#DCD8D0` (`1px` structural hairlines)
