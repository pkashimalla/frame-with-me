# Tasks: Plain-Language Calendar Home

**Input**: Design documents from `/specs/006-plain-calendar-home/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`  
**Tests**: Domain unit tests for `monthGrid` + `dayStatus` (plan / constitution §VII)  
**Organization**: US1 plain labels · US2 hire→calendar · US3 talent home · US4 studio home

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no incomplete dependencies)
- **[Story]**: [US1]–[US4] on user-story phases only
- Paths under `apps/mobile/`, `packages/ui/`, `packages/domain/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Plain i18n keys and calendar seed scaffolding

- [X] T001 Replace/add plain-language hire/calendar/status keys in `apps/mobile/src/i18n/locales/en.json` (Hire help, My calendar, Shoot days, Free/Busy/Booked, Accepted/Waiting/Open — no visible call sheet/dayboard)
- [X] T002 [P] Add matching plain keys to `apps/mobile/src/i18n/locales/te.json`
- [X] T003 [P] Add matching plain keys to `apps/mobile/src/i18n/locales/hi.json`
- [X] T004 Create seed stub for month marks / blocks / programs in `apps/mobile/src/data/homeCalendarSeed.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Month grid domain + shared calendar UI — MUST complete before home/hire rewrites

**⚠️ CRITICAL**: No US2–US4 screen rewrites until MonthCalendar + Legend + TimeRangeFields + seeds shape exist

- [X] T005 Implement `buildMonthCells(year, month)` in `packages/domain/src/calendar/monthGrid.ts` (`YYYY-MM-DD` cells + padding)
- [X] T006 [P] Add Jest tests for month grid edges in `packages/domain/src/calendar/__tests__/monthGrid.test.ts`
- [X] T007 Implement `aggregateDayMarks` / day-status helpers in `packages/domain/src/calendar/dayStatus.ts` (free/busy/booked/empty/mixed)
- [X] T008 [P] Add Jest tests for day-status aggregation in `packages/domain/src/calendar/__tests__/dayStatus.test.ts`
- [X] T009 Export calendar helpers from `packages/domain/src/index.ts` (explicit named exports preferred for Metro)
- [X] T010 Implement `MonthCalendar` in `packages/ui/src/components/MonthCalendar.tsx` (prev/next, select day, marker tones, ≥44 hit targets)
- [X] T011 [P] Implement `CalendarLegend` in `packages/ui/src/components/CalendarLegend.tsx` (labels via props)
- [X] T012 [P] Implement `TimeRangeFields` in `packages/ui/src/components/TimeRangeFields.tsx` (start/end HH:MM)
- [X] T013 [P] Implement `DayBlockList` in `packages/ui/src/components/DayBlockList.tsx` (time + label rows)
- [X] T014 [P] Implement `StudioProgramRow` in `packages/ui/src/components/StudioProgramRow.tsx` (green Accepted vs Waiting/Open)
- [X] T015 Export MonthCalendar, CalendarLegend, TimeRangeFields, DayBlockList, StudioProgramRow from `packages/ui/src/index.ts`
- [X] T016 Fill demo seed data (blocked days with function labels; mixed Accepted/Waiting programs) in `apps/mobile/src/data/homeCalendarSeed.ts`

**Checkpoint**: Shared calendar primitives + seed ready — story UI can begin

---

## Phase 3: User Story 1 — Words everyone understands (Priority: P1)

**Goal**: Primary chrome uses plain India English / te / hi — no visible call sheet or dayboard

**Independent Test**: Cold studio/talent homes; tester names primary CTA without jargon; quickstart A

### Implementation for User Story 1

- [X] T017 [US1] Wire studio primary CTA and secondary job-agenda labels to plain keys in `apps/mobile/app/studio.tsx`
- [X] T018 [P] [US1] Wire talent calendar/home chrome to plain keys in `apps/mobile/app/talent.tsx`
- [X] T019 [US1] Retitle job agenda screen copy to Shoot days (or equivalent) in `apps/mobile/app/job-dayboard.tsx`
- [X] T020 [P] [US1] Update hire screen title/fields to plain Job details wording in `apps/mobile/app/hire.tsx`
- [X] T021 [US1] Grep mobile locales/screens for remaining user-visible “call sheet” / “dayboard” English and remove from UI paths under `apps/mobile/`

