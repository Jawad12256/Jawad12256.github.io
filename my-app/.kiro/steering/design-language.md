---
inclusion: always
---

# Design Language

The visual/interaction direction for the overhaul. Inspiration: the AWS
Student Builder Group Northumbria site (awsnorthumbria.com) — adopt its
strengths, but keep Jawad's identity.

## Principles (adopt from the inspiration)

- **High contrast, bold.** Strong foreground/background contrast, bold
  symbols and type, confident colour.
- **Breathable.** Generous whitespace, minimal clutter, clear hierarchy.
  Let content breathe; don't crowd the screen (especially on mobile).
- **Motion as polish, not noise:**
  - a tasteful **startup / intro animation** on first load,
  - **cursor-hover animations** on interactive elements,
  - a **glitch effect** that fires periodically on some elements and
    on-scroll on others,
  - **scroll-reveal** transitions (already present; keep/extend).
  All motion must respect `prefers-reduced-motion`.
- **AWS-brand-adjacent cues** where appropriate (clean geometric style,
  confident iconography) WITHOUT copying AWS branding wholesale or
  implying endorsement.

## Keep Jawad's identity (do NOT just clone the inspiration)

- **Mint accent stays** the signature colour: `--accent: #3ee8a8`
  (hover `#5ff0b8`). It should remain the through-line of the brand.
- Existing dark, technical base palette (tokens in `tokens.css`):
  bg `#0a0c10`, raised `#12151b`, heading `#eef1f5`, body `#c9d1dc`,
  dim `#5b6472`, borders `#232833`/`#343b48`.
- The subtle **blueprint-grid background** with mint edge glow is part
  of the identity — keep/evolve it (it reads as engineering + Matrix).

## Open design decisions (revisit early)

- **Font:** currently JetBrains Mono. Open question whether to change or
  add a display face for headings to get the bolder look. Decide
  deliberately; if adding a font, load via the existing Google Fonts
  `@import` pattern in `base.css`. (The pixel font "Press Start 2P" was
  removed with Crafting Mode.)
- **Glitch effect:** implement with layered clip-path / text-shadow
  keyframe technique (CSS-only where possible). Scope it so it's
  tasteful, not seizure-inducing; gate on reduced-motion.
- **Startup animation:** brief, skippable/non-blocking, must not delay
  content for returning visitors unreasonably.

## Tooling note (honesty about what the agent can/can't do)

- The agent builds blind (no live browser here); the human verifies
  visuals each iteration — expect tight iteration loops on anything
  visual.
- Prefer **CSS/SVG + small JS** for animation and the PATCHWORK
  wireframe look over heavy 3D libraries, for performance, mobile-
  friendliness, and because it matches the Matrix-wireframe vision.
  (A 3D lib like react-three-fiber is possible but heavier and needs
  owner-sourced assets; treat as a deliberate, discussed choice, not a
  default.)
- No new runtime dependency without clear justification.
