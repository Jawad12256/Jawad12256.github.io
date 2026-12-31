# Restyle & Motion System — Design

How the requirements are met, grounded in the current code
(`tokens.css`, `base.css`, `components.css`, `background.css`,
`Background.jsx`, `Section.jsx`/`useReveal`, `NavBar.jsx`).

## Guiding approach

Evolve, don't rebuild. The existing theme is already token-driven, dark,
mint-accented, with a blueprint-grid background, scroll-reveal, and
reduced-motion handling throughout. The restyle turns the dials toward
"bolder + breathable + more motion" and adds a glitch system — reusing
the established patterns (CSS tokens; GPU transform/opacity; rAF/timer
cleanup; `prefers-reduced-motion` gating).

## 1. Typography & the A/B font toggle (R1, R2)

### Mechanism
- Add BOTH font families to the Google Fonts `@import` in `base.css` for
  the duration of the A/B test. JetBrains Mono stays. Option B's display
  face is added as a second `@import` family.
- Introduce a token that drives headings:
  - `--font-primary` (unchanged): JetBrains Mono — body, chips, meta,
    code-like UI.
  - `--font-display` (new): the heading face. In **Option A** it is set
    equal to `--font-primary`; in **Option B** it is the display face.
- Headings/eyebrows/nav-logo/section-title CSS switch from
  `var(--font-primary)` to `var(--font-display)`.

### The toggle (temporary, dev-only, removable)
- A small fixed-position control (bottom corner, clearly labelled
  "FONT: A / B — dev toggle") rendered only while the decision is open.
- It flips a `data-font="a|b"` attribute on `<html>`; CSS defines
  `--font-display` per attribute. No rebuild, instant switch, persists
  in `localStorage` so refreshes keep the choice while comparing.
- Implemented as one isolated component (`FontToggle.jsx`) + a scoped
  CSS block, both deleted in the cleanup task once the owner picks.
- **Candidate display faces for Option B** (both on Google Fonts; final
  pick is the owner's, but the toggle will ship one concrete choice to
  judge, with the code structured so swapping the family is a one-line
  change):
  - *Space Grotesk* — geometric, techy, pairs cleanly with mono; or
  - *Chakra Petch* — squared/techno, more "AWS-brand-adjacent" and
    closer to the wireframe/Matrix feel.
  Default shipped in the toggle: **Space Grotesk** for B, with Chakra
  Petch noted as the alternate the owner can request. (Owner may pick
  either in the visual review.)

### Token tuning (R2)
- Nudge the top of the type scale up for impact (`--text-3xl`,
  `--text-2xl`), keep heading `line-height: 1.2` or tighten to ~1.15 for
  display.
- Increase heading weight (display face at 600–700).
- Verify body (`--text-body #c9d1dc` on `--bg #0a0c10`) remains AA
  (it comfortably exceeds AA already); keep dim text for non-essential
  meta only.

## 2. Breathable layout & hierarchy (R3)

- Increase section vertical rhythm and hero spacing via existing spacing
  tokens (favour `--space-10/12` where sections feel tight). No new
  layout primitives.
- Strengthen `.section__eyebrow` / `.section__title` (weight, letter
  spacing) so numbered eyebrows read as a confident system.
- Keep every existing breakpoint and grid rule; changes are additive and
  checked for horizontal overflow. No change to `.container` width math.

## 3. Startup / intro animation (R4)

- New isolated component `Intro.jsx` + scoped CSS, mounted once in
  `AppShell`. A brief mint "system boot / wireframe draw" overlay
  (e.g. a mint line sweep + logo glitch-in), `position: fixed`,
  `pointer-events: none` after the first moment, auto-dismiss ~1.0–1.2s.
- Content renders underneath immediately (overlay never gates render);
  overlay fades out and unmounts. Dismissible by any key/click/scroll.
- Session suppression via `sessionStorage` flag so it plays once per
  session (R4.3).
