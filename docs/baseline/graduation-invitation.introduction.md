---
baseline_schema: "3.0"
pack: "graduation-invitation"
document: "introduction"
status: "active"
updated: "2026-11-17"
code_ref: "uncommitted"
---

# Introduction - Graduation Invitation

## Scope

A frontend-only, static web app for a graduation invitation. The home page is an envelope-opening letter experience that reveals event details and RSVP; a separate personalized invitation card page overlays the guest name on a Canva PNG background and supports PNG download and link sharing.

## Current truth

The repository contains a working Vite + React + TypeScript app (commit `3557a2c` created the repo; current working tree is uncommitted). The implemented product includes: envelope hero with open animation, reveal-on-scroll letter/day/RSVP/closing sections, realtime countdown, Google Calendar link, event timeline, venue map, contact cards, RSVP form (mailto + copy, no backend), and a personalized `/invitation?name=...` card with Canvas 2D PNG download and copy/share link. Build passes with `npm run build` (tsc -b + vite build).

## Target

A polished, shareable, mobile-first graduation invitation web app that runs as a static build:

- `/` - Letter page: hero with envelope open animation, then revealed sections for letter, day details, RSVP, and closing.
- `/invitation?name=...` - Personalized invitation card: Canva background image (`public/images/invitation-bg.png`) with guest name overlaid in HTML, download as PNG (Canvas 2D redraws name), and copy/share link.

## Constraints

- Frontend only - no backend, no database, no authentication, no server-side rendering.
- React 18 + Vite + TypeScript + Tailwind CSS v4; UI primitives use shadcn/ui + Radix where needed.
- Guest name travels as a URL query parameter so the invitation is shareable and refresh-safe (GI-D2 in `graduation-invitation.hallucination.md`).
- Mobile-first and desktop responsive; avoid horizontal overflow at narrow widths.
- `prefers-reduced-motion` is respected for envelope/scroll/reveal animations.
- The Canva image is stored at `public/images/invitation-bg.png`; name overlay uses shared constants in `src/data/nameStyle.ts`.
- Event/social/memory content is data-driven from `src/data/event.ts`; placeholder social links and empty memories are explicit TODOs for the owner.

## Ownership of content

- Phases, status, and next action: `graduation-invitation.roadmap.md` (GI-P1, GI-P2, GI-P3, GI-P4).
- Decisions, rejected alternatives, and open questions: `graduation-invitation.hallucination.md` (GI-D1 through GI-D8, GI-Q1 through GI-Q4).
- Current implementation state (file layout, data flow, dependencies): `graduation-invitation.sourcecode.md`.
