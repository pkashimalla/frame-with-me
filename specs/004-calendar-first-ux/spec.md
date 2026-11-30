# Feature Specification: Calendar-First Creative UX

**Feature Branch**: `004-calendar-first-ux`

**Created**: 2026-10-28

**Status**: Draft

**Input**: User description: Fix freelancer Dayboard and studio UI to be more creative and customer-attractive; month calendar with date select and self-serve time blocks; New call sheet must start from calendar (dates/times first, project details later); allow changing Studio/Talent after selection; think from customer perspective and invent stronger attraction loops without toy gamification.

**Related**: Extends `003-creative-dayboard` (intervals, conflict, craft marks). Builds on `002-production-mobile-ui` chrome. Product MVP: `001-mvp-android`. Constitution: `.specify/memory/constitution.md`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Freelancer owns a real calendar (Priority: P1)

A freelancer opens Days and sees a **month calendar** (not only a thin week strip). They tap a date, then set **exact start and end times** to mark free hours or block busy time themselves. Booked shoots still appear on that day as timed blocks. The screen feels like a creative work tool (clear hierarchy, cinema-set look), not a debug form.

**Why this priority**: Current Dayboard cannot pick exact times or browse months; freelancers will not trust the app over WhatsApp without owning their calendar.

**Independent Test**: Open Dayboard → change month → select a Saturday → set free 06:00–12:00 and busy 14:00–18:00 → both visible with times; customer-perspective Pass on “know next tap” and trust.

**Acceptance Scenarios**:

1. **Given** talent Days, **When** viewing the screen, **Then** a month calendar is primary and the selected date’s agenda (free, busy, bookings) is visible without leaving the flow.
2. **Given** a selected date, **When** they add a free or busy block, **Then** they choose start and end times (not only a single preset button) and see the block labeled Free or Busy.
3. **Given** existing confirmed bookings, **When** viewing that day, **Then** booking blocks still show studio name, role, and times alongside self-serve free/busy.
4. **Given** te or hi, **When** using calendar chrome and time entry, **Then** labels are localized and primary actions remain tappable.

---

### User Story 2 — Studio New call sheet starts on the calendar (Priority: P1)

A studio taps **New call sheet** and lands on a **calendar-first** flow: pick function date(s) and times first (the part they care about for Saturday fills). Job name, role, rate, and other details come **after** dates are set—or as a short second step—so the mental model is “when do I need crew?” not “fill a long form.”

**Why this priority**: Studios think in shoot dates; starting on a form feels wrong and low-status. Calendar-first matches how they already plan on paper/WhatsApp.

**Independent Test**: Studio home → New call sheet → month calendar → select Haldi morning + Reception evening → continue to short details → see job dayboard with both timed functions; ≤ few minutes; Back works.

**Acceptance Scenarios**:

1. **Given** studio home, **When** they tap New call sheet, **Then** the first screen is calendar/date-time selection—not a long name/role/rate form.
2. **Given** they select one or more function slots (date + start + end + optional label), **When** they continue, **Then** they can complete essential hire details and proceed toward lookbook without losing the times.
3. **Given** the timed functions, **When** they open the job dayboard, **Then** those slots appear with times (parity with 003 timed functions).
4. **Given** nested steps, **When** they use Back, **Then** they return to the prior step without wiping language or role.

---

### User Story 3 — Homes feel creative and I can change role (Priority: P1)

Studio and talent homes feel intentional for creatives (brand presence, “today / next shoot” strip, clear primary action)—not sparse shells. After choosing Studio or Talent (or Both), the user can **switch role** from home or settings without reinstalling or clearing the app. Mistakes are recoverable.

**Why this priority**: Stuck-in-role and empty homes kill trust; creatives compare the app to polished portfolio tools.

**Independent Test**: Enter as Studio → switch to Talent from home/settings → Dayboard reachable; reverse path works; homes show next-action clarity in customer-perspective Pass.

**Acceptance Scenarios**:

1. **Given** a logged-in user on studio or talent home, **When** they open Switch role (or equivalent), **Then** they can choose Studio, Talent, or Both and land on the matching home without re-auth.
2. **Given** studio home, **When** viewed cold, **Then** New call sheet remains the dominant CTA and a calendar/today cue invites date-first hiring.
3. **Given** talent home, **When** viewed cold, **Then** shaping the calendar / Dayboard is the obvious next step, with offers reachable without hunting.
4. **Given** customer-perspective review, **When** judging homes + Dayboard entry, **Then** the app does not feel “enterprise empty” or toy-gamified (no XP walls).

---

### User Story 4 — Attraction without toy games (Priority: P2)

Subtle **attraction loops** that creatives respect: “This week on set” / next booking countdown, portfolio freshness nudge, worked-with roster warmth, and Saturday-ready cues—never XP bars, badge spam, or public phone leaderboards. Goal: open the app because it feels like their set desk.

**Why this priority**: Differentiation and retention; must not clutter hire CTAs (constitution customer-perspective).

**Independent Test**: Homes and Dayboard show at most one soft attraction strip; Lookbook craft marks stay secondary; customer-perspective Pass on clutter.

**Acceptance Scenarios**:

