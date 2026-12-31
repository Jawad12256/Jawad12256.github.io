# Restyle & Motion System — Requirements

Spec for the whole-site restyle/retheme toward the bolder, more
breathable, high-contrast, animation-rich direction in
`design-language.md` — while keeping Jawad's identity (mint accent, dark
technical base, blueprint-grid background).

## Scope

**In scope**
- Typography & design tokens (incl. an A/B font decision via a toggle).
- Layout, hierarchy, whitespace and contrast polish across the existing
  pages (Home sections + Gallery) and shared components (navbar, hero,
  cards, sections, footer, marquee).
- A **motion system**: startup/intro animation, cursor-hover
  micro-interactions, a glitch effect (moderate-to-severe but not
  overused), and extending the existing scroll-reveal. All gated on
  `prefers-reduced-motion`.
- Evolving (not replacing) the existing blueprint-grid + spark
  background.

**Out of scope (deliberately deferred)**
- The PATCHWORK entry point and the PATCHWORK experience itself
  (separate spec).
- Any AWS backend / real-time feature.
- Content changes (copy, portfolio data). Visual/structural only.
- Changing the routing model (HashRouter stays).

## Constraints (from steering)

- React 19 + CRA, plain CSS with tokens in `tokens.css`. No CSS
  framework. **No new runtime dependency** without clear justification
  (fonts load via the existing Google Fonts `@import` in `base.css`, not
  as npm packages).
- Keep `CI=true npm run build` warning-clean.
- Mint accent `--accent: #3ee8a8` (hover `#5ff0b8`) stays the
  through-line. Dark base palette and blueprint-grid identity stay.
- The agent builds blind; the human verifies visuals. Expect tight
  iteration, especially on the font choice and glitch intensity.

## Requirements (EARS)

### R1 — Font direction (A/B)
- R1.1 The system SHALL offer two heading-font directions the human can
  compare on the real site:
  - **Option A:** JetBrains Mono everywhere (status quo; cohesive).
  - **Option B:** a bold display face for headings (`h1`–`h3`, eyebrows,
    nav logo, section titles) with JetBrains Mono retained for body and
    chips/meta.
- R1.2 A temporary, clearly-marked dev toggle SHALL switch between A and
  B live, without a rebuild, and SHALL be removed once the human picks.
- R1.3 Both options SHALL load fonts via the Google Fonts `@import`
  pattern already in `base.css` (no npm font packages).
- R1.4 WHEN the human selects an option, the losing option's font load
  and the toggle SHALL be removed so only the chosen face ships.

### R2 — Bolder, higher-contrast type & tokens
- R2.1 Headings SHALL read as bolder and more confident (heavier weight
  and/or the display face, tighter heading leading, larger top-end of
  the scale).
- R2.2 Colour contrast SHALL meet or exceed the current theme's; body
  text SHALL remain at least WCAG AA against its background.
- R2.3 Token changes SHALL stay in `tokens.css`; components SHALL keep
  referencing tokens, not hard-coded values.

### R3 — Breathable layout & hierarchy
- R3.1 Section rhythm, hero spacing and card grids SHALL gain more
  whitespace and clearer hierarchy without introducing horizontal
  overflow at any breakpoint.
- R3.2 Changes SHALL preserve existing responsive behaviour (the
  1000px / 860px / 760px / 480px breakpoints already in the CSS) and
  SHALL NOT regress mobile usability.
- R3.3 Section eyebrows / numbering (e.g. "01 // PROJECTS") SHALL be kept
  as an identity cue and may be made bolder.

### R4 — Startup / intro animation
- R4.1 On first load the site SHALL play a brief (<= ~1.2s), skippable,
  non-blocking intro animation consistent with the mint/wireframe
  identity.
- R4.2 It SHALL NOT block content: the page SHALL be interactive and
  content present underneath/immediately after; any overlay SHALL
  auto-dismiss and be dismissible by interaction.
- R4.3 It SHALL NOT replay annoyingly for returning visitors within a
  session (session-scoped suppression).
- R4.4 WHEN `prefers-reduced-motion: reduce`, the intro SHALL be
  skipped (content shown immediately, no motion).

### R5 — Cursor-hover micro-interactions
- R5.1 Interactive elements (nav links, cards, buttons, gallery items)
  SHALL have tasteful hover/focus motion beyond the current color/lift,
  consistent across components.
- R5.2 Hover motion SHALL be pointer-device-appropriate and SHALL have
  visible keyboard `:focus-visible` equivalents.
- R5.3 WHEN reduced motion is set, hover motion SHALL reduce to
  instant state changes (no transitions/transforms).

### R6 — Glitch effect
- R6.1 A CSS-first glitch effect SHALL be available, intensity
  **moderate-to-severe** (per owner), implemented with layered
  clip-path / text-shadow / transform keyframes.
- R6.2 It SHALL be used sparingly on a small set of elements (candidate:
  the nav wordmark and section eyebrows/titles), NOT site-wide, so it
  reads as deliberate, not noisy.
- R6.3 It SHALL fire in two modes: **periodic** (infrequent, randomised
  cadence) on some elements, and **on-scroll/reveal** on others.
- R6.4 It SHALL be reduced-motion gated (no glitch when reduced motion
  is set) and SHALL NOT cause layout shift (glitch stays within the
  element's box).
- R6.5 Intensity and firing cadence SHALL be tunable via CSS variables /
  documented tweak points so the human can dial it in by looking.

### R7 — Scroll-reveal (extend existing)
- R7.1 The existing one-time scroll-reveal (`.reveal`/`useReveal`) SHALL
  be kept and may be extended (e.g. slight stagger, apply to more
  blocks) without regressing the reduced-motion behaviour already
  present.

### R8 — Motion safety & performance (cross-cutting)
- R8.1 Every animation added SHALL honour `prefers-reduced-motion`.
- R8.2 Animations SHALL prefer GPU-friendly `transform`/`opacity` and
  SHALL clean up timers/listeners/rAF on unmount (matching the existing
  Background pattern).
- R8.3 No animation SHALL trap focus, block scrolling, or degrade
  Lighthouse/perf noticeably on mobile.

### R9 — Non-regression
- R9.1 The content modal, gallery masonry, marquee, and all existing
  functionality SHALL continue to work.
- R9.2 `CI=true npm run build` SHALL pass warning-clean after each task.
