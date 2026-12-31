---
inclusion: always
---

# PATCHWORK — the live cloud-teaching experience

## Name & framing

The experience is called **PATCHWORK**. It must read to visitors as a
**live, interactive cloud-teaching experience** — not a static gimmick
or a game for its own sake. The name plays on: patching
(security/DevOps), work(shop), and the patchwork of disciplines in
Design Engineering. Surface the "live cloud teaching" framing in the
entry point(s) and the intro.

## The vision

An **isometric view of Jawad's "personal workshop"** — a room that
represents him: e.g. a 3D printer, a projector, an engineering
workbench, a database, a supercomputer/server, etc. Visual style is
**"Matrix"-inspired wireframes**: clean wireframe forms with animated,
smooth lines / sparks pulsing between the objects so the room reads as a
connected SYSTEM.

### Narrative hook (teaching device)

Hackers have found security vulnerabilities in the workshop and are
wreaking havoc. To fix it, the visitor **inspects different areas** of
the workshop. Each inspected area does two things:

1. **Portfolio link:** opens the real portfolio item related to that
   area (e.g. the projector ↔ private tutoring), reusing the EXISTING
   ContentModal / portfolio data (single source of truth — never
   duplicate project content).
2. **Cloud/DevOps lesson:** teaches one fundamental concept tied to that
   area's "vulnerability" or "fix".

## Cloud/DevOps concepts to teach (brainstorm — not final)

**Teaching is not constrained to our own architecture.** The workshop is
a narrative device. A concept is worth teaching if it's a good, accurate
lesson tied to an area's "vulnerability" or "fix" — it does NOT have to
appear in how this site is actually hosted. Teaching VPCs, WAF, or
identity is fine even though our Gen 3 stack may not use them directly.
If a taught concept happens to match our real architecture, that's a
happy bonus, not a requirement. (Conversely, where we DO use something
real — e.g. Postgres + row-level security, a managed firewall,
preview/production environments, flat-rate pricing — leaning on it makes
the lesson more authentic.)

Balance breadth vs depth; a handful done well beats many shallow ones.
Candidate lessons (mix of general cloud and things our Gen 3 stack
genuinely uses):
- **VPCs** — network isolation / segmentation. (General; teach freely.)
- **Identity & auth** — who's allowed in. Frame generically, or via
  **Better Auth** (what Gen 3 actually uses) rather than Cognito if we
  want it to match our stack.
- **Data stores & access patterns** — e.g. relational vs key-value, and
  why the wrong store causes bottlenecks. Our Gen 3 backend is
  **PostgreSQL**, so a relational framing is authentic.
- **Row-level security (RLS)** — authorization living in the database
  (a real Gen 3 behaviour; strong "patch the vulnerability" fit).
- **Firewall at the edge (AWS WAF)** — filtering malicious traffic.
  Gen 3 ships a managed firewall on by default, so this maps to reality.
- **CapEx → OpEx** — pay-as-you-go vs big upfront hardware spend (core
  Cloud Practitioner value prop; Gen 3's flat $0+ plan is a concrete
  example).
- **Real-time sync: push vs poll** — teachable via PATCHWORK's own live
  feature (AppSync Events push, or Data API polling).
Map each to a workshop object/area. Keep explanations short, correct,
and jargon-aware (Jawad teaches, so pitch it as a good teacher would).

## Balance: portfolio vs cloud teaching

Deliberately balance "here's my portfolio" with "here's a fun thing
about cloud". Neither should drown the other. An inspected area should
make both available without forcing the lesson on someone who just
wants the portfolio item (and vice versa).

## Real-time / multi-user (the hackathon differentiator)

Intent: make PATCHWORK genuinely LIVE, so simultaneous visitors can
interact through the cloud — this is the technical-innovation headline.
**Scope it tightly** (one meaningful real-time feature, not everything
multiplayer). Candidate: a shared live "defense/patch" state — e.g.
visitors worldwide patching vulnerabilities update a shared, live
counter / map / pulsing node on the wireframe that everyone sees in real
time. This both teaches real-time cloud data sync AND is small enough to
ship.

Implementation options under the new Amplify (Gen 3). Verified against
current AWS docs via the Agent Toolkit MCP server:
- **Gen 3 Data API (poll).** Gen 3's data layer is **PostgreSQL + a
  PostgREST HTTPS Data API** at `/rest`. It has **no realtime
  subscriptions and no GraphQL** — the docs say to poll the table to show
  changes as they happen. So "live" via this path = short-interval
  polling of a shared Postgres counter/table. Simplest; one service.
- **AWS AppSync Events (true push).** Serverless WebSocket pub/sub that
  broadcasts events to many clients with no connection management. It is
  a **standalone AWS service**, NOT Gen 2 — a Gen 3 app reaches it via a
  **custom integration** (`aws amplifygen3 integration connect`), with
  connection details injected as env vars (no creds in code). This gives
  genuine push.
- NOTE: the old plan "Amplify Gen 2 AppSync + DynamoDB subscriptions /
  API Gateway WebSockets + Lambda + DynamoDB" is superseded. Do NOT bolt
  a Gen 2 backend onto a Gen 3 app to get push — use AppSync Events.

**Preferred design:** AppSync Events for push, with Data API polling as
the graceful-degradation fallback. Confirm AppSync Events free-tier
limits before committing. Keep it on the free tier. The real-time layer
must be OPTIONAL and non-blocking — the experience still works if a
visitor is alone or the backend is unavailable (graceful degradation).

## Structure & platform

- PATCHWORK is a SEPARATE page/route (like the Gallery), using the
  existing HashRouter setup (so deep links/refresh work on static
  hosting with no server rewrite). If a backend is added, confirm
  routing still works on Amplify.
- Reuse the ModalContext + ContentModal for any portfolio item a
  PATCHWORK area opens.

## Mobile

Must be mobile-friendly and uncluttered. The isometric room is the hard
part on small screens — design a graceful fallback (e.g. a simplified
stacked/List-of-areas view, or a pannable/zoomable isometric canvas)
rather than cramming the full desktop scene onto a phone. Decide this
early; don't bolt it on.

## Guardrails

- Client-side-first; any backend is AWS-managed/serverless, free-tier.
- No invented facts about Jawad in the teaching or portfolio content.
- Teaching content about AWS must be accurate — verify against current
  AWS docs (via the Agent Toolkit/MCP) rather than memory.
