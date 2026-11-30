# Tasks: Portfolio Profiles (Studio & Freelancer)

**Input**: Design documents from `/specs/005-portfolio-profiles/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`  
**Tests**: Domain unit tests for `GearInventory` + `SocialLinks` (plan / constitution §VII)  
**Organization**: US1 dummy portfolios · US2 gear · US3 social handoff · US4 media boundary

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no incomplete dependencies)
- **[Story]**: [US1]–[US4] on user-story phases only
- Paths under `apps/mobile/`, `packages/ui/`, `packages/domain/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: i18n keys and portfolio module scaffolding

- [X] T001 Add portfolio / gear / social / coming-soon i18n keys to `apps/mobile/src/i18n/locales/en.json`
- [X] T002 [P] Add matching keys to `apps/mobile/src/i18n/locales/te.json`
- [X] T003 [P] Add matching keys to `apps/mobile/src/i18n/locales/hi.json`
- [X] T004 Ensure `@react-native-async-storage/async-storage` is available to `apps/mobile` (add dependency in `apps/mobile/package.json` if missing; install from repo root)
- [X] T005 Create portfolio seed stub exporting empty helpers in `apps/mobile/src/data/portfolioSeed.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Domain paging + gear/social validation, UI chips/row shells, PortfolioStore — MUST complete before story screens polish

**⚠️ CRITICAL**: No US1–US4 screen completion until `pageWorkItems`, seed shape, and exports exist; gear/social domain can finish early for US2/US3

- [X] T006 Implement `pageWorkItems(all, page, pageSize)` in `packages/domain/src/portfolio/PortfolioQuery.ts` (default pageSize 12, max 20, return `{ items, page, pageSize, hasMore }`)
- [X] T007 [P] Add Jest tests for paging edges in `packages/domain/src/portfolio/__tests__/PortfolioQuery.test.ts`
- [X] T008 Implement `GearInventory` type + `validateGearInventory` / normalize in `packages/domain/src/profiles/GearInventory.ts` (caps per [data-model.md](./data-model.md))
- [X] T009 [P] Add Jest tests for gear validation in `packages/domain/src/profiles/__tests__/GearInventory.test.ts`
- [X] T010 Implement `normalizeSocialLink` allowlist for Instagram/YouTube in `packages/domain/src/profiles/SocialLinks.ts`
- [X] T011 [P] Add Jest tests for social normalize/reject in `packages/domain/src/profiles/__tests__/SocialLinks.test.ts`
- [X] T012 Export portfolio + gear + social helpers from `packages/domain/src/index.ts`
- [X] T013 Implement `GearChips` read-only component in `packages/ui/src/components/GearChips.tsx` (labels via props)
- [X] T014 [P] Implement `SocialLinkRow` in `packages/ui/src/components/SocialLinkRow.tsx` (optional IG/YT actions via props; no hardcoded English)
- [X] T015 Export `GearChips` and `SocialLinkRow` from `packages/ui/src/index.ts`
- [X] T016 Implement AsyncStorage `PortfolioStore` (get/save gear + social by userId) in `apps/mobile/src/portfolio/PortfolioStore.ts`
- [X] T017 Implement `openSocial(kind, httpsUrl)` Linking helper (app URI then https fallback) in `apps/mobile/src/portfolio/openSocial.ts`

**Checkpoint**: Domain + store + UI primitives ready — story screens can begin

---

## Phase 3: User Story 1 — Dummy studio & freelancer portfolios (Priority: P1) 🎯 MVP

**Goal**: Non-empty studio and talent portfolio work grids with paged placeholder thumbs; public talent view from lookbook without peer phone

**Independent Test**: Studio showcase + talent portfolio show identity + thumbs in ≤ 30s; lookbook → public portfolio; quickstart A/B/E

### Implementation for User Story 1

