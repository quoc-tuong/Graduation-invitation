---
baseline_schema: "3.0"
pack: "graduation-invitation"
document: "sourcecode"
status: "active"
updated: "2026-11-17"
code_ref: "uncommitted"
---

# Source Code - Graduation Invitation

## Current file layout

| Path | Role |
|---|---|
| `index.html` | Vite entry HTML, metadata, font setup |
| `src/main.tsx` | React bootstrap and router mounting |
| `src/App.tsx` | Route definitions (`/`, `/invitation`, wildcard redirect) |
| `src/pages/LetterPage.tsx` | Home page: envelope hero, open/reveal flow, section composition |
| `src/pages/InvitationPage.tsx` | Personalized invitation page: name guard, download/share actions, toasts |
| `src/components/Envelope.tsx` | Envelope open animation and letter/seal/stamp layering |
| `src/components/LetterSection.tsx` | Letter content, signature, memory polaroids/placeholder |
| `src/components/DaySection.tsx` | Day details wrapper |
| `src/components/CountdownCard.tsx` | Realtime countdown to event start |
| `src/components/GoogleCalendarButton.tsx` | Google Calendar link CTA |
| `src/components/EventTimeline.tsx` | Event timeline milestones |
| `src/components/VenueCard.tsx` | Venue details, map embed, directions/call actions |
| `src/components/RsvpSection.tsx` | RSVP/contact section wrapper |
| `src/components/ContactCards.tsx` | Phone/Zalo/Facebook/Instagram contact cards |
| `src/components/RsvpForm.tsx` | RSVP form; builds mailto and copies message |
| `src/components/InvitationCard.tsx` | Canva background + HTML guest-name overlay |
| `src/components/SiteHeader.tsx` | Header/nav; nav shown after letter reveal |
| `src/components/ScrollReveal.tsx` | Scroll reveal animation wrapper |
| `src/components/ClosingSection.tsx` | Closing message and back-to-top link |
| `src/components/ui/*` | shadcn/ui + Radix primitives (button/input/select/sonner etc.) |
| `src/data/event.ts` | Event details, timeline, socials, memories, quote |
| `src/data/nameStyle.ts` | Shared name overlay constants for HTML and canvas export |
| `src/lib/countdown.ts` | Countdown calculation helpers |
| `src/lib/googleCalendar.ts` | Google Calendar URL builder |
| `src/lib/rsvpMessage.ts` | RSVP message composition |
| `src/lib/downloadInvitation.ts` | Canvas PNG export for personalized invitation |
| `src/lib/share.ts` | Copy/share invitation link |
| `src/lib/fitText.ts` | Fit guest name into overlay bounds |
| `src/lib/validateName.ts` | Guest name validation rules |
| `public/images/invitation-bg.png` | Canva invitation background PNG |

## Data flow

1. `LetterPage` manages `open` and `revealed` state. Opening the envelope triggers animation; after delay/reduced-motion handling it reveals content sections and scrolls to `#la-thu`.
2. `Envelope` receives `open` and `reducedMotion`; it renders flat layers with inline transforms/z-index so the letter can rise above panels when open and hide stamp/seal appropriately.
3. Content sections read event data from `src/data/event.ts`. `LetterSection` renders memory polaroids when `memories` has entries; otherwise shows a placeholder.
4. `RsvpForm` validates name/inputs, composes an RSVP message, opens mailto, and copies the message to clipboard; Sonner toasts report outcomes.
5. `InvitationPage` reads `name` from query params, trims it, and redirects to `/` when missing/blank.
6. `InvitationCard` overlays the guest name in HTML using `nameStyle`. `downloadInvitation` loads the same PNG, waits for fonts, draws the name with Canvas 2D using shared style constants, and downloads a PNG. `share.ts` copies or shares the current invitation URL.

## Runtime and verification notes

- Build command: `npm run build` (`tsc -b && vite build`).
- Latest recorded build in this session: 2026-11-17 pass after envelope/layer cleanup.
- Mobile smoke check in this session: after opening envelope, required section anchors existed and no horizontal overflow (`scrollWidth == clientWidth == 375`).
- No automated test suite is configured in `package.json`; verification is build + manual/browser smoke checks.

## Known implementation risks

- Envelope animation is sensitive to transform/layer regressions; keep moving elements on one transform mechanism (GI-D6).
- `event.ts` still contains owner TODOs for final social links and memory photos (GI-Q1).
- Bundle size warning (>500 kB JS chunk) indicates future code-splitting opportunity; not a functional blocker.
