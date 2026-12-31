# Restyle & Motion System — Tasks

Agent implementation checklist. Each task ends with
`CI=true npm run build` passing warning-clean (R9.2). Tasks are ordered
so the human can verify the font decision first.

> Status: COMPLETE. T1–T7 done. Owner chose Option B (Chakra Petch) at
> the T1 gate; T7 pinned it and removed the toggle + Space Grotesk.
> Post-review refinements also applied: spark tail-direction fix +
> subtle spark pulse; section titles/eyebrows now glitch periodically
> (not a single near-invisible on-reveal burst); longer left-to-right
> glitch-in intro with a larger wordmark. Glitch intensity/cadence and
> overall look remain open to further owner tuning.

- [x] **T1 — Font A/B scaffolding + toggle (R1)**
  - Add `--font-display` token (A: = `--font-primary`; B: display face)
    driven by `html[data-font]`.
  - Add Option B display face to the Google Fonts `@import` in
    `base.css`; point heading/eyebrow/nav-logo/section-title rules at
    `var(--font-display)`.
  - Build temporary `FontToggle.jsx` (+ scoped CSS), mounted in
    `AppShell`, flipping `data-font` with `localStorage` persistence and
    a clear "dev toggle" label.
  - _Verify:_ build clean; toggle flips fonts live.
  - **← Human visual gate: pick Option A or B (and, if B, confirm the
    display face).**

- [x] **T2 — Token tuning for bolder/breathable type (R2, R3)**
  - Nudge `--text-3xl/2xl`, heading weight and leading; strengthen
    `.section__eyebrow`/`.section__title`.
  - Increase section/hero whitespace via existing spacing tokens.
  - _Verify:_ no horizontal overflow at 1000/860/760/480px; build clean.

- [x] **T3 — Cursor-hover micro-interactions (R5)**
  - Add consistent hover/focus motion (nav links, cards, buttons,
    gallery items) with `:focus-visible` parity.
  - Extend reduced-motion blocks to neutralise the new motion.
  - _Verify:_ keyboard focus visible; reduced-motion = instant; build
    clean.

- [x] **T4 — Glitch system (R6)**
  - Implement the reusable glitch (pseudo-element slices, CSS-var
    tunable intensity/cadence), periodic mode on the nav wordmark,
    on-reveal mode on section eyebrows/titles (via `useReveal`).
  - Reduced-motion gate; no layout shift; document tweak points.
  - _Verify:_ build clean.
  - **← Human visual gate: judge glitch intensity/cadence; dial via the
    documented CSS vars.**

- [x] **T5 — Startup / intro animation (R4)**
  - Build `Intro.jsx` (+ scoped CSS), mount once in `AppShell`;
    non-blocking overlay, auto-dismiss ~1.0–1.2s, dismiss on
    interaction, `sessionStorage` once-per-session, reduced-motion early
    return.
  - _Verify:_ content never gated; reduced-motion skips it; build clean.
  - **← Human visual gate: judge intro timing/feel.**

- [x] **T6 — Scroll-reveal extension (R7)**
  - Optional stagger + extend reveal to a few more blocks; keep
    reduced-motion path.
  - _Verify:_ build clean.

- [x] **T7 — Cleanup + consistency pass (R1.4, R8, R9)**
  - After the font pick: remove the losing font `@import`, delete
    `FontToggle.jsx` + its CSS and the AppShell mount, pin the chosen
    `--font-display`.
  - Sweep for hard-coded values that should be tokens; confirm all
    animations are reduced-motion gated and clean up listeners/timers.
  - Full non-regression check: modal, gallery, marquee, routes.
  - _Verify:_ `CI=true npm run build` clean; no console errors noted in
    code review.

## Human-in-the-loop gates (what the owner does)

These are the review/decision points, not chores:
1. After **T1**: pick font Option A or B (visual).
2. After **T4**: judge glitch intensity/cadence (visual).
3. After **T5**: judge intro timing/feel (visual).
4. Final: confirm the overall look before the PR is considered done.

Per workflow steering + owner preference: once this task list is
approved, the agent executes the tasks in one batch, pausing only to
surface the visual gates above (since the agent builds blind and cannot
self-verify look).

## Notes on sequencing vs blind build

The agent cannot see rendered output. To keep quality with the human in
the loop, the agent will: implement a task, build it clean, push, and
explicitly call out the visual gates so the owner can look on a running
instance / preview. Non-visual correctness (build, structure,
reduced-motion wiring, cleanup) the agent verifies itself.
