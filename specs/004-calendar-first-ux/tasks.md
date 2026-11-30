# Tasks: Calendar-First Creative UX

**Input**: Design documents from `/specs/004-calendar-first-ux/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`  
**Tests**: Optional domain helper tests if month/overlap pure utils added (plan)  
**Organization**: US1 talent calendar · US2 studio calendar-first hire · US3 homes + role switch · US4 attraction

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no incomplete dependencies)
- **[Story]**: [US1]–[US4] on user-story phases only
- Paths under `apps/mobile/`, `packages/ui/`, `packages/domain/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: i18n keys and session module scaffolding

- [ ] T001 Add calendar-first / free-busy / role-switch / attraction i18n keys to `apps/mobile/src/i18n/locales/en.json`
- [ ] T002 [P] Add matching keys to `apps/mobile/src/i18n/locales/te.json`
- [ ] T003 [P] Add matching keys to `apps/mobile/src/i18n/locales/hi.json`
- [ ] T004 Create primary-mode session helper stub in `apps/mobile/src/session/primaryMode.ts` (get/set API shape)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared MonthCalendar, time fields, mode persistence, self-serve overlap helper — MUST complete before story screens

**⚠️ CRITICAL**: No US1–US4 screen rewrites until MonthCalendar + TimeRangeFields + primaryMode exist

- [ ] T005 Implement `buildMonthCells(year, month)` pure helper in `packages/domain/src/calendar/monthGrid.ts` (Asia/Kolkata-safe date strings)
- [ ] T006 [P] Add Jest tests for month grid edges in `packages/domain/src/calendar/__tests__/monthGrid.test.ts`
- [ ] T007 Implement self-serve overlap guard (`assertSelfServeNoOverlap` or equivalent) in `packages/domain/src/availability/SelfServeBlocks.ts`
- [ ] T008 [P] Export calendar/self-serve helpers from `packages/domain/src/index.ts`
- [ ] T009 Implement `MonthCalendar` in `packages/ui/src/components/MonthCalendar.tsx` (prev/next, select day, marker tones, ≥44 hit targets)
- [ ] T010 [P] Implement `TimeRangeFields` in `packages/ui/src/components/TimeRangeFields.tsx` (start/end HH:MM)
- [ ] T011 [P] Implement `AttractionStrip` shell in `packages/ui/src/components/AttractionStrip.tsx` (title/body/action; no XP)
- [ ] T012 Export MonthCalendar, TimeRangeFields, AttractionStrip from `packages/ui/src/index.ts`
- [ ] T013 Implement AsyncStorage-backed get/set `PrimaryMode` in `apps/mobile/src/session/primaryMode.ts`
- [ ] T014 Wire onboarding role select to persist mode in `apps/mobile/app/index.tsx`

**Checkpoint**: Shared calendar + session ready — story UI can begin

---

## Phase 3: User Story 1 — Freelancer owns a real calendar (Priority: P1) 🎯 MVP

**Goal**: Month calendar primary; select day; add free/busy with exact start/end; bookings still visible

**Independent Test**: Change month → pick Saturday → save free 06:00–12:00 and busy 14:00–18:00 → both labeled; customer-perspective Pass

### Implementation for User Story 1

- [ ] T015 [US1] Rebuild talent Dayboard with MonthCalendar + selected-day agenda in `apps/mobile/app/calendar.tsx`
- [ ] T016 [US1] Add free-block editor using TimeRangeFields + domain validation in `apps/mobile/app/calendar.tsx`
- [ ] T017 [US1] Add busy-block editor (self-serve) with overlap refuse + ErrorBanner in `apps/mobile/app/calendar.tsx`
- [ ] T018 [US1] Render booking blocks read-only (studio name, role, times; no phone) in `apps/mobile/app/calendar.tsx`
- [ ] T019 [US1] Empty-day state CTA to add free/busy (“block your Saturday” tone) in `apps/mobile/app/calendar.tsx`
- [ ] T020 [US1] Seed month-bounded demo data (no full history) in `apps/mobile/src/data/dayboardSeed.ts` (extend or replace week-only seed)
- [ ] T021 [US1] Customer-perspective pass for Dayboard (`.cursor/agents/customer-perspective.md`); fix clarity issues

**Checkpoint**: US1 independently demoable vs quickstart Scenario A

---

## Phase 4: User Story 2 — Studio New call sheet starts on calendar (Priority: P1)

**Goal**: New call sheet opens calendar-first; details second; timed functions preserved to dayboard/lookbook

**Independent Test**: New call sheet → calendar first → Haldi + Reception times → details → dayboard; Back works

### Implementation for User Story 2

- [ ] T022 [US2] Create `apps/mobile/app/hire-calendar.tsx` (MonthCalendar + staged TimedFunction list + TimeRangeFields + Continue)
- [ ] T023 [US2] Point studio “New call sheet” primary CTA to `/hire-calendar` in `apps/mobile/app/studio.tsx`
- [ ] T024 [US2] Refactor `apps/mobile/app/hire.tsx` into details step consuming functions params + short name/role/rate form
- [ ] T025 [US2] Preserve draft functions on Back from hire details to hire-calendar (params/state) across `hire.tsx` / `hire-calendar.tsx`
- [ ] T026 [US2] Ensure job-dayboard / lookbook still receive timed functions from calendar-first path in `apps/mobile/app/hire.tsx`
- [ ] T027 [US2] Customer-perspective pass for calendar-first hire; confirm deposit/Back chrome not regressed on later steps

**Checkpoint**: US2 independently demoable vs quickstart Scenario B

---

## Phase 5: User Story 3 — Creative homes + role switch (Priority: P1)

**Goal**: Intuitive studio/talent homes; switch Studio/Talent/Both without re-auth; calendar cue on studio home

**Independent Test**: Studio → switch to Talent → Dayboard; reverse; no re-OTP

### Implementation for User Story 3

- [ ] T028 [P] [US3] Add role-switch control UI on studio home in `apps/mobile/app/studio.tsx`
- [ ] T029 [P] [US3] Add role-switch control UI on talent home in `apps/mobile/app/talent.tsx`
- [ ] T030 [US3] Add/extend settings entry for role switch in `apps/mobile/app/settings-lang.tsx` or `apps/mobile/app/settings-role.tsx`
- [ ] T031 [US3] On role switch: persist mode + `router.replace` role home + abandon hire draft in session/nav helpers under `apps/mobile/src/session/`
- [ ] T032 [US3] Restyle studio home: dominant New call sheet + calendar-first cue linking `/hire-calendar` in `apps/mobile/app/studio.tsx`
- [ ] T033 [US3] Restyle talent home: dominant Dayboard CTA + clear offers path in `apps/mobile/app/talent.tsx`
- [ ] T034 [US3] Customer-perspective pass for both homes + role switch recoverability

**Checkpoint**: US3 independently demoable vs quickstart Scenario C/D (homes)

---

## Phase 6: User Story 4 — Attraction without toy games (Priority: P2)

**Goal**: ≤1 attraction strip on homes; Dayboard empty invites calendar action; no XP/PII

**Independent Test**: Homes show at most one strip; Lookbook craft still secondary; empty Dayboard CTA present

### Implementation for User Story 4

- [ ] T035 [P] [US4] Wire AttractionStrip (next shoot / open Saturday) on studio home in `apps/mobile/app/studio.tsx`
- [ ] T036 [P] [US4] Wire AttractionStrip on talent home in `apps/mobile/app/talent.tsx`
- [ ] T037 [US4] Verify Dayboard empty CTA remains attraction-friendly (no dead void) in `apps/mobile/app/calendar.tsx`
- [ ] T038 [US4] Grep/guard: no XP/badge wall / phone on home strips under `apps/mobile/app/`
- [ ] T039 [US4] Customer-perspective pass for attraction clutter vs primary CTAs

**Checkpoint**: US4 independently demoable vs quickstart Scenario D/E

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: QA vs contracts and constitution gates

- [ ] T040 Confirm 003 Accept conflict still works after availability editor changes (smoke `apps/mobile/app/offers.tsx`)
- [ ] T041 [P] Run `.specify/checklists/post-change-security-memory.md` on UI/session changes
- [ ] T042 Execute `specs/004-calendar-first-ux/quickstart.md` scenarios A–E and record gaps
- [ ] T043 Final customer-perspective gate (Dayboard + hire-calendar + homes) — must PASS
- [ ] T044 Update `AGENTS.md` active-feature artifact notes if needed

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (1)** → **Foundational (2)** → blocks all stories  
- **US1 (3)** after foundational (needs MonthCalendar)  
- **US2 (4)** after foundational; can parallel US1 if staffed (different routes)  
- **US3 (5)** after session T013–T014; can parallel late US1/US2 on home files carefully  
- **US4 (6)** after AttractionStrip (T011) and homes exist (prefer after US3)  
- **Polish (7)** after desired stories  

### User Story Dependencies

- **US1**: Foundational only  
- **US2**: Foundational; shares MonthCalendar/TimeRangeFields with US1  
- **US3**: Session persistence; independent of calendar editors  
- **US4**: Homes from US3 + AttractionStrip  

### Parallel Opportunities

- T001–T003 i18n  
- T009–T011 UI components  
- T028–T029 role switch on studio/talent homes  
- T035–T036 attraction on both homes  
- US1 + US2 by two developers after Phase 2  

---

## Parallel Example: User Story 1

```bash
Task: "MonthCalendar in packages/ui/src/components/MonthCalendar.tsx"
Task: "TimeRangeFields in packages/ui/src/components/TimeRangeFields.tsx"
Task: "Rebuild calendar.tsx Dayboard"
```

---

## Parallel Example: User Story 2

```bash
Task: "Create hire-calendar.tsx"
Task: "Point studio CTA to /hire-calendar in studio.tsx"
```

---

## Implementation Strategy

### MVP First (US1 only)

1. Phase 1–2 (i18n, MonthCalendar, session)  
2. Phase 3 US1 talent Dayboard  
3. **STOP** — validate Scenario A  
4. Then US2 → US3 → US4 → polish  

### Incremental Delivery

1. Foundation → demo MonthCalendar in isolation  
2. US1 → freelancer calendar trust  
3. US2 → studio calendar-first hire  
4. US3 → role recovery + homes  
5. US4 → attraction polish  

---

## Notes

- Reuse 003 conflict/buffer; do not weaken Accept checks  
- Prefer `@frame-with-me/ui` over one-off calendar styles  
- After code changes: security-memory checklist + customer-perspective on UX  
- Max one AttractionStrip per home  
