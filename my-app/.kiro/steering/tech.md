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
- PATCHWORK's optional real-time feature may add an **AWS-managed,
  serverless backend** (Amplify Gen 2 data/auth via AppSync+DynamoDB, or
  API Gateway WebSockets + Lambda + DynamoDB). Free-tier. Optional and
  non-blocking (graceful degradation if offline/alone).
- Prefer CSS/SVG + small JS for visuals/animation over heavy 3D libs
  (performance, mobile, matches the wireframe aesthetic). Any heavier
  dependency (e.g. a 3D or animation library) is a deliberate, discussed
  choice with clear justification — not a default.

## Hosting / deployment

- Dual-host history: **GitHub Pages** (permanent personal site) and
  **AWS Amplify Hosting** (the hackathon deployment, the current focus).
- Amplify is configured via a repo-root **`amplify.yml`** with
  `appRoot: my-app` (monorepo form), build `npm run build`, artifacts
  `my-app/build`. Amplify uses the committed `amplify.yml`, NOT the
  console's empty-build-command default.
- Amplify auto-deploys on push to **main** (continuous deployment).
- CRA sets `CI=true` on CI, treating ESLint warnings as errors — keep
  the source warning-clean so `CI=true npm run build` passes.
- **Agent Toolkit for AWS + the Amplify skill** must be set up (a
  hackathon requirement) and used; via its MCP server, verify approaches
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
