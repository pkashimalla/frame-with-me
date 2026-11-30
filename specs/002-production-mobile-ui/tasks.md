# Tasks: Production-Grade Mobile UI

**Input**: Design documents from `/specs/002-production-mobile-ui/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`  
**Tests**: Optional smoke only (plan); no full TDD suite required by spec  
**Organization**: US1 studio hire · US2 freelancer · US3 chrome · US4 reachability

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no incomplete dependencies)
- **[Story]**: [US1]–[US4] on user-story phases only
- Paths under `apps/mobile/` and `packages/ui/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Dependencies and i18n keys for UI chrome

- [X] T001 Add FlashList dependency to `apps/mobile/package.json` (align with Expo SDK 52 via `npx expo install @shopify/flash-list`)
- [X] T002 [P] Add navigation/chrome i18n keys to `apps/mobile/src/i18n/locales/en.json`
- [X] T003 [P] Add matching keys to `apps/mobile/src/i18n/locales/te.json`
- [X] T004 [P] Add matching keys to `apps/mobile/src/i18n/locales/hi.json`
- [X] T005 Verify `compatibilityJSON: 'v3'` remains in `apps/mobile/src/i18n/index.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Design-system shell — MUST complete before story screen polish

**⚠️ CRITICAL**: No US1–US4 screen restyles until AppHeader/Empty/Error/LookCard exist

- [X] T006 Implement `AppHeader` (title + Back hit target ≥ 44) in `packages/ui/src/components/AppHeader.tsx`
- [X] T007 [P] Implement `EmptyState` in `packages/ui/src/components/EmptyState.tsx`
- [X] T008 [P] Implement `ErrorBanner` in `packages/ui/src/components/ErrorBanner.tsx`
- [X] T009 [P] Implement portfolio-first `LookCard` in `packages/ui/src/components/LookCard.tsx` (thumb only; no phone prop)
- [X] T010 Export new components from `packages/ui/src/index.ts`
- [X] T011 Extend `Screen` to accept optional header/back props in `packages/ui/src/components/Screen.tsx` (or compose AppHeader inside)
- [X] T012 Add `useAppBack` helper using Expo Router in `apps/mobile/src/navigation/useAppBack.ts` (back or role home fallback)
- [X] T013 Audit tokens vs wireframe; fill gaps in `packages/ui/src/tokens.ts`

**Checkpoint**: Shared chrome ready — story UI work can begin

---

## Phase 3: User Story 1 — Studio hire path feels finished (Priority: P1) 🎯 MVP

**Goal**: Wireframe-parity studio home → call sheet (multi-date) → lookbook cards → queue → offer type → deposit with amount + Back everywhere

**Independent Test**: Cold studio login; ≤ 5 min to deposit amount visible; Back on every nested screen; te/hi chrome OK

### Implementation for User Story 1

- [X] T014 [US1] Restyle studio home with gel primary “New call sheet” + status snippets in `apps/mobile/app/studio.tsx`
- [X] T015 [US1] Wire TabBar (jobs/search/roster/profile or wireframe tabs) on studio home in `apps/mobile/app/studio.tsx`
- [X] T016 [US1] Call sheet UI with multi-function dates + AppHeader Back in `apps/mobile/app/hire.tsx`
- [X] T017 [US1] Rebuild lookbook with FlashList + `LookCard` + skeletons/empty/error in `apps/mobile/app/lookbook.tsx`
- [X] T018 [P] [US1] Add roster/favorites screen `apps/mobile/app/roster.tsx` with AppHeader Back
- [X] T019 [US1] Add job queue reorder screen `apps/mobile/app/queue.tsx` with clear priority + Back
- [X] T020 [US1] Add offer-type screen (Ranked vs Instant plain language) `apps/mobile/app/offer-type.tsx`
- [X] T021 [US1] Add offer-status screen `apps/mobile/app/offer-status.tsx`
- [X] T022 [US1] Restyle deposit: amount before pay + AppHeader Back in `apps/mobile/app/deposit.tsx`
- [X] T023 [US1] Link studio stack routes (hire → lookbook → roster/queue → offer-type → deposit) with consistent Back
- [X] T024 [US1] Customer-perspective pass for studio home/lookbook/deposit (`.cursor/agents/customer-perspective.md`); fix CTA/copy issues

**Checkpoint**: US1 independently demoable vs wireframes

---

## Phase 4: User Story 2 — Freelancer calendar & offers (Priority: P1)

**Goal**: Calendar Open/Busy color+label; offer inbox countdown + large Accept/Pass; booking deposit status; Back on nested screens

**Independent Test**: Talent role; toggle calendar; Accept/Pass obvious; Back works; te/hi OK

### Implementation for User Story 2

- [X] T025 [US2] Restyle talent home + TabBar entry to calendar/offers in `apps/mobile/app/talent.tsx`
- [X] T026 [US2] Calendar Open/Busy with color **and** localized labels + AppHeader in `apps/mobile/app/calendar.tsx`
- [X] T027 [US2] Offer inbox: countdown, large Accept/Pass, EmptyState, FlashList in `apps/mobile/app/offers.tsx`
- [X] T028 [US2] Booking detail with plain-language deposit status `apps/mobile/app/booking.tsx`
- [X] T029 [US2] Customer-perspective pass for calendar + offers; fix clarity issues