- [X] T018 [US1] Fill seeded studio + talent portfolio identities and placeholder work items in `apps/mobile/src/data/portfolioSeed.ts`
- [X] T019 [US1] Create studio portfolio screen with paged FlashList thumbs in `apps/mobile/app/studio-portfolio.tsx`
- [X] T020 [US1] Wire studio profile entry to studio portfolio in `apps/mobile/app/studio-profile.tsx`
- [X] T021 [US1] Rebuild talent own portfolio grid with `pageWorkItems` + FlashList load-more in `apps/mobile/app/portfolio.tsx`
- [X] T022 [US1] Create public talent portfolio route (identity + work grid; no edit; no phone) in `apps/mobile/app/talent-public.tsx`
- [X] T023 [US1] Navigate Lookbook cards to `/talent-public` with `userId` in `apps/mobile/app/lookbook.tsx`
- [X] T024 [US1] Navigate Roster (if present) to public talent portfolio in `apps/mobile/app/roster.tsx`
- [X] T025 [US1] Customer-perspective pass for studio + talent portfolio grids (`.cursor/agents/customer-perspective.md`); fix clarity issues

**Checkpoint**: US1 independently demoable vs quickstart Scenarios A, B, E (sans gear/social)

---

## Phase 4: User Story 2 — Freelancer updates gear (Priority: P1)

**Goal**: Talent edits gear categories and saves; public view shows read-only chips; empty gear safe

**Independent Test**: Add ≥3 gear items, save, reopen; studio sees read-only; quickstart C

### Implementation for User Story 2

- [X] T026 [US2] Add gear editor fields (bodies/lenses/lights/drone/other) + save via PortfolioStore on `apps/mobile/app/talent-profile.tsx`
- [X] T027 [US2] Load persisted gear on mount in `apps/mobile/app/talent-profile.tsx` (seed defaults if empty)
- [X] T028 [US2] Show `GearChips` read-only on public talent portfolio in `apps/mobile/app/talent-public.tsx`
- [X] T029 [US2] Show gear summary (optional chips) on owner portfolio or profile path in `apps/mobile/app/portfolio.tsx` and/or `talent-profile.tsx`
- [X] T030 [US2] Empty-gear localized state (`gear.empty`) without layout break on `apps/mobile/app/talent-public.tsx`
- [X] T031 [US2] Customer-perspective pass for gear edit + public chips

**Checkpoint**: US2 independently demoable vs quickstart Scenario C

---

## Phase 5: User Story 3 — Instagram / YouTube handoff (Priority: P1)

**Goal**: Talent saves allowlisted IG/YT links; viewers open native apps or browser; invalid URLs rejected; missing links hide actions

**Independent Test**: Save both links → tap opens app or browser; evil URL rejected; clear hides button; quickstart D

### Implementation for User Story 3

- [X] T032 [US3] Add Instagram + YouTube input fields with `normalizeSocialLink` + ErrorBanner on save in `apps/mobile/app/talent-profile.tsx`
- [X] T033 [US3] Persist social URLs via PortfolioStore in `apps/mobile/app/talent-profile.tsx`
- [X] T034 [US3] Render `SocialLinkRow` on public portfolio and wire `openSocial` in `apps/mobile/app/talent-public.tsx`
- [X] T035 [US3] Hide IG/YT actions when URL absent; show `portfolio.socialOpenFailed` on failure in `apps/mobile/app/talent-public.tsx`
- [X] T036 [US3] Re-validate allowlist inside `openSocial` / call site so arbitrary URLs cannot launch (`apps/mobile/src/portfolio/openSocial.ts`)
- [X] T037 [US3] Declare Android package queries / Expo linking config if needed for `canOpenURL` (e.g. `apps/mobile/app.json`)
- [X] T038 [US3] Customer-perspective pass for social fields + handoff clarity

**Checkpoint**: US3 independently demoable vs quickstart Scenario D

---

## Phase 6: User Story 4 — Minimal now; native media later (Priority: P2)

**Goal**: No working in-app upload of edits/videos/shorts; optional coming-soon copy; scope documented

**Independent Test**: No media picker on portfolio screens; quickstart F

### Implementation for User Story 4

