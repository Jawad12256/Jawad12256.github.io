---
inclusion: always
---

# Technology Stack and Constraints

Always inspect the actual repository + `package.json` before assuming
versions/scripts.

## Current stack (verified)

- **React 19** + **Create React App** (`react-scripts` 5). JavaScript +
  JSX + CSS (no TypeScript).
- **react-router-dom v6**, using **HashRouter** (routes `/`, `/gallery`,
  and — to be added — PATCHWORK). HashRouter chosen so deep links /
  refresh work on static hosting with no server rewrite rules.
- App nested in the **`my-app/`** subfolder of the repo.
- Styling: plain CSS with design tokens in `src/styles/tokens.css`
  (imported via `base.css`); no CSS framework.
- Shared **ModalContext** + one **ContentModal** render portfolio item
  details from a single normalised data source (`src/data/*` +
  `src/utils/normaliseContent.js`). Reuse these; never duplicate content.
- No state/data libraries. Only runtime deps beyond React: react-router.

## Architecture direction

- Keep the core portfolio **static and client-side**.
- PATCHWORK's optional real-time feature uses an **AWS-managed,
  serverless** layer. Target the new **AWS Amplify (Gen 3)** world:
  - For "live" shared state, two valid paths (decide per feature):
    - **Polling** a Gen 3 Postgres table via the **Data API** (PostgREST
      `/rest`). Gen 3's Data API has **no realtime subscriptions / no
      GraphQL** — "live" via this path means short-interval polling.
    - **True push** via **AWS AppSync Events** (serverless WebSocket
      pub/sub), wired to the Gen 3 app as a **custom integration**
      (`aws amplifygen3 integration connect`). This is NOT Gen 2; it is
      a standalone AWS service a Gen 3 app can use.
  - Preferred design: AppSync Events for push, with polling as the
    graceful-degradation fallback. Confirm AppSync Events free-tier
    limits before committing.
  - Free-tier. Optional and non-blocking (graceful degradation if
    offline/alone).
- Prefer CSS/SVG + small JS for visuals/animation over heavy 3D libs
  (performance, mobile, matches the wireframe aesthetic). Any heavier
  dependency (e.g. a 3D or animation library) is a deliberate, discussed
  choice with clear justification — not a default.

## Hosting / deployment

- Target the **new AWS Amplify (Gen 3)** for the hackathon deployment
  (GA 30 Nov 2026): one managed service = global CDN hosting + optional
  serverless **PostgreSQL 17** + **Better Auth** sign-in + an
  auto-generated **PostgREST Data API**. Driven by the `aws amplifygen3`
  CLI (needs AWS CLI **≥ 2.43.0**). Flat plans from **$0**.
- **GitHub Pages** remains the permanent personal site (separate host).
- Gen 3 build config lives in **`amplify.jsonc`** (NOT `amplify.yml` —
  that file is the older **Amplify Hosting** product). Monorepo root is
  set with `create --filter` / `app edit --root-dir` (NOT `appRoot`).
  SPA fallback + redirects go in `amplify.jsonc` (`routes`,
  `spa_fallback`). Commit `amplify.jsonc` (and `migrations/` if a backend
  is added); do NOT commit `.amplify/`, `.secrets/`, or
  `amplify.local.json`.
- **Create React App is a supported, auto-detected framework** in Gen 3,
  so no frontend-framework migration is needed. Build is still
  `npm run build` from `my-app/`.
- Migration note: moving off the existing `amplify.yml` / Amplify Hosting
  app to a Gen 3 app is a real deploy-setup change (and a backend can't be
  auto-imported — a Gen 3 Postgres backend starts fresh via SQL
  migrations). Plan it deliberately with the owner; don't flip it silently.
- CRA sets `CI=true` on CI, treating ESLint warnings as errors — keep
  the source warning-clean so `CI=true npm run build` passes.
- **Agent Toolkit for AWS + the Amplify skill** must be set up (a
  hackathon requirement) and used. Configured for Kiro in
  `my-app/.kiro/settings/mcp.json` (the `aws-mcp` server via
  `mcp-proxy-for-aws-cli`). Use `aws___retrieve_skill` (skill
  `aws-amplify`) and `aws___search_documentation` to verify approaches
  against current AWS docs before recommending them.

## Build and validation

- Build command: `npm run build` (from `my-app/`). Validate every change
  with `CI=true npm run build`; resolve errors before considering a task
  done. There is no live browser in the agent's environment — visual/
  interactive behaviour is verified by the human; state this honestly.

## Assets

- Reuse existing images/videos; verify import paths against real
  filenames (case-sensitive on Linux/CI). Don't duplicate assets.
- The agent cannot generate raster art (no image tooling beyond resizing
  with Pillow in a throwaway venv). Richer art/sprites/3D models must be
  owner-supplied (own or CC0). Inline SVG / CSS pixel-or-wireframe art is
  fine for the agent to author.

## Restrictions

- No secrets/credentials in source or logs.
- No unnecessary AWS services; keep within free tier; don't delete AWS
  resources or change billing without explicit approval.
- Do not reinstate Crafting Mode (removed; see product.md).
