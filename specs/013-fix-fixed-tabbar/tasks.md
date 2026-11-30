# Tasks: Fix Fixed Bottom Tab Bar

**Input**: `specs/013-fix-fixed-tabbar/`  
**Prerequisites**: `plan.md`, `spec.md`  
**Organization**: US1 pin bar · US2 shell destinations · US3 content inset · Polish

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

- [X] T001 Export `ICON_TAB_BAR_CONTENT_HEIGHT` from `packages/ui/src/components/IconTabBar.tsx` and `packages/ui/src/index.ts`

---

## Phase 2: Foundational

- [X] T002 Keep `IconTabBar` as **flex sibling** (`flexShrink: 0`, not absolute) in `packages/ui/src/components/IconTabBar.tsx` so it stays on-screen when Stack fills height
- [X] T003 Create `apps/mobile/src/shell/useShellTabs.tsx` (fixed bar + More sheet + `contentPadBottom`)
- [X] T004 Set primary tabs Home · Calendar · Offers · More in `apps/mobile/src/shell/tabConfig.ts` (Hire/Find crew under More)
- [X] T015 Create `apps/mobile/src/shell/ShellScreen.tsx` (shared flex:1 shell + tab bar for Calendar/Offers)
- [X] T016 Set Stack `contentStyle: { flex: 1 }` in `apps/mobile/app/_layout.tsx` (FR-003a)

---

## Phase 3: User Story 1 — Bar stays pinned while scrolling (P1)

**Independent Test**: Scroll home top↔bottom; bar stays at bottom edge

- [X] T005 [US1] Wire `useShellTabs` + scroll padding on `apps/mobile/app/home.tsx`
- [X] T006 [US1] Confirm ScrollView is flex sibling above tab bar (bar does not scroll away)

---

## Phase 4: User Story 2 — Bar on Calendar + Offers (P1)

**Independent Test**: Switch Home → Calendar → Offers; fixed bar remains on every screen

- [X] T007 [US2] `ShellScreen` + fixed bar on `apps/mobile/app/calendar.tsx`
- [X] T008 [US2] `ShellScreen` + fixed bar on `apps/mobile/app/offers.tsx`
- [X] T009 [US2] Primary tab navigation uses `router.replace` in `useShellTabs` to avoid stacking
- [X] T017 [US2] Home Find-work / Offers CTAs use `router.replace` so shell bar path stays consistent

---

## Phase 5: User Story 3 — Content not hidden (P2)

- [X] T010 [US3] Apply scroll `contentPadBottom` on Home / Calendar / Offers

---

## Phase 6: Polish

- [X] T011 Manual check: scroll + tab switch on Android/Expo
- [X] T012 Complete `.specify/checklists/post-change-security-memory.md` (no new timers/leaks; i18n unchanged)
- [X] T013 Customer-perspective: bar feels stuck like WhatsApp on Home **and** Calendar/Offers
- [X] T014 Update `AGENTS.md` / `.specify/feature.json` for 013

---

## Dependencies

Setup → Foundational → US1 → US2/US3 → Polish  

## MVP

T001–T006 + T015–T016 (pinned bar on full-height shell)
