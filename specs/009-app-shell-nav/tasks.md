# Tasks: App Shell Navigation

**Input**: Design documents from `/specs/009-app-shell-nav/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`  
**Tests**: Manual quickstart (plan); optional badge clamp unit test only if helper extracted  
**Organization**: US1 fixed icon tabs · US2 avatar profile+logout · US3 messages+notifications

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no incomplete dependencies)
- **[Story]**: [US1]–[US3] on user-story phases only
- Paths under `apps/mobile/`, `packages/ui/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Shell i18n + tab config stubs

- [X] T001 Add shell chrome keys (`shell.more`, `shell.messages`, `shell.notifications`, empty-state copy) to `apps/mobile/src/i18n/locales/en.json` (keep Find crew / Favorites — no LinkedIn Job/Network)
- [X] T002 [P] Add matching keys to `apps/mobile/src/i18n/locales/te.json`
- [X] T003 [P] Add matching keys to `apps/mobile/src/i18n/locales/hi.json`
- [X] T004 Create `apps/mobile/src/shell/tabConfig.ts` with studio/talent `PrimaryTab` + `MoreAction` lists (keys, labelKeys, routes, icon ids)
- [X] T005 [P] Create optional seed stub `apps/mobile/src/data/notificationsSeed.ts` (no peer phones)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared UI shell components before wiring homes

**⚠️ CRITICAL**: No home rewiring until this phase completes

- [X] T006 Implement `IconTabBar` in `packages/ui/src/components/IconTabBar.tsx` (icon+label, active state, ≥44 targets, bottom safe-area padding props)
- [X] T007 [P] Implement `MoreSheet` in `packages/ui/src/components/MoreSheet.tsx` (action list; dismiss)
- [X] T008 [P] Implement `ShellHeader` in `packages/ui/src/components/ShellHeader.tsx` (avatar left; messages + notifications right; optional badge text)
- [X] T009 Export `IconTabBar`, `MoreSheet`, `ShellHeader` (and types) from `packages/ui/src/index.ts`
- [X] T010 Optional: `clampBadgeCount` helper in `packages/ui/src/utils/clampBadgeCount.ts` (or domain) for `9+` display

**Checkpoint**: Shell components ready for US1–US3

---

## Phase 3: User Story 1 — Fixed bottom tabs with icons (Priority: P1) 🎯 MVP

**Goal**: Studio and talent homes use a fixed IconTabBar with product destinations + More overflow; content scrolls underneath

**Independent Test**: Scroll home calendar — bar stays; tabs navigate; More opens secondary actions (quickstart A)

### Implementation for User Story 1

- [X] T011 [US1] Refactor `apps/mobile/app/studio.tsx` layout to column: scrollable body `flex:1` + fixed `IconTabBar` outside scroll (replace text-only `TabBar`)
- [X] T012 [US1] Wire studio primary tabs from `apps/mobile/src/shell/tabConfig.ts` (Home, Jobs/hire entry, Find crew, Favorites) with icons + `t()` labels
- [X] T013 [US1] Wire studio **More** → `MoreSheet` actions (Language, Portfolio, etc.) in `apps/mobile/app/studio.tsx`
- [X] T014 [P] [US1] Refactor `apps/mobile/app/talent.tsx` same fixed `IconTabBar` pattern (Home, Calendar, Offers + More)
- [X] T015 [US1] Wire talent More sheet secondary actions in `apps/mobile/app/talent.tsx`
- [X] T016 [US1] Customer-perspective pass for fixed icon tabs (`.cursor/agents/customer-perspective.md`)

**Checkpoint**: US1 demoable on both roles

---

## Phase 4: User Story 2 — Avatar → profile + logout (Priority: P1)

**Goal**: Top-left avatar opens editable profile; Log out confirm → OTP entry (007 behavior)

**Independent Test**: Tap avatar → edit profile → Log out → login entry (quickstart B)

### Implementation for User Story 2

- [X] T017 [US2] Mount `ShellHeader` on `apps/mobile/app/studio.tsx` with avatar/placeholder; tap → `/studio-profile`
- [X] T018 [P] [US2] Mount `ShellHeader` on `apps/mobile/app/talent.tsx`; tap → `/talent-profile`
- [X] T019 [US2] Ensure `apps/mobile/app/studio-profile.tsx` supports edit + visible **Log out** (reuse AuthPort.signOut + stack reset pattern from `settings-lang.tsx`)
- [X] T020 [P] [US2] Ensure `apps/mobile/app/talent-profile.tsx` supports edit + visible **Log out** same pattern
- [X] T021 [US2] Extract shared `performLogout` helper under `apps/mobile/src/auth/performLogout.ts` (or equivalent) to avoid duplicating reset logic
- [X] T022 [US2] Customer-perspective pass for avatar → profile → logout (`.cursor/agents/customer-perspective.md`)

**Checkpoint**: Logout findable from header path on both roles

---

## Phase 5: User Story 3 — Messages + Notifications (Priority: P1)

**Goal**: Top-right Messages and Notifications; chat entry + notifications list/empty; no peer phones

**Independent Test**: Header icons open chat and notifications empty/list (quickstart C)

### Implementation for User Story 3

- [X] T023 [US3] Wire ShellHeader Messages on studio/talent homes to `/chat` (or messages entry) in `apps/mobile/app/studio.tsx` and `talent.tsx`
- [X] T024 [US3] Create `apps/mobile/app/notifications.tsx` with FlashList/page-bound seed or EmptyState (`t('shell.notifications*')`); no peer phones
- [X] T025 [US3] Wire ShellHeader Notifications → `/notifications` from studio/talent homes
- [X] T026 [US3] Optional badges via `clampBadgeCount` + seed unread counts on ShellHeader
- [X] T027 [US3] Customer-perspective pass for messages + notifications (`.cursor/agents/customer-perspective.md`)

**Checkpoint**: Full LinkedIn-like chrome on both homes

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: QA gates across stories

- [X] T028 Grep `apps/mobile` for user-visible LinkedIn Job/Network / Lookbook/Roster primary chrome regressions; fix labels
- [X] T029 [P] Manual walkthrough of `specs/009-app-shell-nav/quickstart.md` scenarios A–D
- [X] T030 Complete `.specify/checklists/post-change-security-memory.md` (logout via port; no phones on notifications)
- [X] T031 [P] Final customer-perspective sweep on studio + talent shell
- [X] T032 Confirm `AGENTS.md` pointer remains `specs/009-app-shell-nav/`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Start immediately
- **Foundational (Phase 2)**: Blocks all user stories
- **US1 (Phase 3)**: Needs IconTabBar + MoreSheet + tabConfig
- **US2 (Phase 4)**: Needs ShellHeader; benefits from US1 layout already in place
- **US3 (Phase 5)**: Needs ShellHeader right actions; after or with US2 header mount
- **Polish (Phase 6)**: After US1–US3

### User Story Dependencies

```text
Setup → Foundational
              ├─→ US1 (fixed IconTabBar + More)
              ├─→ US2 (avatar + logout)   [after ShellHeader; prefer after US1 layout]
              └─→ US3 (messages + notifications)
