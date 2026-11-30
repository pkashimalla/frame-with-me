# Tasks: Izzat Status Share

**Input**: Design documents from `/specs/012-izzat-status-share/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`  
**Tests**: Domain unit tests for money-guard + caption builders (plan); manual quickstart Aâ€“F  
**Organization**: US1 cameraâ†’Status Â· US2 three moments Â· US3 gallery Â· US4 discoverability

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Parallelizable (different files, no incomplete dependencies)
- **[Story]**: [US1]â€“[US4] on user-story phases only
- Paths under `apps/mobile/`, `packages/domain/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Dependencies, permissions, i18n keys for share moments

- [X] T001 Add `expo-camera`, `expo-image-picker`, and `expo-sharing` to `apps/mobile/package.json` (install via `npx expo install` from repo root / mobile workspace)
- [X] T002 Configure camera + media-library permission plugins / Android permissions in `apps/mobile/app.json`
- [X] T003 Add izzat share i18n keys (`share.going`, `share.onSet`, `share.complete`, `share.clickShare`, `share.preview`, `share.retake`, `share.shareAction`, `share.cameraDenied`, `share.gallery`, `share.emptyDay`, `share.captionGoing`, `share.captionOnSet`, `share.captionComplete`, â€¦) to `apps/mobile/src/i18n/locales/en.json` â€” craft-plain; **no** money/deposit wording
- [X] T004 [P] Add matching keys to `apps/mobile/src/i18n/locales/te.json`
- [X] T005 [P] Add matching keys to `apps/mobile/src/i18n/locales/hi.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Domain money-safe helpers + seed + media adapter stubs before any share UI

**âš ï¸ CRITICAL**: No `/izzat-share` or home share CTAs until this phase completes

- [X] T006 Add optional `placeCity` on `StudioDayProgram` in `packages/domain/src/calendar/dayStatus.ts` (safe field only; do not add rate/deposit to share mapping)
- [X] T007 Implement `ProgramShareMoment`, `ProgramDayContext`, `toProgramDayContext`, `buildShareCaption`, `assertShareTextHasNoMoney`, `isShareableProgramDay` in `packages/domain/src/share/` (e.g. `programShare.ts`) per `data-model.md` and `contracts/money-off-status.md`
- [X] T008 Export share helpers/types from `packages/domain/src/index.ts`
- [X] T009 [P] Unit tests for money-guard + captions (pass Going/Chennai/On set/Complete; fail â‚¹/deposit/UPI/paid) in `packages/domain/src/share/__tests__/programShare.test.ts`
- [X] T010 Create demo seed with todayâ€™s/selected-day program + `placeCity` (no money in title) in `apps/mobile/src/data/izzatShareSeed.ts`; wire or merge into `apps/mobile/src/data/homeCalendarSeed.ts` so home has a shareable day
- [X] T011 Create media port types + stub adapters (`captureStill`, `pickStill`, `shareStill`) under `apps/mobile/src/media/` (e.g. `MediaPorts.ts`, `CameraCaptureAdapter.ts`, `GalleryPickAdapter.ts`, `OsShareAdapter.ts`) â€” no Expo imports in domain

**Checkpoint**: Domain + seed + adapter shapes ready â€” US1â€“US4 can proceed

---

## Phase 3: User Story 1 â€” Click photo in-app â†’ WhatsApp Status (Priority: P1) ðŸŽ¯ MVP

**Goal**: On set / Click & share opens in-app camera, preview with Share/Retake, OS share sheet; captions money-safe; permission deny recovers without crash

**Independent Test**: Quickstart A â€” seeded program day â†’ capture â†’ preview (no â‚¹) â†’ share sheet; cancel leaves booking OK

### Implementation for User Story 1

- [X] T012 [US1] Implement `CameraCaptureAdapter` with `expo-camera` viewfinder capture returning a local image URI in `apps/mobile/src/media/CameraCaptureAdapter.ts` (request permission on demand)
- [X] T013 [US1] Implement `OsShareAdapter.shareStill` using `expo-sharing` and/or RN `Share` in `apps/mobile/src/media/OsShareAdapter.ts`
- [X] T014 [US1] Create `apps/mobile/app/izzat-share.tsx` route: accept safe context params + `moment`; camera step â†’ preview (image + `buildShareCaption` via i18n) â†’ Share / Retake / back; call `assertShareTextHasNoMoney` before share
- [X] T015 [US1] Handle camera permission denied in `apps/mobile/app/izzat-share.tsx` with `t('share.cameraDenied')` and non-dead-end recovery (cancel/back; gallery hook can land in US3)
- [X] T016 [US1] Unmount camera and clear preview URI on leave in `apps/mobile/app/izzat-share.tsx` (memory discipline)
- [X] T017 [US1] Customer-perspective pass for camera â†’ preview â†’ share (`.cursor/agents/customer-perspective.md`)

**Checkpoint**: US1 demoable â€” photo path reaches share sheet without money leak

---

## Phase 4: User Story 2 â€” Going / On set / Program complete (Priority: P1)

**Goal**: Three program moments from home with money-safe captions; share optional; no Status CTA on deposit

**Independent Test**: Quickstart B + C + E â€” Going / Complete shareable; deposit has no money Status CTA

### Implementation for User Story 2