- [X] T039 [US4] Ensure portfolio screens have no image/video picker or Storage upload path in `apps/mobile/app/portfolio.tsx`, `studio-portfolio.tsx`, `talent-public.tsx`
- [X] T040 [P] [US4] Add optional localized “coming soon” line for native media using `portfolio.nativeMediaSoon` on `apps/mobile/app/portfolio.tsx` and/or `talent-profile.tsx`
- [X] T041 [US4] Confirm follow-on native media library remains listed in `specs/005-portfolio-profiles/spec.md` Out of Scope / Assumptions (no scope creep into tasks)

**Checkpoint**: US4 boundary clear vs quickstart Scenario F

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: QA gates across stories

- [X] T042 Run domain Jest suites for portfolio/gear/social: `npm test --workspace=@frame-with-me/domain`
- [X] T043 [P] Manual walkthrough of `specs/005-portfolio-profiles/quickstart.md` scenarios A–F on emulator/device
- [X] T044 Complete `.specify/checklists/post-change-security-memory.md` after code changes (PII, no phone on public portfolio, allowlisted opens)
- [X] T045 [P] Final customer-perspective sweep on studio showcase, talent public, gear + social
- [X] T046 Update `AGENTS.md` active-feature notes if task status / follow-on needs a one-line pointer (optional)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Start immediately
- **Foundational (Phase 2)**: Depends on Setup — blocks polished story delivery
- **US1 (Phase 3)**: After T006/T012/T018 seed path ready (can start screens once seed + paging exist)
- **US2 (Phase 4)**: Needs T008–T009, T013, T016; integrates with US1 public route
- **US3 (Phase 5)**: Needs T010–T011, T014, T017; integrates with talent-profile + talent-public
- **US4 (Phase 6)**: Can run after US1 screens exist; verify no upload
- **Polish (Phase 7)**: After desired stories complete

### User Story Dependencies

```text
Setup → Foundational
              ├─→ US1 (MVP portfolios) ──┬─→ US2 (gear on public)
              │                          └─→ US3 (social on public)
              └─→ US4 (boundary) after US1 screens exist
Polish after US1–US4
```

- **US1**: No dependency on US2/US3  
- **US2 / US3**: Independently testable; share `talent-profile` / `talent-public` files — serialize edits on those files  
- **US4**: Boundary check on US1 surfaces  

### Parallel Opportunities

- T002/T003 with T001 after keys drafted  
- T007 ∥ T009 ∥ T011 after respective modules exist  
- T013 ∥ T014  
- T019 studio portfolio ∥ T021 talent portfolio (different files) after seed  
- T040 ∥ other polish once copy keys exist  

### Within Each Story

- Domain/tests before wiring save/open  
- Owner edit before public display of same fields  
- Customer-perspective before marking story done  

---

## Parallel Example: Foundational

```text
T008 GearInventory.ts
T010 SocialLinks.ts
T006 PortfolioQuery.ts
# then parallel tests:
T007 PortfolioQuery.test.ts
T009 GearInventory.test.ts
T011 SocialLinks.test.ts
# UI shells parallel:
T013 GearChips.tsx
T014 SocialLinkRow.tsx
```

## Parallel Example: User Story 1

```text
T019 studio-portfolio.tsx
T021 portfolio.tsx  (after T018 seed)
# then:
T022 talent-public.tsx → T023 lookbook.tsx
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1 Setup  
2. Phase 2 Foundational (at least paging + seed + exports)  
3. Phase 3 US1 dummy portfolios  
4. **STOP** — validate quickstart A/B/E  

### Incremental Delivery

1. US1 → demoable portfolios  
2. US2 → gear credibility for hire review  
3. US3 → social handoff (primary real-work path until native media)  
4. US4 → lock no-upload boundary  
5. Polish + security/customer gates  

### Suggested MVP scope

**US1 only** (dummy studio + talent grids + public lookbook path). Gear + social are still P1 for product completeness — ship US2+US3 in the same release train when possible.

---

## Notes

- Do **not** implement Supabase Storage upload or media picker in this feature  
- Public portfolio MUST NOT show peer phone (FR-013)  
- All user-facing strings via `t()` en/te/hi  
- After code: post-change security-memory checklist PASS/FAIL in reply  
- Commit only when user asks  