- `prefers-reduced-motion`: component mounts nothing (early return) —
  content shown instantly (R4.4).
- Isolation: delete the component + its CSS + the one AppShell mount to
  remove entirely (mirrors the Background component's removability).

## 4. Cursor-hover micro-interactions (R5)

- Add a consistent hover/focus motion vocabulary in `components.css`:
  building on the existing `translateY(-2px)` lift, add e.g. a mint
  underline-grow on nav links, a subtle border-glow/scale on cards and
  gallery items, and a press affordance on buttons.
- All via `transform`/`opacity`/`box-shadow` transitions already used.
- `:focus-visible` mirrors every hover so keyboard users get the same
  affordance (pattern already present on cards/modal).
- Extend the existing reduced-motion blocks to zero out the new
  transitions/transforms (R5.3).

## 5. Glitch effect (R6)

### Technique (CSS-first)
- A reusable `.glitch` wrapper with `data-text` duplicated via
  `::before`/`::after` pseudo-elements, offset with `clip-path` insets +
  `transform` + mint/contrast `text-shadow`, animated by keyframes. No
  layout shift (pseudo-elements are absolutely positioned within the
  element box). Moderate-to-severe amplitude per owner.
- Tunable via CSS vars at the top of the glitch CSS block:
  `--glitch-intensity` (slice offset/shadow magnitude),
  `--glitch-duration`, `--glitch-gap` (idle time between bursts).

### Firing modes (R6.3)
- **Periodic:** a keyframe with a long mostly-idle timeline so the
  glitch bursts briefly then rests (randomised per-element via an inline
  `animation-delay`). Applied to the nav wordmark.
- **On-scroll/reveal:** a `.glitch--on-reveal` variant that runs one
  burst when the element enters the viewport, reusing the existing
  `useReveal` observer (add a one-shot class). Applied to section
  eyebrows/titles.
- Sparing usage only (wordmark + section eyebrows/titles), never on body
  copy — satisfies "not overused".

### Safety (R6.4)
- Entire glitch CSS wrapped so that under `prefers-reduced-motion` the
  pseudo-elements are hidden and animations removed; the plain text
  remains perfectly legible.

## 6. Scroll-reveal (R7)

- Keep `useReveal` + `.reveal`. Optionally add a small stagger by
  passing an index-based `transition-delay`, and extend reveal to a few
  more blocks (hero actions, card grids) if it reads well. Reduced-motion
  path unchanged.

## 7. Motion safety & performance (R8) — cross-cutting

- Every new animation: `transform`/`opacity` first; `will-change` only
  where justified; timers/listeners/rAF cleaned up on unmount (follow
  `Background.jsx`).
- Reduced-motion is a hard gate on intro, glitch, hover motion, and any
  stagger.

## Files touched (anticipated)

- `src/styles/tokens.css` — `--font-display`, scale/weight nudges.
- `src/styles/base.css` — font `@import`(s); heading rules use
  `--font-display`.
- `src/styles/components.css` — hierarchy/whitespace, hover vocabulary,
  glitch block, reduced-motion extensions.
- `src/components/FontToggle.jsx` (new, temporary) + scoped CSS.
- `src/components/Intro.jsx` (new) + scoped CSS; mounted in
  `src/layout/AppShell.jsx`.
- `src/components/Glitch.jsx` (new small helper) OR a plain class applied
  in `NavBar.jsx` / `Section.jsx` — decide during build (prefer a tiny
  helper so `data-text` stays in sync with children).
- `src/hooks/useReveal.js` — optional one-shot glitch-on-reveal hook or
  flag (non-breaking).

## Risks / notes

- Blind build: font look, glitch intensity, and intro timing need the
  owner's eyes. The toggle + CSS tweak points exist precisely to make
  those adjustable without code spelunking.
- Keep each change independently buildable so a visual issue is easy to
  bisect.
