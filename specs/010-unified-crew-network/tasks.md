# Tasks: Unified Crew Network

**Input**: Design documents from `/specs/010-unified-crew-network/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`  
**Tests**: Domain unit tests for parties / legacy map / self-hire / deposit payer (plan); manual quickstart A–D  
**Organization**: US1 one network + home · US2 job-scoped hirer/worker · US3 Hire help + Find work chrome

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no incomplete dependencies)
- **[Story]**: [US1]–[US3] on user-story phases only
- Paths under `apps/mobile/`, `packages/domain/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: i18n + unified tab config stubs

- [X] T001 Add unified-network keys (`home.hireHelp`, `home.findWork`, `job.hirer`, `job.worker`, `job.selfAcceptBlocked`, `flavor.studioBrand`, `flavor.solo`, `flavor.skip`, `role.networkTitle` / onboarding copy) to `apps/mobile/src/i18n/locales/en.json` (craft labels only — no LinkedIn Job/Network)
- [X] T002 [P] Add matching keys to `apps/mobile/src/i18n/locales/te.json`
- [X] T003 [P] Add matching keys to `apps/mobile/src/i18n/locales/hi.json`
- [X] T004 Update `apps/mobile/src/shell/tabConfig.ts` for a **unified** primary tab + MoreAction set (Home, Hire help / Find crew, Favorites or Offers, More) usable by `/home`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Domain types + pure helpers before home/onboarding rewiring

**⚠️ CRITICAL**: No `/home` or onboarding fork removal until this phase completes

- [X] T005 Extend domain types with `ProfileFlavor` and job-party shapes in `packages/domain/src/types.ts` (or adjacent module) per `data-model.md`
- [X] T006 [P] Implement `mapLegacyPrimaryMode` in `packages/domain/src/auth/RoleSelection.ts` (or `packages/domain/src/auth/mapLegacyPrimaryMode.ts`) → flavor + `/home` landing
- [X] T007 [P] Implement `resolveJobParties`, `assertNotSelfAccept`, `assertDepositPayer` in `packages/domain/src/jobs/jobParties.ts` (or `hire/`)
- [X] T008 Export new helpers/types from `packages/domain/src/index.ts`
- [X] T009 [P] Unit tests for legacy map + self-accept + deposit payer in `packages/domain/src/auth/__tests__/` and/or `packages/domain/src/jobs/__tests__/jobParties.test.ts`
- [X] T010 Optional demo seed: ensure shoot needs carry `hirerUserId` in `apps/mobile/src/data/` hire/calendar seeds used by deposit/offers

**Checkpoint**: Domain ready — US1–US3 can proceed

---

## Phase 3: User Story 1 — One network, post or pick (Priority: P1) 🎯 MVP

**Goal**: After OTP, land on one calendar home; same account can open hire and work paths; legacy studio/talent no longer silo capabilities

**Independent Test**: Quickstart A — verify → home with Hire help + Find work; no forever Studio-only / Freelancer-only gate

### Implementation for User Story 1

- [X] T011 [US1] Create canonical `apps/mobile/app/home.tsx` calendar-led shell (reuse 009 ShellHeader + IconTabBar + MonthCalendar patterns from studio/talent)
- [X] T012 [US1] Wire `apps/mobile/app/index.tsx` post-OTP to `/home` (remove capability fork that sends talent-only vs studio-only)
- [X] T013 [US1] Repurpose or replace `apps/mobile/src/screens/RoleSelectScreen.tsx` as optional flavor step (`studio_brand` / `solo` / skip) that never blocks hire/work — or skip straight to home per research R2
- [X] T014 [US1] Make `apps/mobile/app/studio.tsx` redirect/replace to `/home`
- [X] T015 [P] [US1] Make `apps/mobile/app/talent.tsx` redirect/replace to `/home`
- [X] T016 [US1] Persist optional flavor (AsyncStorage helper under `apps/mobile/src/` e.g. `profile/FlavorStore.ts`) without gating routes
- [X] T017 [US1] Customer-perspective pass for onboarding → one home (`.cursor/agents/customer-perspective.md`)

**Checkpoint**: US1 demoable — one account reaches unified home

---

## Phase 4: User Story 2 — Job-scoped hirer and worker (Priority: P1)

**Goal**: Jobs/bookings show hirer vs worker; deposit payer = hirer; self-accept blocked; posting does not busy hirer

**Independent Test**: Quickstart B + C party rules — A hires B, A pays deposit; self-accept blocked; post≠busy

### Implementation for User Story 2

- [X] T018 [US2] Thread `hirerUserId` through hire create / offer-status / booking demo paths in `apps/mobile/app/hire-calendar.tsx`, `hire.tsx`, and related offer screens
- [X] T019 [US2] Gate accept action with `assertNotSelfAccept` and show `t('job.selfAcceptBlocked')` in offers/accept UI (`apps/mobile/app/offers.tsx` and/or offer-status)
- [X] T020 [US2] Update `apps/mobile/app/deposit.tsx` to call `assertDepositPayer` / only allow hirer; show hirer/worker labels via `t('job.hirer')` / `t('job.worker')`
- [X] T021 [P] [US2] Surface hirer/worker plain labels on booking or offer-status UI (`apps/mobile/app/booking.tsx` and/or `offer-status.tsx`)
- [X] T022 [US2] Verify calendar busy rule: posting does not force hirer busy; confirmed worker busy remains (document in home/calendar seed usage; adjust if any code marks hirer busy on create)
- [X] T023 [US2] Add flavor picker on profile (`apps/mobile/app/studio-profile.tsx` and/or unified profile path) — display only
- [X] T024 [US2] Customer-perspective pass for hirer/worker + deposit clarity (`.cursor/agents/customer-perspective.md`)

**Checkpoint**: US2 demoable — parties and deposit correct

---

## Phase 5: User Story 3 — Hire help + Find work home actions (Priority: P2)

**Goal**: Calendar home primary verbs; Find work → offers + free-day guidance; trusted hire paths kept

**Independent Test**: Quickstart C/D — Hire help → date/shoot first; Find work → offers/empty; craft labels; redirects

### Implementation for User Story 3

- [X] T025 [US3] Add prominent **Hire help** + **Find work** CTAs on `apps/mobile/app/home.tsx` (Hire help → `/hire-calendar`; Find work → `/offers`)
- [X] T026 [US3] Improve offers empty state in `apps/mobile/app/offers.tsx` with guidance to mark free days (link back to `/home` or calendar) using i18n keys
- [X] T027 [US3] Ensure Find crew / Favorites / dual-path hire entry points remain reachable from home or tabs (`tabConfig` + More) without removing 008 flows
- [X] T028 [US3] Grep/fix primary chrome for LinkedIn Job/Network or leftover role-silo copy in `apps/mobile` user-facing strings
- [X] T029 [US3] Customer-perspective pass for Hire help / Find work verbs (hire-first and work-first personas)

**Checkpoint**: Full unified home verbs + trusted paths intact

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: QA gates across stories

- [X] T030 Manual walkthrough of `specs/010-unified-crew-network/quickstart.md` scenarios A–D
- [X] T031 [P] Complete `.specify/checklists/post-change-security-memory.md` (self-hire block; deposit payer; no new PII)
- [X] T032 [P] Final customer-perspective sweep on `/home`
- [X] T033 Confirm `AGENTS.md` + `.specify/feature.json` point at `specs/010-unified-crew-network/`
- [X] T034 Optional: note or draft constitution product one-liner update (crew network hire+work) in `.specify/memory/constitution.md` — only if stakeholders agree; do not block ship

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Start immediately
- **Foundational (Phase 2)**: Blocks all user stories (domain helpers)
- **US1 (Phase 3)**: Needs foundation; delivers MVP home
- **US2 (Phase 4)**: Needs domain parties; can start after T008; prefers `/home` exists for end-to-end demo
- **US3 (Phase 5)**: Needs `/home` from US1; polishes verbs/empty states
- **Polish (Phase 6)**: After US1–US3

### User Story Dependencies

```text
Setup → Foundational
              ├─→ US1 (unified home) 🎯 MVP
              ├─→ US2 (job parties)     [domain ready; best after US1 for E2E]
              └─→ US3 (home verbs)      [after US1 home exists]
Polish last
```

### Parallel Opportunities

- T002 ∥ T003 after T001  
- T006 ∥ T007 after T005  
- T014 ∥ T015 after T011  
- T021 ∥ T020 after party helpers  
- T031 ∥ T032  

### Within Each Story

- Domain before UI gates  
- Customer gate before marking story done  

---

## Parallel Example: Foundational

```text
T006 mapLegacyPrimaryMode
T007 jobParties helpers
T009 unit tests
```

## Parallel Example: US1 redirects

```text
T014 studio.tsx → /home
T015 talent.tsx → /home
```

---

## Implementation Strategy

### MVP First

1. Phase 1–2 Setup + domain  
2. **US1** `/home` + onboarding  
3. **STOP** — validate quickstart A  

### Incremental Delivery

1. US2 parties + deposit  
2. US3 Hire help / Find work polish  
3. Polish + gates  

### Suggested MVP scope

**US1** (one network home). Then US2 for money/trust correctness; US3 for verb clarity.

---

## Notes

- Canonical route `/home`; studio/talent are compat redirects  
- Flavor never gates capabilities  
- Associations / elections / voting — do not implement  
- After code: security-memory PASS/FAIL in reply  
- Commit only when user asks  
