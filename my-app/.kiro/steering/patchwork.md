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

Balance breadth vs depth; a handful done well beats many shallow ones:
- **VPCs** — network isolation / segmentation.
- **AWS Cognito** — identity & auth (who's allowed in).
- **RDS vs DynamoDB** — e.g. frame a performance bottleneck caused by
  the wrong data store for the access pattern.
- **AWS WAF** — filtering malicious traffic at the edge.
- **CapEx → OpEx** — a core Cloud Practitioner value prop (pay-as-you-go
  vs big upfront hardware spend).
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

Implementation options (decide with the Agent Toolkit + current AWS
docs): the new Amplify (Gen 2) data/auth with AppSync + DynamoDB
subscriptions, or API Gateway WebSockets + Lambda + DynamoDB. Keep it on
the Amplify free tier. The real-time layer must be OPTIONAL and
non-blocking — the experience still works if a visitor is alone or the
backend is unavailable (graceful degradation).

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