**Checkpoint**: US2 independently demoable

---

## Phase 5: User Story 3 — App chrome & navigation production-grade (Priority: P2)

**Goal**: 100% non-root Back; consistent tokens; localized empty/loading/error; no debug feel on onboarding

**Independent Test**: Walk both trees; every nested screen has Back; skeletons on lists; errors localized

### Implementation for User Story 3

- [X] T030 [US3] Add AppHeader Back to onboarding non-roots where applicable in `apps/mobile/src/screens/AuthOtpScreen.tsx` and `RoleSelectScreen.tsx` (language remains forward-only root)
- [X] T031 [P] [US3] Restyle language picker toward wireframe in `apps/mobile/src/screens/LanguagePickerScreen.tsx`
- [X] T032 [US3] Apply EmptyState/ErrorBanner/Skeleton consistently on jobs/lookbook/offers lists
- [X] T033 [US3] Manual Back audit checklist against `contracts/navigation.md`; fix any missing headers
- [X] T034 [US3] Ensure language switch (settings) does not wipe stack unexpectedly — `apps/mobile/app/settings-lang.tsx` (create if missing)

**Checkpoint**: Chrome contract satisfied

---

## Phase 6: User Story 4 — Required MVP functionality reachable (Priority: P2)

**Goal**: All mobile MVP entry points exist and are linked; no admin ban/refund in Android

**Independent Test**: Reachability checklist from `quickstart.md` Scenario D passes

### Implementation for User Story 4

- [X] T035 [P] [US4] Studio profile screen `apps/mobile/app/studio-profile.tsx` with Back
- [X] T036 [P] [US4] Talent profile screen `apps/mobile/app/talent-profile.tsx` with Back
- [X] T037 [P] [US4] Portfolio paged thumbs screen `apps/mobile/app/portfolio.tsx` (FlashList)
- [X] T038 [US4] Polish chat screen header/Back + empty state in `apps/mobile/app/chat.tsx`
- [X] T039 [US4] Review screen after complete `apps/mobile/app/review.tsx` using domain `ReviewService` validation
- [X] T040 [US4] Wire entry points from studio/talent homes and job/booking details to chat/review/profile/portfolio/roster
- [X] T041 [US4] Grep/guard: confirm no ban/refund admin UI under `apps/mobile/`; document in README if needed

**Checkpoint**: SC-004 reachability + SC-005 no admin tools

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final QA vs wireframes and constitution gates

- [X] T042 Side-by-side visual pass vs `wireframes/index.html` for studio-home, lookbook, deposit, calendar, offers; fix token/spacing gaps
- [X] T043 [P] Pixel/emulator QA en/te/hi font overflow on primary CTAs
- [X] T044 Final customer-perspective gate (studio + freelancer) — must PASS scorecard
- [X] T045 Run `.specify/checklists/post-change-security-memory.md` on UI changes (lookbook PII, list recycling)
- [X] T046 Execute `specs/002-production-mobile-ui/quickstart.md` scenarios A–E and record gaps

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (1)** → **Foundational (2)** → blocks all stories  
- **US1 (3)** and **US2 (4)** after foundational; can parallel if staffed  
- **US3 (5)** after US1/US2 screens exist (Back audit)  
- **US4 (6)** can start in parallel with US3 for new routes; link after homes exist  
- **Polish (7)** after desired stories complete  

### User Story Dependencies

- **US1**: No dependency on US2  
- **US2**: No dependency on US1  
- **US3**: Needs nested screens from US1/US2 to audit  
- **US4**: Uses homes from US1/US2 for entry links  

### Parallel Opportunities

- T002–T004 i18n files  
- T007–T009 Empty/Error/LookCard  
- T018 roster while T017 lookbook (different files)  
- T035–T037 profile/portfolio screens  
- US1 + US2 by two developers after T013  

---

## Parallel Example: User Story 1

```bash
Task: "Rebuild lookbook FlashList + LookCard in apps/mobile/app/lookbook.tsx"
Task: "Add roster screen apps/mobile/app/roster.tsx"
Task: "Restyle deposit apps/mobile/app/deposit.tsx"
```

---

## Parallel Example: User Story 2

```bash
Task: "Calendar Open/Busy in apps/mobile/app/calendar.tsx"
Task: "Offer inbox Accept/Pass in apps/mobile/app/offers.tsx"
```

---

## Implementation Strategy

### MVP First (US1 only)

1. Phase 1–2 (chrome)  
2. Phase 3 US1 studio path  
3. **STOP** — validate Back + wireframe + ≤ 5 min hire  
4. Then US2 → US3 → US4 → polish  

### Incremental Delivery

1. Foundational chrome → demo Back on one stack  
2. US1 → studio demo  
3. US2 → talent demo  
4. US4 missing screens → full reachability  
5. US3/polish → customer-perspective PASS  

---

## Notes

- Prefer `@frame-with-me/ui` over one-off styles  
- Seeded data OK; never show “TODO” or raw errors  
- After each code change: post-change security-memory checklist  
- User-facing: customer-perspective agent  
