# Feature Specification: Plain-Language Calendar Home

**Feature Branch**: `006-plain-calendar-home`

**Created**: 2026-10-28

**Updated**: 2026-10-28 — US2/day-detail amendment: select dates; blocked days show time + function; freelancers add times on free days; studio day click shows programs + acceptance (green when accepted)

**Status**: Draft

**Input**: User description (initial): plain India English; hire opens calendar; home = month free/blocked; distinct studio calendar view.  
**Amendment**: "US2, upon opening the calendar, they should be able to select the dates and see if the date is blocked what time what function its blocked, if its not an empty form where the freelancers can add their time, and for studios, when the calendar day is clicked, we should show programs that they need to manage that day and show whether the program has got accepted by anyone, if accepted it should show green, manage this properly"

**Related**: Delivers and sharpens `004-calendar-first-ux` with plain India English and home-as-calendar. Builds on `003` timed availability. Does not reopen portfolio (`005`).

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Words everyone understands (Priority: P1)

A Hyderabad studio owner or freelancer who knows **basic English** opens the app and immediately understands buttons and screens. Industry jargon like “call sheet” and “dayboard” is replaced with everyday words used in Indian wedding/event work (hire crew, new shoot, my calendar, shoot days, free / busy). Telugu and Hindi translations match the same simple meaning—not literal jargon.

**Why this priority**: If labels feel foreign, users bounce to WhatsApp even when features exist.

**Independent Test**: Cold open studio and talent homes in en/te/hi; untrained tester can say what the main button does in under 5 seconds without asking what “call sheet” or “dayboard” means.

**Acceptance Scenarios**:

1. **Given** studio home in English, **When** viewing primary actions, **Then** no primary label says “call sheet” or “dayboard”; wording is plain (e.g. hire/new shoot, calendar, shoot days).
2. **Given** hire and calendar screens, **When** reading titles and CTAs in en/te/hi, **Then** copy is short, everyday English (or matching te/hi) suitable for basic English speakers.
3. **Given** previous jargon keys still in code, **When** the user-facing UI is shown, **Then** only plain labels appear (old phrases may remain only as internal keys if needed, never as visible English).

---

### User Story 2 — Hire opens calendar; select dates with clear day meaning (Priority: P1)

A studio taps the main hire action and **lands on a month calendar** (not a long form). They **select dates** for when they need crew. On that calendar they can see which days are already **blocked** and, for blocked days, **what time** and **which function/program** (e.g. Haldi, Reception) is blocking them—so they do not pick blind. Job name, role, and rate come **after** dates/times are chosen.

**Why this priority**: Studios plan by date; form-first hire fails; blocked days without time/function detail cause double-booking mistakes.

**Independent Test**: Studio home → primary hire → month calendar → select free date(s) with times → continue to short details; tap a blocked day → see time + function label; never land on empty form first.

**Acceptance Scenarios**:

1. **Given** studio home, **When** they tap the primary hire / new-shoot action, **Then** the next screen is a calendar (current month visible) for choosing when they need crew—not the long name/role/rate form.
2. **Given** the hire calendar, **When** they select one or more dates and set start/end times, **When** they continue, **Then** they reach a short details step without losing the chosen times.
3. **Given** a day that is already blocked on the hire calendar, **When** they select or inspect that day, **Then** they see the blocking **time range** and **function/program name** (plain language)—not a blank or mystery block.
4. **Given** they use Back from details, **When** returning, **Then** they land on the calendar step with dates still editable.
5. **Given** the old form-only hire route, **When** entering from the primary home CTA, **Then** users are not dropped on the long form as the first step.

---

### User Story 3 — Freelancer home calendar: blocked detail or add my time (Priority: P1)

Freelancer **home** shows the **current month** as the main navigation space with **available** vs **blocked** days. Tapping a day is never a useless empty form: if the day is **blocked**, they see **what time** and **what function/shoot** (or personal busy) blocks it; if the day is **free / open**, they can **add their free or busy times** in a clear editor.

**Why this priority**: Calendar without day meaning is decoration; freelancers need to manage hours like they do on WhatsApp.

**Independent Test**: Talent home → month with markers → tap blocked day → time + function visible; tap free day → add start/end free or busy; no dead empty form.

**Acceptance Scenarios**:

