---
baseline_schema: "3.0"
pack: "graduation-invitation"
document: "roadmap"
status: "active"
updated: "2026-11-17"
code_ref: "uncommitted"
---

# Roadmap - Graduation Invitation

| Identifier | Subject | Status |
|---|---|---|
| GI-P1 | Phase 1: Project scaffold and toolchain | done |
| GI-P2 | Phase 2: Letter home page and envelope experience | done |
| GI-P3 | Phase 3: Personalized invitation card and sharing | done |
| GI-P4 | Phase 4: Polish, baseline sync, and release readiness | in_progress |

## Phase GI-P1: Project scaffold and toolchain

### GI-P1: Project scaffold and toolchain

GI-P1 (project scaffold and toolchain) established the Vite/React/TypeScript/Tailwind app, routing, and shared event data.

- **Identifier:** GI-P1 (project scaffold and toolchain)
- **Status:** done
- **Depends on:** none
- **Work:** Initialized Vite + React 18 + TypeScript app; installed Tailwind CSS v4, react-router-dom, framer-motion, lucide-react, shadcn/ui primitives, Radix, and Sonner; wired routes (`/`, `/invitation`, `*` redirect); added shared event/name-style data and public image asset.
- **Acceptance criteria:** `npm run dev` serves the app; routing resolves both pages; `npm run build` passes.
- **Verification gate:** `npm run build` exits 0 on 2026-11-17 after recent UI edits. Route rendering has been smoke-checked during development; no separate automated route test exists.
- **Evidence:** 2026-11-17 `npm run build` passed (tsc -b && vite build, 2069 modules, dist produced). Earlier smoke-checks during development confirmed routes render.
- **Risks:** Bundle size warning (>500 kB JS chunk) remains; acceptable for current static site but worth chunking later.
- **Related decisions:** GI-D1 (toolchain), GI-D3 (router) in `graduation-invitation.hallucination.md`.

## Phase GI-P2: Letter home page and envelope experience

### GI-P2: Letter home page and envelope experience

GI-P2 (letter home page and envelope experience) built the home page as an envelope-open letter flow and the revealed content sections.

- **Identifier:** GI-P2 (letter home page and envelope experience)
- **Status:** done
- **Depends on:** Phase 1 (GI-P1)
- **Work:** Built `LetterPage` hero with envelope, open button, reduced-motion handling, and post-open reveal; implemented `Envelope` animation, `LetterSection`, `DaySection` (countdown/calendar/timeline/venue), `RsvpSection` (contact cards + RSVP form mailto/copy), and `ClosingSection`. Fixed envelope layering/alignment bug where mixed translate mechanisms and 3D stacking caused letter/date to be obscured (GI-D6).
- **Acceptance criteria:** Envelope opens cleanly; letter content is visible and not covered by envelope panels; "từ Quốc Tường" appears in the letter; sections reveal after open and are navigable by anchors; layout has no horizontal overflow at mobile width.
- **Verification gate:** 2026-11-17 build passed. Browser smoke-check on mobile viewport (375x844) confirmed: after opening envelope, sections `la-thu/ngay-hen/loi-nhan/hen-gap` exist and `scrollWidth == clientWidth == 375`. Visual screenshot review confirmed letter rises above envelope, shows "TỪ QUỐC TƯỜNG", and date line is visible; stamp fades on open.
- **Evidence:** 2026-11-17 `npm run build` pass; agent-browser mobile checks recorded `{"laThu":true,"ngayHen":true,"loiNhan":true,"henGap":true,"scrollW":375,"clientW":375}`; screenshots inspected during session showed aligned open state.
- **Risks:** Visual animation can regress if Tailwind translate utilities are mixed with inline transform on moving elements (see GI-D6). Manual QA on real devices is still recommended.
- **Related decisions:** GI-D5 (envelope reveal UX), GI-D6 (envelope layering fix) in `graduation-invitation.hallucination.md`.

## Phase GI-P3: Personalized invitation card and sharing

### GI-P3: Personalized invitation card and sharing

GI-P3 (personalized invitation card and sharing) implemented the `/invitation` personalized card flow.

- **Identifier:** GI-P3 (personalized invitation card and sharing)
- **Status:** done
- **Depends on:** Phase 1 (GI-P1)
- **Work:** Implemented `InvitationPage` guarded by `name` query param; `InvitationCard` renders Canva PNG with HTML name overlay using `nameStyle`; `downloadInvitation` draws name onto canvas and exports PNG; `copyInviteLink`/share flow copies or shares link; toasts report status.
- **Acceptance criteria:** Missing/blank name redirects to `/`; valid name shows personalized card; download creates PNG; copy/share provides user feedback.
- **Verification gate:** Code inspection confirms redirect guard, canvas export, font loading wait, and share fallback. Build passes. Full manual device/browser QA of downloaded PNG pixel match and clipboard behavior remains a release checklist item (GI-Q3).
- **Evidence:** 2026-11-17 `npm run build` pass; code paths reviewed in `InvitationPage.tsx`, `InvitationCard.tsx`, `downloadInvitation.ts`, `share.ts`.
- **Risks:** Clipboard/Web Share behavior varies by browser/security context; Canvas font rendering depends on font availability/load.
- **Related decisions:** GI-D2 (name in URL), GI-D4 (Canva background + overlay/download) in `graduation-invitation.hallucination.md`.

## Phase GI-P4: Polish, baseline sync, and release readiness

### GI-P4: Polish, baseline sync, and release readiness

GI-P4 (polish, baseline sync, and release readiness) tracks remaining content/QA/docs/release work.

- **Identifier:** GI-P4 (polish, baseline sync, and release readiness)
- **Status:** in_progress
- **Depends on:** Phase 2 (GI-P2), Phase 3 (GI-P3)
- **Work:** Sync baseline docs to current code; remove redundant docs/directories outside baseline; write project README; add `.gitignore`; finalize real social/memory/event content; run manual QA; push to GitHub.
- **Acceptance criteria:** Baseline reflects current code and decisions; docs contain only baseline pack; README accurately describes setup/structure/features; repo pushed to GitHub with clean tracked files.
- **Verification gate:** `npm run build` passes; `git status` shows intended files only; remote push succeeds and commit is visible on GitHub.
- **Evidence:** 2026-11-17 baseline sync and cleanup performed in working tree; build pass recorded. Push evidence pending execution in this session.
- **Risks:** Real personal content (social links, memories, final event details) may still be placeholders; bundle size warning remains.
- **Related decisions:** GI-Q1 (event details finalization), GI-Q3 (manual QA), GI-Q4 (GitHub push) in `graduation-invitation.hallucination.md`.

## Next action

- **From:** Phase 4 (`graduation-invitation.roadmap.md`, GI-P4)
- **Do this first:** Complete remaining release-readiness items: confirm/fill real event/social/memory content in `src/data/event.ts`, run a manual QA pass for envelope/invitation/RSVP/download/share on desktop and mobile, then commit and push the cleaned repository to `origin/main`.
