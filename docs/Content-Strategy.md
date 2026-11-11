# Content Strategy

## Goal
A visitor who lands cold should be able to answer, in order, within ~30 seconds:

1. **What is Aagomon?** → Hero: "Hotel operations, without the chaos."
2. **Who is it for?** → Problem (tools never built for them) + TrustedFor (small hospitality).
3. **How does it work?** → Solution (the calm flow) + Showcase (the product).
4. **Why trust it?** → WhyChoose (comparison) + honest pilot framing.
5. **How do I get it?** → Pilot (request access) + FAQ.

## Information hierarchy

Every section answers exactly one question, in order:

| Section | Answers |
|---|---|
| Hero | What is this? |
| TrustedFor | Who is it for? |
| Why Aagomon Exists | Why does it exist? |
| Problem | Why do I need it? |
| Solution | How does it work? |
| Transformation | How is my work different afterwards? |
| Features | What's inside (as relief, not density)? |
| Showcase | What does it look like? |
| Why Choose | What's the difference? |
| Trust | Why should I believe you? |
| FAQ | What else should I know? |
| Pilot | What should I do now? |

## Page narrative (top → bottom)
1. **Announcement bar** — pilot is open.
2. **Navbar** — sticky, glass on scroll, dark-mode toggle, primary CTA.
3. **Hero** — what Aagomon is, led by the problem (register / WhatsApp / spreadsheets) and the promise of calm.
4. **TrustedFor** — three honest trust signals (pilot, built-for-small, founder-led).
5. **Why Aagomon Exists** — operational-pain story from watching the front desk; not a founder bio.
6. **Problem** — the reality of paper / Excel / WhatsApp.
7. **Solution** — the one calm flow, step by step, with explicit downward handoff.
8. **Transformation** — before → after pairs (Manual Register → One Dashboard, etc.) tagged Clarity / Calm / Control / Confidence.
9. **Features** — ten focused modules, each described by how it changes the workday.
10. **Showcase** — product tour in device frames; the dashboard feels alive (status changes, toasts, ticks).
11. **Why Choose** — traditional vs Aagomon comparison table.
12. **Trust** — verified practices only: Pilot, Security, Cloud, Data Ownership, Backups, Human Support, Roadmap, Philosophy.
13. **FAQ** — grouped, accordion, honest answers.
14. **Pilot** — request-demo form + direct contact.
15. **Footer** — product / resources / legal / social.

## Tone rules
- Lead with the operator's pain, not the product's features.
- Be explicit that this is a pilot; set expectations, do not oversell.
- Answer objections inside the FAQ (pricing, OTA sync, offline, data, security).

## Product philosophy
Aagomon is **not** a generic Property Management System. It is a calm operating
system for small hospitality. Every decision reinforces three emotions:

- **Calm** — the day feels orderly, not chaotic.
- **Clarity** — anyone on the team can see what is happening.
- **Confidence** — the operator trusts the system and their team.

Optimize for **operational relief**, never for feature density. The emotional
arc visitors should feel is: **chaos → clarity → control → confidence**. Avoid
generic SaaS phrasing; every heading should communicate value on its own.

## Honesty guardrails
- No invented customers, stats, reviews, certifications, or awards.
- Pricing framed only as "free during pilot" with clear "not yet decided" notes.
- Roadmap items (OTA sync, direct booking) labelled as *future*, never as shipped.

## Legal & policies
All policy pages are data-driven from `src/data/legal.ts` and share one layout. They are
`noindex` and excluded from `robots.txt` and (mostly) the sitemap, since they carry little
search value but matter for trust and compliance.
