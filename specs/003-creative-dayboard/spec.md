# Feature Specification: Creative Dayboard & Craft Engagement

**Feature Branch**: `003-creative-dayboard`

**Created**: 2026-10-28

**Status**: Draft

**Input**: User description: "have defaults set and I want 003 to be implemented" — build Creative Dayboard (Teams-like timed events, multi-booking per day) and craft engagement for photographers/videographers; lock remediation defaults; implement after plan/tasks.

**Related**: Supersedes day-only Open/Busy matching from `specs/001-mvp-android/` for availability/accept paths. Builds on production chrome from `specs/002-production-mobile-ui/`. Constitution: `.specify/memory/constitution.md`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Freelancer Dayboard shows real shoot hours (Priority: P1)

A Hyderabad freelancer opens Dayboard and sees this week as a strip plus an agenda: each held or confirmed block shows time range, role, and studio name. They set free windows (not only whole-day Open/Busy) and can accept multiple Saturday gigs when times do not overlap (including travel buffer).

**Why this priority**: Day-binary Busy forces false scarcity and feels “dumb” to creatives who stack short shoots; this is the core product upgrade for talent retention.

**Independent Test**: Seed two non-overlapping Saturday bookings; Dayboard shows both with times. Attempt Accept on an overlapping offer → blocked with plain-language reason. Set a morning-only free window and confirm evening offers are not treated as available.

**Acceptance Scenarios**:

1. **Given** a day with bookings 06:00–10:00 and 14:00–18:00, **When** the freelancer opens that day, **Then** both blocks appear with color, start–end labels, role, and studio display name (not only “Busy”).
2. **Given** an offer 10:30–13:00 on a day that already has 06:00–10:00 and default travel buffer applies, **When** they tap Accept, **Then** accept is refused and a localized conflict explanation is shown.
3. **Given** no bookings and a free window 06:00–12:00, **When** availability is used for matching, **Then** only roles whose times fit that window are treated as available.
4. **Given** language te or hi, **When** they use Dayboard and conflict copy, **Then** chrome and messages are localized without layout break.

---

### User Story 2 — Studio books timed functions on the call sheet (Priority: P1)

A studio creates a call sheet where each function has a date plus start and end time (or start plus duration). The studio job dayboard shows those blocks. Talent search / offer eligibility respects free windows, not whole-day Open only. Deposit amount-before-pay and Back navigation from the production UI feature remain.

**Why this priority**: Without timed functions, multi-booking and conflict checks cannot work for real wedding days (Haldi morning / Reception evening).

**Independent Test**: Create a job with Haldi 06:00–10:00 and Reception 17:00–22:00; both visible on studio dayboard; talent free only mornings is not ranked available for the evening function.

**Acceptance Scenarios**:

1. **Given** a call sheet with two timed functions on the same date, **When** saved, **Then** both blocks appear on the studio job dayboard with labels and times.
2. **Given** talent free only 06:00–12:00, **When** studio searches for an evening function, **Then** that talent is not presented as available for that function.
3. **Given** nested hire screens, **When** navigating, **Then** Back still works and deposit still shows amount before pay (no regression of 002 chrome).

---

### User Story 3 — Craft signals without toy gamification (Priority: P2)

Lookbook and profiles show discreet craft marks: Slate Score (commitment quality), commitment streak, portfolio freshness, and “worked with” preference in roster. Hire-path primary CTAs stay uncluttered—no XP bars, badge walls, or public phone/name leaderboards.

**Why this priority**: Creatives need status and trust cues, not game junk that slows Saturday hiring.

**Independent Test**: Lookbook cards show portfolio first with secondary craft marks; studio home primary CTA remains “New call sheet”; customer-perspective Pass on clutter and next-tap clarity.

**Acceptance Scenarios**:

1. **Given** a Lookbook card, **When** viewed, **Then** portfolio thumbnail leads; craft marks are secondary and never include phone or other PII.
2. **Given** studio home, **When** viewed, **Then** primary hire CTA is dominant with no achievement/XP chrome competing for attention.
3. **Given** customer-perspective review (studio + freelancer), **When** Dayboard and lookbook are judged, **Then** the flow feels craft-premium, not toy-gamified.

---

### Edge Cases