Polish last
```

### Parallel Opportunities

- T002 ∥ T003 after T001  
- T006 ∥ T007 ∥ T008  
- T011–T013 studio vs T014–T015 talent after components  
- T017 ∥ T018; T019 ∥ T020  
- T029 ∥ T031  

### Within Each Story

- Components before home wiring  
- Customer gate before marking story done  

---

## Parallel Example: Foundational

```text
T006 IconTabBar.tsx
T007 MoreSheet.tsx
T008 ShellHeader.tsx
```

## Parallel Example: Homes

```text
T011–T013 studio.tsx shell
T014–T015 talent.tsx shell
```

---

## Implementation Strategy

### MVP First

1. Phase 1–2 Setup + shell components  
2. **US1** fixed icon tabs on studio + talent  
3. **STOP** — validate quickstart A  

### Incremental Delivery

1. US2 avatar + logout  
2. US3 messages + notifications  
3. Polish + gates  

### Suggested MVP scope

**US1** (fixed icon bottom bar + More). Then US2 + US3 for full LinkedIn-like header.

---

## Notes

- Product labels only (Find crew / Favorites)  
- Bar outside ScrollView  
- Logout via AuthPort + stack reset  
- No peer phones on notifications  
- After code: security-memory PASS/FAIL in reply  
- Commit only when user asks  
