# Design System

Defined in `src/index.css` via Tailwind v4 `@theme`. All colors, radii, shadows and easing
are tokens — no hard-coded values in components.

## Color
| Token | Light | Dark | Use |
| ----- | ----- | ---- | --- |
| `canvas` | `#faf9f7` | `#0a0c0f` | Page background (warm white / near-black) |
| `surface` | `#ffffff` | `#121519` | Cards, sheets |
| `ink` | `#16181d` | `#f3f5f8` | Primary text |
| `ink-soft` | `#3c414c` | `#c2c8d2` | Secondary text |
| `muted` | `#6b7280` | `#8a93a3` | Tertiary / captions (AA contrast ≈ 4.6:1) |
| `brand-500` | `#2f6bff` | `#5a8dfb` | Primary action, links |
| `emerald-500` | `#10b981` | `#34d399` | Success, "live", positive |
| `line` | `rgba(20,24,29,.09)` | `rgba(255,255,255,.1)` | Hairlines, borders |

Brand scale runs `50→900`. Emerald is the single secondary accent. Amber/violet appear only
inside the product mock to encode room statuses.

## Typography
- **Font:** Manrope (self-hosted via `@fontsource/manrope`) — geometric, calm, premium.
- **Scale:** fluid-ish via Tailwind sizes; hero is `text-4xl → lg:text-6xl`, section titles
  `text-3xl → md:text-[2.75rem]`. Generous `letter-spacing: -0.02em` on headings.
- **Feature settings:** `cv11`, `ss01` for a cleaner look.

## Radii & shadows
- Radii: `sm .5rem` → `3xl 2rem`. Cards use `rounded-2xl`; buttons/pills use `rounded-full`.
- Shadows: `soft` (subtle), `card` (lift on hover), `float` (showcase), `brand` (CTA glow).
- All shadows soften and tint in dark mode.

## Components
Reusable primitives in `src/components/ui/`:
- `Button` — `primary | secondary | ghost | outline` × `sm | md | lg`; renders `<Link>`,
  `<a>` (external) or `<button>` from one API; never leaks non-DOM props.
- `Badge`, `Icon` (40+ inline SVG icons), `Logo`, `Reveal` (scroll-in animation),
  `SectionHeading` (eyebrow + title + description).

## Motion
- Subtle only: scroll reveals, hover lift (`-translate-y-0.5`), a gentle hero float.
- All motion respects `prefers-reduced-motion` — disabled globally in CSS.

## Do / Don't
- **Do:** whitespace, strong type, one accent, glassmorphism on nav/cards.
- **Don't:** neon, cyberpunk, parallax abuse, random gradients, decorative clutter, over-animation.
