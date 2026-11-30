# Tasks: Dual-Path Hire and Favorites

**Input**: Design documents from `/specs/008-dual-path-hire-favorites/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`  
**Tests**: Domain Jest for direct/interest/favorites helpers (plan §Testing)  
**Organization**: US1 direct check · US2 interest pick · US3 favorites strip

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no incomplete dependencies)
- **[Story]**: [US1]–[US3] on user-story phases only
- Paths under `apps/mobile/`, `packages/domain/`, `packages/ui/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Plain i18n keys + demo seed stubs

- [X] T001 Add hire/favorites chrome keys (direct check, interested, pick, round 2, not selected, strip) to `apps/mobile/src/i18n/locales/en.json`; confirm Find crew / Favorites (no Lookbook/Roster primary)
- [X] T002 [P] Add matching keys to `apps/mobile/src/i18n/locales/te.json`
- [X] T003 [P] Add matching keys to `apps/mobile/src/i18n/locales/hi.json`
- [X] T004 Create seed stub `apps/mobile/src/data/hireFavoritesSeed.ts` (favorites, direct checks, interest signals/rounds, date marks)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Domain helpers + UI strip shell before story screens

**⚠️ CRITICAL**: No user-story UI wiring until this phase completes

- [X] T005 Implement `FavoriteLink` add/remove/listByOwner in `packages/domain/src/favorites/favoriteLinks.ts` (paginated page size)
- [X] T006 [P] Add Jest tests in `packages/domain/src/favorites/__tests__/favoriteLinks.test.ts`
- [X] T007 Implement DirectCheck reducer helpers in `packages/domain/src/hire/directCheck.ts` (pending/accepted/passed/expired/withdrawn)
- [X] T008 [P] Add Jest tests in `packages/domain/src/hire/__tests__/directCheck.test.ts`
- [X] T009 Implement InterestRound + InterestSignal + studio pick / round-2 close in `packages/domain/src/hire/interestRound.ts` (interest never locks calendar)
- [X] T010 [P] Add Jest tests in `packages/domain/src/hire/__tests__/interestRound.test.ts` (pick one; not_selected others; round 2)
- [X] T011 Add `dateAvailabilityHint` helper reusing calendar marks in `packages/domain/src/hire/dateAvailabilityHint.ts` (or under `calendar/`)
- [X] T012 Export new hire/favorites APIs from `packages/domain/src/index.ts` (explicit named exports)
- [X] T013 Implement `FavoritesStrip` in `packages/ui/src/components/FavoritesStrip.tsx` (capped items, tap callback, ≥44 targets)
- [X] T014 Export `FavoritesStrip` from `packages/ui/src/index.ts`
- [X] T015 Fill demo seed data in `apps/mobile/src/data/hireFavoritesSeed.ts`

**Checkpoint**: Domain + strip shell ready for US1–US3

---

## Phase 3: User Story 1 — Direct check (Priority: P1) 🎯 MVP

**Goal**: Studio sends named direct check; freelancer accept/pass; accept → talk + deposit path (not auto-confirmed)

**Independent Test**: Find crew person → Send check → Offers accept → chat/deposit reachable; Pass leaves unconfirmed (quickstart A)

### Implementation for User Story 1

- [X] T016 [US1] Wire “Send check” from Find crew / profile context in `apps/mobile/app/lookbook.tsx` (and/or `talent-public.tsx`) using DirectCheck + job/date params
- [X] T017 [US1] Show pending direct checks on freelancer `apps/mobile/app/offers.tsx` with Accept / Pass (`t()` keys); Accept MUST NOT imply deposit confirmed
- [X] T018 [US1] After Accept, navigate to talk (`/chat` or existing chat entry) and afford deposit (`/deposit`) from `apps/mobile/app/offers.tsx` / studio status surface
- [X] T019 [US1] Studio status after Pass/expire: can choose another person (update `apps/mobile/app/offer-status.tsx` or thin hire status on studio home)
- [X] T020 [US1] Fire direct-check notify via NotificationPort adapter path from composition root usage in mobile (no raw provider in UI) — hook in screen/use-case call site under `apps/mobile/`
- [X] T021 [US1] Customer-perspective pass for direct check (`.cursor/agents/customer-perspective.md`)

**Checkpoint**: US1 demoable end-to-end with seed

---

## Phase 4: User Story 2 — Interest pool + pick + round 2 (Priority: P1)

**Goal**: Freelancers mark Interested; studio Interested list picks one or starts round 2; unpicked not_selected; no Instant race

**Independent Test**: ≥2 interested → pick one → others not selected; or no one → round 2 (quickstart B / D)

### Implementation for User Story 2

- [X] T022 [US2] Add studio entry to open interest round from hire flow in `apps/mobile/app/hire.tsx` and/or `hire-calendar.tsx` (not Instant semantics)
- [X] T023 [US2] Freelancer “I’m interested” action on job/offer surface in `apps/mobile/app/offers.tsx` creating InterestSignal (no calendar lock)
- [X] T024 [US2] Create `apps/mobile/app/interested.tsx` Interested list (FlashList/page bound) with portfolio open, no peer phone
- [X] T025 [US2] Implement **Pick this person** → StudioPick + not_selected others + deposit handoff from `apps/mobile/app/interested.tsx`
- [X] T026 [US2] Implement **Try another round** (round 2) closing prior interested as not_selected in `apps/mobile/app/interested.tsx` + domain
- [X] T027 [US2] Notify not-selected / interest events via NotificationPort from mobile call sites
- [X] T028 [US2] Customer-perspective pass for interest pick vs Instant confusion (`.cursor/agents/customer-perspective.md`)

**Checkpoint**: Careful fill path works without first-accept-wins

---

## Phase 5: User Story 3 — Two-way favorites + date strip (Priority: P2)

**Goal**: Both roles favorite; Favorites strip on selected date shows availability; plain Find crew / Favorites chrome

**Independent Test**: Favorite both ways; select date → strip → Free/Busy/Booked; no Lookbook/Roster primary labels (quickstart C)

### Implementation for User Story 3

- [X] T029 [US3] Studio favorite/unfavorite freelancer on `apps/mobile/app/talent-public.tsx` / lookbook card actions; list on `apps/mobile/app/roster.tsx`
- [X] T030 [P] [US3] Freelancer favorite/unfavorite studio on studio public/profile entry; list talent-side favorites screen or section in `apps/mobile/app/roster.tsx` / talent settings-adjacent surface
- [X] T031 [US3] Mount `FavoritesStrip` on selected date in `apps/mobile/app/studio.tsx` with hints from `dateAvailabilityHint` + seed
- [X] T032 [P] [US3] Mount `FavoritesStrip` on selected date in `apps/mobile/app/talent.tsx` (and `calendar.tsx` if needed)
- [X] T033 [US3] From strip tip in hire context, afford **Send check** (US1) when studio
- [X] T034 [US3] Grep locales/screens for remaining user-visible Lookbook/Roster English and remove from primary paths under `apps/mobile/`
- [X] T035 [US3] Customer-perspective pass for strip + Favorites labels (`.cursor/agents/customer-perspective.md`)

**Checkpoint**: Phone-style favorites check on date works

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: QA gates across stories

- [X] T036 Run domain Jest: `npm test --workspace=@frame-with-me/domain` (favorites + direct + interest)
- [X] T037 [P] Manual walkthrough of `specs/008-dual-path-hire-favorites/quickstart.md` scenarios A–D
- [X] T038 Complete `.specify/checklists/post-change-security-memory.md` (no phones on lists/strip; notify via ports)
- [X] T039 [P] Final customer-perspective sweep on direct check, interested pick, favorites strip
- [X] T040 Confirm `AGENTS.md` pointer remains `specs/008-dual-path-hire-favorites/`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Start immediately
- **Foundational (Phase 2)**: Depends on Setup seeds/keys — blocks US1–US3
- **US1 (Phase 3)**: Needs T007–T008, T012, T015
- **US2 (Phase 4)**: Needs T009–T010, T012, T015; can parallel US1 after foundational
- **US3 (Phase 5)**: Needs T005–T006, T011–T014; strip Send check benefits from US1
- **Polish (Phase 6)**: After desired stories

### User Story Dependencies

```text
Setup → Foundational
              ├─→ US1 (direct check) ──┐
              ├─→ US2 (interest pick) ─┼─→ Polish
              └─→ US3 (favorites strip)┘
                   (US3→US1 optional for strip Send check)