1. **Given** freelancer home, **When** the screen loads, **Then** a current-month calendar is visible with clear free vs blocked (or booked) day markers.
2. **Given** a **blocked** day, **When** the freelancer taps it, **Then** they see each block’s **start–end time** and **label** (function/shoot name or “Busy”)—not an empty form.
3. **Given** a day that is **not blocked** (free / no shoots), **When** the freelancer taps it, **Then** they can **add** free and/or busy time ranges (start and end)—the path is an editor, not a blank dead screen.
4. **Given** the month shown, **When** they move to next/previous month, **Then** markers update for that month.
5. **Given** te/hi, **When** using home calendar chrome and day detail, **Then** labels stay plain-language and day cells remain easy to tap.

---

### User Story 4 — Studio home day: programs to manage + accept status (green) (Priority: P1)

Studio home uses a **calendar-led hiring layout**. Tapping a calendar day opens that day’s **programs** (shoots / functions the studio must manage)—not a freelancer free/busy editor. For each program, the studio sees whether **anyone has accepted** the offer. **Accepted** programs show a clear **green** status so staffing state is obvious at a glance. Unfilled / waiting / not accepted states use plain non-green status (e.g. waiting / open).

**Why this priority**: Studios manage programs per day; without accept visibility they keep chasing WhatsApp.

**Independent Test**: Studio home → tap a shoot day → list of that day’s programs with accept status; at least one accepted program shows green; can continue hire or open shoot-days for that program with plain labels.

**Acceptance Scenarios**:

1. **Given** studio home, **When** viewed cold, **Then** the month calendar is prominent and the primary hire action is obvious and still opens calendar-first hire (US2).
2. **Given** studio home calendar, **When** days with planned programs exist, **Then** those days are marked differently from empty days (plain legend).
3. **Given** the studio taps a day, **When** the day panel opens, **Then** they see the **programs for that day** they need to manage (name/time/role as available)—not the freelancer “add my free hours” UI.
4. **Given** a program that **someone has accepted**, **When** viewing that day’s list, **Then** that program shows a **green** accepted indicator (and plain “Accepted” or equivalent in en/te/hi).
5. **Given** a program with **no accept yet**, **When** viewing the list, **Then** status is clearly not green (e.g. Waiting / Open) so it is not confused with accepted.
6. **Given** customer-perspective review, **When** comparing studio vs talent day panels, **Then** they feel purposefully different and manageable without jargon.

---

### Edge Cases

- User still remembers old “call sheet” word → optional secondary hint once, not main button text.
- No shoots this month → calendar still shows; empty state invites “add a shoot day” / “mark free days” in plain words.
- Primary CTA still wired to old form → defect until US2 passes.
- Blocked day with multiple functions → list all time + function rows, not only the first.
- Freelancer booked shoot vs personal busy → both show as blocked on the grid; detail distinguishes shoot vs busy without phone numbers.
- Studio day with zero programs → plain empty state (“No shoots this day”) + affordance to start hire for that date.
- Accepted but deposit pending → still treat as accepted for green **or** show Accepted + short “Pay pending” note without removing green (default: green for accepted crew; deposit note secondary).
- Long te/hi strings wrap; calendar day targets stay usable.
- Switching language does not restore jargon English on chrome.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: All primary user-facing labels for hire and calendar flows MUST use plain language understandable to Indian users with basic English (and matching te/hi). Visible UI MUST NOT use “call sheet” or “dayboard” as primary wording.
- **FR-002**: Studio primary hire action MUST open a **calendar-first** step (current month visible) before job name/role/rate form fields.
- **FR-003**: Freelancer **home** MUST show a current-month calendar as the main orientation surface, with days marked available vs blocked (busy/booked).
- **FR-004**: Studio **home** MUST show a current-month calendar as a main orientation surface, with a **studio-specific** layout and markers suited to hiring (not identical to freelancer free/busy-only home).
- **FR-005**: Users MUST be able to move between months from home calendars and select a day to see or act on that day’s shoots / free time.
- **FR-006**: After calendar-first date/time selection, studio MUST complete short hire details and continue toward finding crew without losing times.
- **FR-007**: Job-level “who is on which day” views MUST use plain titles (e.g. shoot days / job calendar)—not “job dayboard.”
- **FR-008**: en / te / hi MUST stay in sync for all new/changed chrome strings.
- **FR-009**: Month calendar markers MUST be explainable with a short plain legend (available / blocked or shoot day)—no cryptic icons without text meaning.
- **FR-010**: Peer phone numbers MUST NOT appear on home calendars or day summaries.
- **FR-011**: This feature MUST supersede conflicting home/hire entry behavior from earlier calendar-first plans where those plans were not yet delivered in the running app.
- **FR-012**: On hire and home calendars, selecting/inspecting a **blocked** day MUST show **time range** and **function/program (or busy) label** for each blocking entry.
- **FR-013**: On freelancer calendar, a **non-blocked** day MUST offer an **add free/busy time** path (start and end)—MUST NOT present only an empty, non-actionable form.
- **FR-014**: On studio home, tapping a day MUST list that day’s **programs to manage** (studio day panel), distinct from freelancer time-edit UI.
- **FR-015**: Each studio day program MUST show whether **someone has accepted**; **accepted** MUST use a **green** visual status plus plain-language status text in en/te/hi.
- **FR-016**: Non-accepted studio programs MUST NOT use the same green accepted treatment (waiting/open/other plain status).