- [X] T018 [US2] Map `moment` query (`going` | `on_set` | `program_complete`) to caption keys and capture-first vs caption-first UX in `apps/mobile/app/izzat-share.tsx` per `contracts/share-moments.md`
- [X] T019 [US2] Add dominant Going / Click & share (On set) / Program complete CTAs on `apps/mobile/app/home.tsx` when `isShareableProgramDay` for selected day; navigate to `/izzat-share` with safe params only (no rate/deposit)
- [X] T020 [US2] Ensure Going can share with caption/card even if user skips a new photo (optional still) in `apps/mobile/app/izzat-share.tsx`
- [X] T021 [US2] Grep/guard: confirm `apps/mobile/app/deposit.tsx` has **no** izzat/Status share CTA implying money locked/received (`contracts/money-off-status.md`)
- [X] T022 [US2] Customer-perspective pass for three moments + skip-share recoverability

**Checkpoint**: US2 demoable â€” three moments; deposit clean

---

## Phase 5: User Story 3 â€” Gallery fallback (Priority: P2)

**Goal**: Pick gallery still into same preview/share path when camera denied or user prefers existing shot

**Independent Test**: Quickstart D â€” gallery â†’ preview â†’ share; money-clean

### Implementation for User Story 3

- [X] T023 [US3] Implement `GalleryPickAdapter.pickStill` with `expo-image-picker` in `apps/mobile/src/media/GalleryPickAdapter.ts`
- [X] T024 [US3] Add Gallery action on capture/permission UI in `apps/mobile/app/izzat-share.tsx` feeding the same preview â†’ share flow
- [X] T025 [US3] Customer-perspective pass for gallery recovery path

**Checkpoint**: US3 demoable â€” camera optional; gallery works

---

## Phase 6: User Story 4 â€” Find share in under 3 seconds (Priority: P2)

**Goal**: Program-day share CTAs visually dominant; te/hi labels; empty-day soft guidance

**Independent Test**: Quickstart A entry + F â€” find CTA &lt;3s; te/hi chrome OK

### Implementation for User Story 4

- [X] T026 [US4] Restyle home share moment actions for visual dominance (â‰¥44 hit targets, primary gel/bone hierarchy) in `apps/mobile/app/home.tsx` without burying under secondary chrome
- [X] T027 [US4] Empty / no-program day: soft `t('share.emptyDay')` guidance in `apps/mobile/app/home.tsx` (no fake money stories)
- [X] T028 [US4] Verify te/hi share labels on home + `izzat-share` (font wrap OK); fix keys if missing
- [X] T029 [US4] Customer-perspective pass: â€œknow next tap in 3sâ€ + would Status it (no money)

**Checkpoint**: Discoverability gate ready

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Quickstart, security/memory, docs pointer

- [X] T030 Run manual walkthrough of `specs/012-izzat-status-share/quickstart.md` scenarios Aâ€“F; fix gaps
- [X] T031 Complete `.specify/checklists/post-change-security-memory.md` (camera on-demand; no peer phones; no money on share; unmount camera; no new timers/leaks)
- [X] T032 [P] Final customer-perspective sweep on program-day share (Going / On set / Complete)
- [X] T033 Confirm `AGENTS.md` / `.specify/feature.json` point at `specs/012-izzat-status-share/` with tasks noted

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Start immediately
- **Foundational (Phase 2)**: After Setup â€” **BLOCKS** all user stories
- **US1 (Phase 3)**: After Foundational â€” **MVP**
- **US2 (Phase 4)**: After US1 route exists (reuses `/izzat-share`)
- **US3 (Phase 5)**: After US1 preview/share path exists
- **US4 (Phase 6)**: After US2 home CTAs exist (polish discoverability)
- **Polish (Phase 7)**: After desired stories complete

### User Story Dependencies

- **US1 (P1)**: No dependency on US2â€“US4 â€” cameraâ†’share alone is MVP
- **US2 (P1)**: Needs US1 `/izzat-share` shell; adds moments + home entry + deposit guard
- **US3 (P2)**: Needs US1 preview/share; adds gallery adapter
- **US4 (P2)**: Needs US2 home CTAs; visual/i18n polish

### Parallel Opportunities

- T004 / T005 after T003 keys exist
- T009 tests alongside T007/T008 once API stable
- T012 / T013 adapters in parallel before T014 wires them
- T021 deposit grep can run parallel to T019/T020

### Parallel Example: Foundational + US1 adapters

```text
Task: T009 unit tests in packages/domain/src/share/__tests__/programShare.test.ts
Task: T010 seed in apps/mobile/src/data/izzatShareSeed.ts
Task: T012 CameraCaptureAdapter
Task: T013 OsShareAdapter
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1 Setup  
2. Phase 2 Foundational  
3. Phase 3 US1 camera â†’ preview â†’ share sheet  
4. **STOP** â€” validate Quickstart A  

### Incremental Delivery

1. Setup + Foundational â†’ money-guard + seed  
2. US1 â†’ demo Click & share  
3. US2 â†’ three moments + home + deposit guard  
4. US3 â†’ gallery  
5. US4 â†’ discoverability  
6. Polish â†’ quickstart + security + customer  

### Suggested MVP scope

**T001â€“T017** (Setup + Foundational + US1) â€” enough to prove Status-ready photo share without money.

---

## Notes

- Do **not** implement video clips (FR-012), Bol ke bharo, or 011 language remember in these tasks  
- Share never mandatory for hire/deposit/calendar  
- All new UI strings via `t()` en/te/hi  