```

### Parallel Opportunities

- T002 ∥ T003 after T001  
- T006 ∥ T008 ∥ T010 after modules exist  
- T013 FavoritesStrip ∥ domain hire work  
- T029 ∥ T030; T031 ∥ T032  
- US1 ∥ US2 after foundational  

### Within Each Story

- Domain before screens  
- Notify via ports only  
- Customer gate before marking story done  

---

## Parallel Example: Foundational

```text
T005 favoriteLinks.ts
T007 directCheck.ts
T009 interestRound.ts
# then tests:
T006 / T008 / T010
T013 FavoritesStrip.tsx
```

## Parallel Example: US3

```text
T029 studio favorite on talent-public
T030 talent favorite studio
T031 FavoritesStrip on studio.tsx
T032 FavoritesStrip on talent.tsx
```

---

## Implementation Strategy

### MVP First

1. Phase 1–2 Setup + Foundational  
2. **US1 Direct check**  
3. **STOP** — validate quickstart A  

### Incremental Delivery

1. US2 interest pick + round 2  
2. US3 favorites + strip  
3. Polish + gates  

### Suggested MVP scope

**US1** (direct check → talk → deposit). Then US2 for careful multi-person fill; US3 for speed via Favorites strip.

---

## Notes

- Interest ≠ hire; Accept direct ≠ Confirmed without deposit  
- No Instant first-accept-wins on interest path  
- No peer phones on Find crew / Interested / strip  
- Lists paginated  
- After code: security-memory PASS/FAIL in reply  
- Commit only when user asks  