**Checkpoint**: US1 independently demoable vs quickstart Scenario A

---

## Phase 4: User Story 2 — Hire help opens calendar first (Priority: P1) 🎯 MVP slice with US1

**Goal**: Primary hire opens month calendar; select dates/times; inspect blocked time+function; details second

**Independent Test**: Hire help → calendar first → times → details; Back keeps draft; blocked day shows time+function; quickstart B

### Implementation for User Story 2

- [X] T022 [US2] Create `apps/mobile/app/hire-calendar.tsx` (MonthCalendar + staged functions + TimeRangeFields + Continue)
- [X] T023 [US2] Point studio primary Hire help CTA to `/hire-calendar` in `apps/mobile/app/studio.tsx` (must not open `/hire` first)
- [X] T024 [US2] Refactor `apps/mobile/app/hire.tsx` into details-only step consuming function params from hire-calendar
- [X] T025 [US2] Preserve draft functions on Back from hire details to hire-calendar across `hire.tsx` / `hire-calendar.tsx`
- [X] T026 [US2] Blocked-day inspect on hire-calendar using DayBlockList + seed blocks in `apps/mobile/app/hire-calendar.tsx`
- [X] T027 [US2] Pass timed functions through to lookbook / shoot-days from calendar-first path in `apps/mobile/app/hire.tsx`
- [X] T028 [US2] Customer-perspective pass for calendar-first hire (`.cursor/agents/customer-perspective.md`)

**Checkpoint**: US2 independently demoable vs quickstart Scenario B

---

## Phase 5: User Story 3 — Freelancer home calendar + day panels (Priority: P1)

**Goal**: Talent home = month calendar; blocked → time+function; free → add free/busy times

**Independent Test**: Talent home month + legend; blocked/free day panels; quickstart C

### Implementation for User Story 3

- [X] T029 [US3] Rebuild `apps/mobile/app/talent.tsx` with MonthCalendar + CalendarLegend as primary home content
- [X] T030 [US3] Selected-day panel: DayBlockList for blocked/booked rows from seed in `apps/mobile/app/talent.tsx`
- [X] T031 [US3] Empty/free day: Add free / Add busy via TimeRangeFields + domain validation in `apps/mobile/app/talent.tsx`
- [X] T032 [US3] Align Days tab / `apps/mobile/app/calendar.tsx` with same month+panel behavior (or redirect to home calendar experience)
- [X] T033 [US3] Customer-perspective pass for talent home calendar

**Checkpoint**: US3 independently demoable vs quickstart Scenario C

---

## Phase 6: User Story 4 — Studio home programs + green Accepted (Priority: P1)

**Goal**: Distinct studio calendar home; day → programs to manage; Accepted = green

**Independent Test**: Studio home ≠ talent; program list + green Accepted; empty day hire CTA; quickstart D

### Implementation for User Story 4

- [X] T034 [US4] Rebuild `apps/mobile/app/studio.tsx` calendar-led layout (MonthCalendar + legend + Hire help) distinct from talent
- [X] T035 [US4] Selected-day studio program panel using StudioProgramRow + seed programs in `apps/mobile/app/studio.tsx`
- [X] T036 [US4] Ensure Accepted rows use green status only; Waiting/Open non-green in `packages/ui/src/components/StudioProgramRow.tsx` / studio panel wiring
- [X] T037 [US4] Empty studio day: “No shoots this day” + Hire help for this day → `/hire-calendar` with date preselect in `apps/mobile/app/studio.tsx`
- [X] T038 [US4] Customer-perspective pass for studio home vs talent home

**Checkpoint**: US4 independently demoable vs quickstart Scenario D

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: QA gates across stories

- [X] T039 Run domain Jest for calendar helpers: `npm test --workspace=@frame-with-me/domain`
- [X] T040 [P] Manual walkthrough of `specs/006-plain-calendar-home/quickstart.md` scenarios A–E
- [X] T041 Complete `.specify/checklists/post-change-security-memory.md` (no phones on calendars; green only Accepted/Booked)
- [X] T042 [P] Final customer-perspective sweep on studio home, talent home, hire-calendar
- [X] T043 Confirm Shoot days rename + timed functions still render in `apps/mobile/app/job-dayboard.tsx` (quickstart E)
- [X] T044 Update `AGENTS.md` task pointer for 006 if needed

