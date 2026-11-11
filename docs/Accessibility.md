# Accessibility

Target: **WCAG 2.1 AA**.

## What we do
- **Semantics:** real landmarks (`header`/`nav`/`main`/`footer`), heading hierarchy,
  `<section>` with descriptive ids, `<table>` with `<caption>` and scope for the comparison.
- **Skip link:** "Skip to content" appears on focus, first in DOM.
- **Keyboard:** all interactive elements are native `<button>`/`<a>`/`<input>`/`<select>`;
  visible `:focus-visible` ring (brand color) everywhere.
- **Mobile menu:** toggles `aria-expanded` and locks body scroll.
- **FAQ:** native `<details>`/`<summary>` accordion — works without JS, fully keyboard-able.
- **Forms:** every field has a `<label>`; required fields marked; focus moves naturally.
- **Color contrast:** `--color-muted` (#6b7280) ≈ 4.6:1 on canvas (passes AA for normal text);
  body text uses `ink`/`ink-soft` (well above 4.5:1).
- **Reduced motion:** global CSS disables animations/transitions and the hero float for
  `prefers-reduced-motion: reduce`.
- **Dark mode:** full token set; `color-scheme` set so form controls render correctly.
- **Images/SVG:** decorative SVGs are `aria-hidden`; the product mock is illustrative, not
  informational.
- **Language:** `<html lang="en">`.

## Checks to run before launch
- Keyboard-only pass: tab through nav, menu, FAQ, form, footer links.
- Screen-reader pass (VoiceOver/NVDA): headings list, skip link, form labels, table.
- axe DevTools / Lighthouse a11y audit — aim for 100.
- Verify focus order matches visual order; verify no element traps focus.

## Known limitations
- The animated product mock and reveal-on-scroll rely on JS; content remains in the DOM for
  assistive tech and crawlers even before animation completes.
