---
inclusion: always
---

# Product Overview

## Purpose

A personal portfolio for Jawad Uddin, a Design Engineering undergraduate
at Imperial College London. It showcases projects, engineering
experience, technical skills, achievements, events and interests, and
communicates the breadth of Design Engineering — software, electronics,
mechanical engineering, product design, manufacturing and creative
problem-solving.

The site has two parts that live as SEPARATE pages (client-side routes):

1. **The main portfolio** — hero, projects, experience, a combined
   "Certifications, competitions & awards" section, events, contact, and
   a masonry **Gallery** page. Conventional, fast, usable.
2. **PATCHWORK** — a live, cloud-teaching interactive experience (see
   `patchwork.md`). This is the site's signature creative feature and
   the centrepiece of the current overhaul.

## Current overhaul (what we are building now)

Two goals, pursued together:

1. **Restyle/retheme** the whole site toward a bolder, more breathable,
   high-contrast, animation-rich aesthetic (see `design-language.md`),
   inspired by the AWS Student Builder Group Northumbria site, while
   keeping Jawad's identity (notably the mint accent).
2. **Build PATCHWORK** — an isometric "personal workshop" room where
   visitors optionally learn fundamental Cloud / DevOps concepts by
   investigating a narrative (hackers have breached the workshop; the
   visitor inspects areas to patch vulnerabilities). Each area ties to a
   real part of Jawad's portfolio AND teaches an AWS/cloud idea. It is
   explicitly a LIVE cloud experience (see the real-time note in
   `patchwork.md`), not a static toy — visitors should understand it as
   a cloud-teaching experience.

### Hackathon context

The overhaul targets the **AWS "Amplify Your Ideas" hackathon**
(builder.aws.com). Key hard requirements to keep in view throughout:
- Built using the **AWS Agent Toolkit with the Amplify skill** (proof
  required) — this must be set up and genuinely used.
- Deployed on **AWS Amplify** (free tier), reachable at a public URL
  during judging.
- Public **GitHub repo + README**, a **<3-min demo video**, and a
  **500+ word article**.
- One **category tag** — intended: `#personal-expression`.
- Judged 25% each on: technical innovation/originality, craft/execution,
  usefulness/impact, creativity/storytelling.
Timeline: projects due by 15 January.

The strategic bet: a static portfolio scores low on "technical
innovation". PATCHWORK's teaching-through-using-AWS concept, plus one
tasteful real-time/multi-user cloud feature, is the differentiator.

## Removed

**Crafting Mode has been removed entirely** (a Minecraft-inspired
crafting mini-game). It will not return. Do not reference or reinstate
it. (Note: the "Minecraft recreation of St Olave's" entry in
`projects.js` is a genuine portfolio PROJECT and stays.)

## Target audience

- Internship and graduate recruiters
- Engineering and technology professionals
- University peers, students Jawad teaches/leads, and collaborators
- Hackathon judges

## Core experience

- Make Jawad's identity and interests immediately apparent.
- Present projects and experience clearly and visually; a reusable
  content modal shows details; a Gallery aggregates existing images
  (no duplicated assets).
- Offer PATCHWORK as an optional, genuinely enjoyable cloud-teaching
  experience that rewards curiosity — the portfolio remains fully usable
  without ever entering it.
- Communicate that Design Engineering is about combining disciplines to
  build something new.

## Product constraints

- Works without user accounts for the core portfolio. (PATCHWORK's
  optional real-time feature may use AWS-managed identity/data; keep it
  optional and non-blocking.)
- Prefer AWS-managed, serverless building blocks (the new Amplify Gen 3,
  and where real-time is added: AWS AppSync Events for push, or the Gen 3
  Data API with polling). No self-managed servers. (See `patchwork.md`
  and `tech.md` for the Gen 3 real-time detail.)
- No secrets/credentials in source. No inventing personal achievements,
  results, dates, or claims — ask when factual info is missing.
- Must remain mobile-friendly, including PATCHWORK (avoid clutter;
  design the isometric experience to degrade gracefully on small
  screens).