---

## Phase 8: Post-analyze remediation (SWM parity)

**Purpose**: Close analyze gaps A1 / T1 / G2; remove stale week UI so freelancer home cannot regress to a week strip

- [X] T045 Add `cal.mixed` + `todo.*` keys to `apps/mobile/src/i18n/locales/en.json` / `te.json` / `hi.json`; retire visible `dayboard.*` strings to `cal.*` / `shootDays.*`
- [X] T046 [P] Add `TodoStrip` in `packages/ui/src/components/TodoStrip.tsx` and export from `packages/ui/src/index.ts`
- [X] T047 Wire `cal.mixed` on talent/calendar/hire-calendar legends; mount `TodoStrip` on studio + talent homes; dedupe talent day editors in `apps/mobile/app/{talent,studio,calendar,hire-calendar,job-dayboard}.tsx`
- [X] T048 Remove unused `WeekStrip` (003 leftover) from `packages/ui` — freelancer/studio homes use `MonthCalendar` only; reload Expo if device still shows week UI

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Start immediately
- **Foundational (Phase 2)**: Depends on Setup — blocks US2–US4 UI
- **US1 (Phase 3)**: Can start after T001–T003 (labels); finish screen wiring anytime
- **US2 (Phase 4)**: Needs T010–T016 + US1 CTA keys
- **US3 (Phase 5)**: Needs foundational MonthCalendar + seed; independent of US4
- **US4 (Phase 6)**: Needs foundational + US2 hire-calendar route for empty-day CTA
- **Polish (Phase 7)**: After desired stories
- **Remediation (Phase 8)**: After analyze / SWM gap pass (mixed legend, Things to do, WeekStrip removal)

### User Story Dependencies

```text
Setup → Foundational
              ├─→ US1 (plain labels) ──┬─→ US2 (hire calendar)
              │                        └─→ US4 (studio home; uses hire-calendar)
              └─→ US3 (talent home)     [parallel with US2 after foundational]
Polish → Phase 8 remediation
```

### Parallel Opportunities

- T002 ∥ T003 after T001  
- T006 ∥ T008 after modules exist  
- T011–T014 UI shells in parallel  
- T018 ∥ T020 after keys  
- US3 can run parallel to US2 once MonthCalendar exported  

### Within Each Story

- Domain/tests before wiring panels  
- Customer-perspective before marking story done  

---

## Parallel Example: Foundational

```text
T005 monthGrid.ts
T007 dayStatus.ts
# then tests:
T006 monthGrid.test.ts
T008 dayStatus.test.ts
# UI parallel:
T010 MonthCalendar.tsx
T011 CalendarLegend.tsx
T012 TimeRangeFields.tsx
T013 DayBlockList.tsx
T014 StudioProgramRow.tsx
```

## Parallel Example: US3 + US2

```text
# after foundational:
T022 hire-calendar.tsx
T029 talent.tsx home calendar
```

---

## Implementation Strategy

### MVP First

1. Phase 1 Setup (plain i18n)  
2. Phase 2 Foundational (MonthCalendar)  
3. US1 labels + **US2 hire-calendar** (fixes “still opens form”)  
4. **STOP** — validate quickstart A–B  

### Incremental Delivery

1. US3 talent home calendar  
2. US4 studio home programs + green  
3. Polish + gates  

### Suggested MVP scope

**US1 + US2** (plain Hire help → calendar). Then US3/US4 for home-as-calendar parity with ShootWith.Me clarity.

---

## Notes

- Do **not** copy ShootWith.Me form-first hire  
- Green only for Accepted (studio) / Booked (talent grid); `cal.mixed` is free+busy (not Accepted green)  
- Home calendars are **month** (`MonthCalendar`); do not reintroduce week strips on talent/studio homes  
- No peer phones on calendars  
- All strings via `t()` en/te/hi  
- After code: security-memory PASS/FAIL in reply  
- If the device still shows a week calendar after T029/T048, clear Metro cache / reload Expo — source already uses month  
- Commit only when user asks  