1. **Given** talent or studio home, **When** there is an upcoming booking or open Saturday, **Then** a single plain-language strip summarizes it without covering the primary CTA.
2. **Given** Lookbook, **When** craft marks show, **Then** portfolio thumb still leads and no PII appears.
3. **Given** empty week, **When** viewing Dayboard, **Then** empty state invites “block your Saturday” (calendar action)—not a dead void.

---

### Edge Cases

- Selecting a date with no blocks → empty state with add free / add busy actions.
- Invalid time range (end ≤ start) → localized error; no save.
- Busy block overlapping a free window → free window trimmed or conflict explained (product default: refuse overlapping self-serve free/busy on same interval).
- Confirmed booking vs self busy: booking wins for display; user cannot delete platform bookings from Dayboard.
- Role switch mid-hire stack → warn or reset hire stack to role home (default: return to new role home; abandon unfinished hire).
- Month boundaries and Asia/Kolkata dates stay consistent with 003.
- Long te/hi strings wrap; primary calendar day cells remain tappable (≥ 44pt targets).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Talent Dayboard MUST present a month calendar as the primary date selector (users can change month and select a day).
- **FR-002**: After selecting a day, talent MUST be able to add free and/or busy blocks with explicit start and end times.
- **FR-003**: Selected-day agenda MUST show self-serve free/busy and booking blocks with times and (for bookings) studio display name + role—no phone numbers.
- **FR-004**: Studio “New call sheet” MUST open a calendar-first step for choosing function date(s) and times before requiring full job metadata.
- **FR-005**: Studio MUST be able to attach multiple timed functions (date + start + end + label) in that calendar-first flow, then complete remaining hire details in a subsequent short step.
- **FR-006**: Users MUST be able to switch primary mode (Studio / Talent / Both) after initial selection from home or settings without re-login.
- **FR-007**: Studio and talent homes MUST show a clear primary CTA and at least one calendar- or schedule-oriented cue (today/next shoot or “shape your week”).
- **FR-008**: Attraction UI (next shoot strip, freshness, worked-with) MUST remain secondary to hire/calendar CTAs and MUST NOT use XP bars, badge walls, or PII leaderboards.
- **FR-009**: All new chrome MUST be localized en/te/hi; Android MUST NOT include admin ban/refund tools.
- **FR-010**: Back navigation MUST remain on non-root steps of calendar-first hire and Dayboard editors; language must not reset unexpectedly.
- **FR-011**: Conflict rules from 003 (overlap + travel buffer on Accept) MUST remain in force when availability changes via the new editors.
- **FR-012**: Dayboard and calendar hire flows MUST load bounded date ranges (month/week)—never full history dumps.

### Key Entities

- **Calendar month view**: Visible month, selected date, navigation to prior/next month.
- **Self-serve block**: Free or busy interval on a date with start/end (talent-owned).
- **Booking block**: Platform-confirmed/held shoot interval (read-only on Dayboard for deletion).
- **Call sheet draft**: Timed functions collected calendar-first, then enriched with job details.
- **Role preference**: Studio / Talent / Both, changeable after onboarding.
- **Attraction strip**: Single optional home cue (next shoot / open Saturday / freshness).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Freelancer can select a date from the month calendar and save a custom free window (exact start/end) in ≤ 2 minutes on a happy path.
- **SC-002**: Studio New call sheet reaches timed-function selection via calendar as the first step in 100% of cold starts from the primary CTA (manual checklist).
- **SC-003**: 100% of users who completed onboarding can switch Studio ↔ Talent from home/settings without re-auth in QA.
- **SC-004**: Customer-perspective Pass for talent Dayboard and studio calendar-first hire on: next tap in 3s, primary action dominant, no toy gamification, te/hi readable.
- **SC-005**: Zero phone/PII on calendar cards or attraction strips in QA grep/walkthrough.
- **SC-006**: Untrained studio tester can place two timed functions (same or different days) starting from calendar in ≤ 5 minutes before lookbook.

## Assumptions

- Defaults locked from prior product discussion:
  - Month calendar + day agenda (week strip may remain as secondary chrome, not the only selector)
  - Exact start/end time entry for free/busy and studio functions (HH:MM or equivalent picker UX)
  - Studio hire is **calendar-first**; name/role/rate are a second short step
  - Role switch available post-onboarding; unfinished hire abandoned on switch (simple default)
  - Attraction = craft/schedule cues only—no XP
  - Asia/Kolkata; en/te/hi; 003 conflict buffer 90m still applies
- 003 domain concepts (windows, booking blocks, craft marks) are reused; this feature is primarily UX + flow order + role recovery.
- Seeded data OK for local demo; no Google/Outlook import in this feature.
- Wireframe cinema-set language remains the visual bar, raised toward creative “set desk” feel—not a brand redesign to a different product.

## Out of Scope

- Importing external calendars (Google/Outlook/Apple)
- Duolingo-style XP, public competitive leaderboards with names/phones
- Changing deposit %, UPI provider, or admin web tools
- Full offline-first sync
- iOS-specific UI
- Replacing lookbook/offer machines beyond availability editing and calendar-first entry