### Key Entities

- **HomeMonthView**: Current (or browsed) month grid on role home with per-day status markers.
- **DayStatusMark**: Available / blocked (and for studio, shoot / hiring markers) for one calendar day.
- **DayBlockDetail**: One timed entry on a day — start, end, label (function/shoot/busy).
- **StudioDayProgram**: A program/shoot/function the studio manages on a given day — identity, time, role needed, acceptance status.
- **ProgramAcceptStatus**: `accepted` (green) | `waiting` | `open` (and optional deposit-pending note).
- **PlainLabelSet**: User-visible names for hire, calendar, and shoot-day screens in en/te/hi.
- **CalendarFirstHireDraft**: Dates and times chosen before job details (carried into the short form step).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In a cold test with 3 people who know basic English only, ≥ 2 correctly explain the studio primary button’s purpose without hearing the words “call sheet” or “dayboard.”
- **SC-002**: From studio home, tapping the primary hire action shows a month calendar as the first hire screen in under 2 seconds of navigation (no form-first).
- **SC-003**: Freelancer home shows current-month free vs blocked markers without opening a separate “Days” tab first (home itself is calendar-led).
- **SC-004**: Studio home calendar is visually/ structurally distinct from freelancer home and an untrained studio tester can start a date-based hire in ≤ 3 minutes.
- **SC-005**: 100% of changed chrome strings exist in en, te, and hi with plain meaning (no leftover visible jargon on primary paths).
- **SC-006**: Customer-perspective gate Pass on studio home, talent home, and hire-from-calendar path for “know next tap” and trust vs WhatsApp.
- **SC-007**: On a blocked day (talent or hire calendar), an untrained user can state the blocking **time** and **function/label** within 10 seconds of opening the day.
- **SC-008**: On a free talent day, user can add a free or busy time range in ≤ 2 minutes without hitting a dead empty form.
- **SC-009**: On a studio day with mixed programs, accepted ones are recognizable as green within 3 seconds; waiting/open are not green.

## Assumptions

- Default English labels (product may tune wording in plan/tasks):
  - “New shoot” or “Hire crew” instead of “New call sheet”
  - “My calendar” / “Calendar” instead of “Dayboard”
  - “Shoot days” or “Job calendar” instead of “Open job dayboard”
  - “Free” / “Busy” or “Available” / “Blocked” for day marks
  - “Program” / “Shoot” / “Function” for studio day items (prefer “Shoot” or function label the studio already entered)
  - “Accepted” (green) / “Waiting” / “Open”
- `004-calendar-first-ux` intent remains valid; this feature prioritizes **shipping** calendar-on-home + calendar-first hire + **renaming** + **day detail** so the running app matches user expectation.
- Exact time entry and conflict rules from `003` stay.
- “Accepted” means at least one crew member accepted the offer for that program/role; green is the primary signal; deposit-pending may be a secondary note.
- Demo/seed data may supply sample blocked days and accepted/waiting programs for validation.
- Admin web is unchanged.
- “Different studio view” means layout, day panel, and markers optimized for hiring—not a separate product.

## Out of Scope

- Changing deposit, chat, or offer queue algorithms (beyond displaying accept status)
- Portfolio / Instagram / gear (`005`)
- Full redesign of lookbook cards
- Teaching industry film-set jargon inside the app
- Native media upload
- Real-time multi-device sync guarantees beyond existing app patterns (seed/local OK for demo)
