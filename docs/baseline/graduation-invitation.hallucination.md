---
baseline_schema: "3.0"
pack: "graduation-invitation"
document: "hallucination"
status: "active"
updated: "2026-11-17"
code_ref: "uncommitted"
---

# Hallucination Journal - Graduation Invitation

## Entry index

| Identifier | Subject | Status | Related |
|---|---|---|---|
| GI-D1 | Toolchain is React + Vite + TypeScript + Tailwind v4 | active | GI-D3 |
| GI-D2 | Guest name passed via URL query parameter | active | GI-D4 |
| GI-D3 | Two routes with guarded invitation route | active | GI-D2 |
| GI-D4 | Canva PNG background with HTML overlay and Canvas download | active | GI-D2 |
| GI-D5 | Home page uses envelope-open reveal before content sections | active | GI-D6 |
| GI-D6 | Envelope animation uses single transform mechanism and flat layering | active | GI-D5 |
| GI-D7 | RSVP is frontend-only via mailto and clipboard copy | active | GI-Q3 |
| GI-D8 | Event, social, and memory content is data-driven in event.ts | active | GI-Q1 |
| GI-Q1 | Real social links and memory photos remain owner-supplied placeholders | open | GI-D8 |
| GI-Q2 | Canva export and name-style calibration must match the actual PNG asset | open | GI-D4 |
| GI-Q3 | Manual cross-device QA for download/share/RSVP is not fully recorded | open | GI-D4, GI-D7 |
| GI-Q4 | Repository cleanup and GitHub push must be completed and verified | open | GI-P4 |

## Closed decisions

### GI-D1: Toolchain is React + Vite + TypeScript + Tailwind v4

- **Decision:** The app uses React 18, Vite, TypeScript, and Tailwind CSS v4, with react-router-dom, framer-motion, lucide-react, shadcn/ui, Radix, and Sonner as UI/supporting libraries. [user]
- **Why:** The brief required React and Tailwind; the implemented codebase uses Vite/TypeScript and Tailwind v4 for fast static builds and typed component/data flow. [agent]
- **What breaks if ignored:** Reverting to incompatible toolchain assumptions breaks build scripts, Tailwind class behavior, and component imports.
- **Rejected:** Create React App - deprecated and slower. [agent] Plain JavaScript - loses type safety around event/name/form data. [agent]

### GI-D2: Guest name passed via URL query parameter

- **Decision:** The personalized invitation reads the guest name from `/invitation?name=...`, trims it, and redirects to `/` when missing or blank. [user]
- **Why:** The invitation link must be shareable and refresh-safe across devices. [agent]
- **What breaks if ignored:** State-only name passing makes shared links open without the guest name.
- **Rejected:** React Context only - lost on refresh/share. [agent] LocalStorage only - not shareable across devices. [agent]

### GI-D3: Two routes with guarded invitation route

- **Decision:** The app exposes `/` and `/invitation`, with unknown paths redirected to `/` and `/invitation` guarded by a valid `name` query parameter. [user]
- **Why:** Real routes support direct links, refresh, and browser navigation. [agent]
- **What breaks if ignored:** A single-state page cannot represent a shareable invitation URL cleanly.
- **Rejected:** Single-component page toggle - no stable URL for sharing. [agent]

### GI-D4: Canva PNG background with HTML overlay and Canvas download

- **Decision:** The invitation card uses `public/images/invitation-bg.png` as background, overlays the guest name in HTML for display, and redraws the same name with Canvas 2D for PNG download using shared `nameStyle` constants. [user]
- **Why:** The Canva artwork is preserved while only the guest name is personalized in a frontend-only app. [agent]
- **What breaks if ignored:** Rebuilding the card in pure HTML loses Canva fidelity; server-side rendering/generation would violate the frontend-only constraint.
- **Rejected:** Pure HTML/CSS recreation - cannot match Canva artwork reliably. [agent] Server-side image generation - requires backend. [agent]

### GI-D5: Home page uses envelope-open reveal before content sections

- **Decision:** The home page presents an envelope hero that opens on user action and then reveals the letter, day, RSVP, and closing sections. [user]
- **Why:** The interaction matches the "open letter" invitation concept and creates a deliberate reveal before detailed content. [agent]
- **What breaks if ignored:** Showing all sections immediately removes the envelope interaction and makes the hero animation dead code.
- **Rejected:** Static hero with no reveal - loses the intended invitation interaction. [agent]

### GI-D6: Envelope animation uses single transform mechanism and flat layering

- **Decision:** Moving envelope elements use inline `transform`/`zIndex` state on a flat layer structure; Tailwind translate utilities are not mixed with inline transform on the same moving element, and the opened letter layer sits above envelope panels. [agent]
- **Why:** Mixing Tailwind v4 `translate` utilities with inline `transform` caused double translation, and 3D/panel layering allowed the letter/date area to be obscured. [agent]
- **What breaks if ignored:** The letter or seal can appear offset, or the opened letter/date can be hidden behind envelope panels.
- **Rejected:** Keep `preserve-3d` and tune z-index only - 3D context makes z-order unreliable for this composition. [agent] Keep mixed Tailwind translate + inline transform - reproduces double-offset bug. [agent]

### GI-D7: RSVP is frontend-only via mailto and clipboard copy

- **Decision:** RSVP submits by composing a mailto link and copying the RSVP message to clipboard; there is no backend submission endpoint. [user]
- **Why:** The project constraint is frontend-only while still giving the host a usable RSVP signal. [agent]
- **What breaks if ignored:** Adding backend/API dependencies violates scope; removing mailto/copy leaves no RSVP action.
- **Rejected:** Backend form/API - out of scope. [agent] Clipboard-only without mailto - adds friction for sending. [agent]

### GI-D8: Event, social, and memory content is data-driven in event.ts

- **Decision:** Event details, timeline, social links, and memory placeholders are centralized in `src/data/event.ts`, and UI sections render from that data. [agent]
- **Why:** Content updates should not require editing multiple component layouts. [agent]
- **What breaks if ignored:** Hardcoded content across components drifts and makes personalization/error-prone edits likely.
- **Rejected:** Duplicate literals in components - harder to maintain and update. [agent]

## Open questions

### GI-Q1: Real social links and memory photos remain owner-supplied placeholders

- `src/data/event.ts` still contains placeholder/possibly non-final social links and an empty `memories` array. The UI supports them, but final personal content must be confirmed by the owner before release.

### GI-Q2: Canva export and name-style calibration must match the actual PNG asset

- The download overlay depends on `src/data/nameStyle.ts` coordinates/font metrics matching `public/images/invitation-bg.png`. Any asset replacement requires recalibration and visual verification of HTML overlay and downloaded PNG.

### GI-Q3: Manual cross-device QA for download/share/RSVP is not fully recorded

- Build and mobile smoke checks passed for envelope/section rendering, but clipboard/share/download/RSVP/mailto behavior still needs a deliberate manual QA pass across target browsers/devices.

### GI-Q4: Repository cleanup and GitHub push must be completed and verified

- Docs cleanup, baseline sync, README, and ignore rules are being updated in the working tree. The user asked to push to GitHub; push must be executed and confirmed with remote evidence.