- Overlapping accept attempt → refuse; do not partially book.
- Adjacent blocks closer than travel buffer → refuse with buffer reason.
- Soft warning when a fourth paid block is added same day (default soft max 3); conflict engine remains the hard rule.
- Legacy whole-day Open/Busy users → treated as a single free window 06:00–22:00 until they edit windows.
- Confirmed booking locks only its interval (+ buffer policy for new accepts), not necessarily the entire calendar day.
- Empty Dayboard week → helpful empty state prompting to set free windows.
- Timezone: Asia/Kolkata for all displayed and matched times in MVP India scope.
- Offline / failed load → localized retry; no infinite spinner without message.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Talent Dayboard MUST show a week strip and a per-day agenda of time blocks (start–end, label/role, status, studio display name when applicable).
- **FR-002**: Talent MUST set availability as one or more free windows per day (not only whole-day Open/Busy).
- **FR-003**: System MUST allow multiple bookings on the same calendar day when intervals do not overlap and respect the travel buffer policy (default 90 minutes).
- **FR-004**: Accepting an offer that conflicts (overlap or buffer violation) MUST fail with localized plain-language reason; unrelated free windows on that day MUST remain usable.
- **FR-005**: Call sheet function entries MUST capture date plus start time and end time (or start time plus duration in minutes).
- **FR-006**: Confirmed booking MUST lock only the booked interval for conflict purposes according to buffer policy—not force the entire day Busy unless no free window remains.
- **FR-007**: Craft signals (Slate Score, commitment streak, portfolio freshness, worked-with) MUST be display hints and/or ranking preferences; MUST NOT expose PII; MUST NOT dominate Lookbook over portfolio imagery.
- **FR-008**: Hire-path and Dayboard primary actions MUST remain uncluttered: no XP bars, badge walls, or public competitive leaderboards with personal identifiers.
- **FR-009**: All new user-visible chrome MUST use English, Telugu, and Hindi localization; Android MUST NOT gain admin ban/refund tools.
- **FR-010**: Dayboard agendas and related lists MUST load by week (or equivalent bounded window)—never “fetch all history” into the UI.
- **FR-011**: Soft UX warning MUST appear when scheduling would exceed three paid blocks on one day; hard blocking remains conflict/buffer rules only.
- **FR-012**: Legacy whole-day Open MUST migrate/interpret as free window 06:00–22:00; whole-day Busy as no free window that day, until the user edits.

### Key Entities

- **Availability window**: A talent free interval on a date (start–end); source manual (MVP).
- **Booking block**: A held/confirmed work interval (job, role, times, status, studio display name).
- **Travel buffer policy**: Minimum gap between blocks (default 90 minutes) applied when checking new accepts.
- **Timed function**: Call sheet function with date and start/end (or start + duration).
- **Craft profile (presentation)**: Slate Score, streak, portfolio freshness, worked-with studio marks—no phones.
- **Conflict check result**: ok | overlap | buffer_violation with user-facing reason key.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Freelancer can view two non-overlapping same-day bookings on Dayboard with correct times in ≤ 2 minutes on a seeded happy path.
- **SC-002**: 100% of overlapping or buffer-violating Accept attempts are refused in acceptance tests, with localized explanation shown in UI.
- **SC-003**: Studio can save a call sheet with two timed functions on one date and see both on the job dayboard in a checklist walkthrough.
- **SC-004**: Customer-perspective review Passes Dayboard + lookbook on next-tap clarity, primary CTA dominance, and “no toy gamification” (scorecard items for clutter and trust).
- **SC-005**: Zero phone numbers or other PII appear on craft marks or Lookbook cards in QA grep/walkthrough.
- **SC-006**: Dayboard loads a single week window without requiring a full history download (manual/perf checklist).

## Assumptions

- Defaults locked for this feature (user requested defaults set):
  - Travel buffer: **90 minutes**
  - Soft max paid blocks/day: **3** (warning only)
  - Legacy Open → **06:00–22:00** free window; Busy → no free window
  - Times: **Asia/Kolkata**
  - Craft v1 signals: Slate Score, commitment streak, portfolio freshness, worked-with — **no XP / badge walls / public PII leaderboards**
  - Slate Score v1 inputs (weights documented at plan time): on-time accepts, completed jobs, no-shows, ratings — presentation may be a simple band (e.g. Good / Strong / Elite) or 0–100 discreet mark
- 002 production chrome (Back, deposit amount-before-pay, design tokens, i18n) remains required baseline; this feature must not regress it.
- 001 product journeys (offers, deposit, chat, reviews) remain; availability/accept conflict rules are upgraded here.
- Local/demo may use seeded jobs and stub payments; conflict and Dayboard UX must still be demonstrable.
- Admin stays web-only; no Google/Outlook calendar import in this feature.

## Out of Scope

- Duolingo-style XP, public competitive leaderboards with names/phones
- Auto-import of Google/Outlook/Apple calendars
- Changing deposit percentage, UPI provider, or refund policy
- Admin web redesign; ban/refund tools on Android
- iOS app; couple CRM; open broadcast; GST invoicing
- Exact ML ranking of lookbook beyond craft hint preferences
- Month calendar UX, exact time pickers, calendar-first studio hire, post-onboarding role switch → `specs/004-calendar-first-ux/`

