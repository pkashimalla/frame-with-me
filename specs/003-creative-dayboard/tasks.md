# Tasks: Creative Dayboard & Craft Engagement

**Input**: Design documents from `/specs/003-creative-dayboard/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`  
**Tests**: Domain unit tests required by plan (ConflictCheck, migrate, timed validate, craft helpers)  
**Organization**: US1 talent Dayboard · US2 studio timed hire · US3 craft signals

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no incomplete dependencies)
- **[Story]**: [US1]–[US3] on user-story phases only
- Paths under `packages/domain/`, `apps/mobile/`, `packages/ui/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: i18n keys and folder scaffolding for Dayboard / conflict / craft

- [X] T001 Add Dayboard, conflict, window-editor, and soft-max i18n keys to `apps/mobile/src/i18n/locales/en.json`
- [X] T002 [P] Add matching Dayboard/conflict/craft keys to `apps/mobile/src/i18n/locales/te.json`
- [X] T003 [P] Add matching Dayboard/conflict/craft keys to `apps/mobile/src/i18n/locales/hi.json`
- [X] T004 Create `packages/domain/src/craft/` directory placeholder (export barrel ready for helpers)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Domain interval model + ConflictCheck — MUST complete before story UI

**⚠️ CRITICAL**: No Dayboard/hire/Accept UI wiring until ConflictCheck + migration + exports exist and tests pass

- [X] T005 Define `AvailabilityWindow` types and helpers in `packages/domain/src/availability/AvailabilityWindow.ts`
- [X] T006 [P] Implement `migrateLegacyDay` (open→06:00–22:00, busy→[]) in `packages/domain/src/availability/migrateLegacyDay.ts`
- [X] T007 Implement `checkConflict` (overlap + 90m buffer default) in `packages/domain/src/availability/ConflictCheck.ts` per `contracts/conflict-check.md`
- [X] T008 [P] Implement `fitsAvailabilityWindow` in `packages/domain/src/availability/ConflictCheck.ts` (or adjacent module)
- [X] T009 Extend `functionDates` shape with `startMin`/`endMin` in `packages/domain/src/ports/JobRepository.ts` and validate in `packages/domain/src/jobs/CallSheetService.ts`
- [X] T010 Update `confirmDepositPaid` / booking lock to interval `BookingBlock` style in `packages/domain/src/bookings/BookingConfirmService.ts` (stop whole-day Busy as sole lock)
- [X] T011 Export new availability/conflict APIs from `packages/domain/src/index.ts`
- [X] T012 Write Jest unit tests for conflict/buffer/migrate/fitsWindow in `packages/domain/src/availability/__tests__/ConflictCheck.test.ts`
- [X] T013 [P] Write Jest unit tests for timed call-sheet validation in `packages/domain/src/jobs/__tests__/CallSheetService.test.ts` (extend or add)
- [X] T014 [P] Write/adjust booking confirm tests for interval lock in `packages/domain/src/bookings/__tests__/BookingConfirmService.test.ts`

**Checkpoint**: `npm test --workspace=@frame-with-me/domain` green for conflict + timed functions — story UI can begin

---

## Phase 3: User Story 1 — Freelancer Dayboard (Priority: P1) 🎯 MVP

**Goal**: Week strip + agenda of timed blocks; free windows; Accept refuses conflicts with localized copy

**Independent Test**: Seed two non-overlapping Saturday blocks → both visible with times; Accept overlapping/buffered offer → ErrorBanner; morning-only window blocks evening offer

### Implementation for User Story 1

- [X] T015 [P] [US1] Add optional `WeekStrip` UI helper in `packages/ui/src/components/WeekStrip.tsx`
- [X] T016 [P] [US1] Add optional `DayBlockRow` UI helper in `packages/ui/src/components/DayBlockRow.tsx`
- [X] T017 [US1] Export WeekStrip/DayBlockRow from `packages/ui/src/index.ts`
- [X] T018 [US1] Rebuild talent calendar as Dayboard (week + agenda + skeletons/empty) in `apps/mobile/app/calendar.tsx`
- [X] T019 [US1] Add free-window editor UX (add/edit windows for selected day) in `apps/mobile/app/calendar.tsx` (or `apps/mobile/app/availability-windows.tsx` + link)
- [X] T020 [US1] Seed week-bounded demo windows/blocks (no fetch-all) used by Dayboard in `apps/mobile/app/calendar.tsx` or `apps/mobile/src/data/dayboardSeed.ts`
- [X] T021 [US1] Wire offer Accept through `checkConflict` + `fitsAvailabilityWindow` with `ErrorBanner` in `apps/mobile/app/offers.tsx`
- [X] T022 [US1] Soft-max (≥4 blocks/day) localized warning path on Accept in `apps/mobile/app/offers.tsx` (warn only; conflict remains hard rule)
- [X] T023 [US1] Customer-perspective pass for Dayboard + offers (`.cursor/agents/customer-perspective.md`); fix clarity issues

**Checkpoint**: US1 independently demoable vs quickstart Scenarios A–C

---

## Phase 4: User Story 2 — Studio timed call sheet (Priority: P1)

**Goal**: Call sheet functions have start/end; studio job dayboard shows blocks; matching respects free windows; 002 chrome preserved

**Independent Test**: Haldi + Reception same date with times both visible; morning-only talent not available for evening; Back + deposit amount still work

### Implementation for User Story 2

- [X] T024 [US2] Extend hire form with start/end (or duration→endMin) per function in `apps/mobile/app/hire.tsx`
- [X] T025 [US2] Validate timed call sheet via domain `validateCallSheet` before navigation in `apps/mobile/app/hire.tsx`
- [X] T026 [P] [US2] Add studio job dayboard screen `apps/mobile/app/job-dayboard.tsx` listing timed functions with AppHeader Back
- [X] T027 [US2] Link hire success / studio home to job dayboard in `apps/mobile/app/hire.tsx` and `apps/mobile/app/studio.tsx`
- [X] T028 [US2] Filter lookbook/availability presentation using `fitsAvailabilityWindow` for function times in `apps/mobile/app/lookbook.tsx` (seeded filter OK)
- [X] T029 [US2] Customer-perspective pass for timed hire + job dayboard; confirm no 002 Back/deposit regression

**Checkpoint**: US2 independently demoable vs quickstart Scenario D

---

## Phase 5: User Story 3 — Craft signals (Priority: P2)

**Goal**: Discreet Slate Score / streak / freshness / worked-with on LookCard; no XP walls on hire CTA

**Independent Test**: Lookbook portfolio-first with secondary craft marks; no phone; studio home CTA uncluttered; customer-perspective Pass

### Implementation for User Story 3

- [X] T030 [P] [US3] Implement Slate Score / streak / freshness pure helpers in `packages/domain/src/craft/CraftScore.ts` per `research.md` R6 weights
- [X] T031 [P] [US3] Add Jest tests for craft helpers in `packages/domain/src/craft/__tests__/CraftScore.test.ts`
- [X] T032 [US3] Export craft helpers from `packages/domain/src/index.ts`
- [X] T033 [US3] Extend `LookCard` with optional craft band props (no phone) in `packages/ui/src/components/LookCard.tsx`
- [X] T034 [US3] Pass seeded craft marks into lookbook/roster cards in `apps/mobile/app/lookbook.tsx` and `apps/mobile/app/roster.tsx`
- [X] T035 [US3] Verify studio home has no XP/badge wall above primary CTA in `apps/mobile/app/studio.tsx`
- [X] T036 [US3] Customer-perspective pass for lookbook craft marks + hire home clutter check

**Checkpoint**: US3 independently demoable vs quickstart Scenario E

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: QA vs contracts, constitution gates, quickstart A–F

- [X] T037 Grep/guard: no phone/PII on LookCard craft paths under `apps/mobile/` and `packages/ui/`
- [X] T038 [P] Confirm Dayboard loads only week window (no all-history) in `apps/mobile/app/calendar.tsx` / seed module
- [X] T039 Run `.specify/checklists/post-change-security-memory.md` on domain + UI changes
- [X] T040 Execute `specs/003-creative-dayboard/quickstart.md` scenarios A–F and record gaps
- [X] T041 Final customer-perspective gate (Dayboard + lookbook + hire) — must PASS scorecard
- [X] T042 Update `AGENTS.md` active-feature notes if task outcomes change artifact status

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (1)** → **Foundational (2)** → blocks all stories  
- **US1 (3)** and **US2 (4)** after foundational; can parallel if staffed (different primary files)  
- **US3 (5)** after LookCard/lookbook exist (may start after US1 lookbook touch or in parallel on craft domain)  
- **Polish (6)** after desired stories complete  

### User Story Dependencies

- **US1**: Needs ConflictCheck + windows (Phase 2 only)  
- **US2**: Needs timed `functionDates` validation (Phase 2); lookbook filter can use US1 window concepts  
- **US3**: Needs LookCard; independent of Accept conflict once domain craft helpers exist  

### Parallel Opportunities

- T001–T003 i18n files  
- T006 migrate while T005 types settle (careful sequencing)  
- T012–T014 domain test files  
- T015–T016 WeekStrip / DayBlockRow  
- T026 job-dayboard while T024 hire form (different files)  
- T030–T031 craft helper + tests  

---

## Parallel Example: User Story 1

```bash
Task: "Add WeekStrip in packages/ui/src/components/WeekStrip.tsx"
Task: "Add DayBlockRow in packages/ui/src/components/DayBlockRow.tsx"
Task: "Wire offers ConflictCheck in apps/mobile/app/offers.tsx"
```

---

## Parallel Example: User Story 2

```bash
Task: "Timed fields in apps/mobile/app/hire.tsx"
Task: "Job dayboard screen apps/mobile/app/job-dayboard.tsx"
```

---

## Implementation Strategy

### MVP First (US1 only)

1. Phase 1–2 (i18n + ConflictCheck domain + tests)  
2. Phase 3 US1 Dayboard + Accept conflict  
3. **STOP** — validate quickstart A–C  
4. Then US2 → US3 → polish  

### Incremental Delivery

1. Domain green → demo conflict in REPL/tests  
2. US1 → talent Dayboard demo  
3. US2 → studio timed hire demo  
4. US3 → craft marks without clutter  
5. Polish → security/memory + customer-perspective PASS  

---

## Notes

- Prefer domain pure functions over UI-only time math  
- Seeded data OK; never show “TODO” or raw error codes  
- After each code change: post-change security-memory checklist  
- User-facing: customer-perspective agent on Dayboard / hire / lookbook  
