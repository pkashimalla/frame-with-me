# Tasks: 001 MVP Android (+ Admin Web)

**Input**: Design documents from `/specs/001-mvp-android/`  
**Prerequisites**: `plan.md`, `spec.md`, `.specify/memory/constitution.md`  
**Tests**: Domain/unit tests included per constitution §VII and plan §7 (NFR-TEST-1)  
**Organization**: Tasks grouped by user journeys J1–J3 (US1–US3) for independent delivery

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: US1 = J1 studio hire · US2 = J2 freelancer calendar/offers · US3 = J3 admin trust
- Include exact file paths in descriptions

## Path Conventions

- Mobile: `apps/mobile/`
- Admin: `apps/admin/`
- Domain/ports: `packages/domain/`, `packages/notification/`, `packages/payments/`, `packages/ui/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Monorepo, tooling, and empty package shells per `plan.md`

- [x] T001 Create monorepo workspace layout `apps/mobile`, `apps/admin`, `packages/domain`, `packages/ui`, `packages/notification`, `packages/payments` with root `package.json` / `pnpm-workspace.yaml` (or npm workspaces)
- [x] T002 Initialize Expo TypeScript Android app in `apps/mobile/app.json` and `apps/mobile/package.json` (Expo Router or App entry)
- [x] T003 [P] Scaffold empty `apps/admin` Next.js (or Vite React) TypeScript app in `apps/admin/package.json`
- [x] T004 [P] Configure TypeScript project references and shared `tsconfig.base.json` at repo root
- [x] T005 [P] Add ESLint + Prettier configs in `.eslintrc.cjs` and `.prettierrc` for apps/packages
- [x] T006 [P] Add Jest workspace config for `packages/domain` in `packages/domain/jest.config.cjs` and root `package.json` script `test`
- [x] T007 Document laptop → emulator → Pixel → EAS flow in `README.md` (verify against plan §8)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Auth, i18n, design system, ports, Supabase — MUST complete before ANY user story

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T008 Create design tokens (void/ink/gel/bone) in `packages/ui/src/tokens.ts`
- [x] T009 [P] Implement base design-system components `Button`, `Field`, `Chip`, `Screen`, `Skeleton`, `TabBar` in `packages/ui/src/components/`
- [x] T010 [P] Add i18n skeleton: `apps/mobile/src/i18n/locales/{en,te,hi}.json`, i18next wiring in `apps/mobile/src/i18n/index.ts`, language picker screen in `apps/mobile/src/screens/LanguagePickerScreen.tsx`
- [x] T011 [P] Bundle Noto Sans Telugu / Devanagari + Latin display fonts under `apps/mobile/assets/fonts/` and load in `apps/mobile/app/_layout.tsx` (or root layout)
- [x] T012 Add env templates `apps/mobile/.env.example` and `apps/admin/.env.example` (no secrets); document keys in `README.md`
- [x] T013 Create Supabase migration stub folder `supabase/migrations/` and initial schema placeholder `supabase/migrations/00001_init.sql`
- [x] T014 [P] Define domain ports in `packages/domain/src/ports/AuthPort.ts`, `UserRepository.ts`, `JobRepository.ts`, `OfferRepository.ts`
- [x] T015 [P] Define `NotificationPort` in `packages/notification/src/NotificationPort.ts` and stub adapters `WaMeNotificationAdapter.ts`, `FcmPushAdapter.ts`
- [x] T016 [P] Define `PaymentPort` in `packages/payments/src/PaymentPort.ts` and stub `RazorpayPaymentAdapter.ts`
- [x] T017 Implement phone OTP auth flow via AuthPort + Supabase adapter in `packages/domain/src/auth/` and `apps/mobile/src/screens/AuthOtpScreen.tsx`
- [x] T018 Implement role selection Studio / Talent / Both in `apps/mobile/src/screens/RoleSelectScreen.tsx` with domain validation in `packages/domain/src/auth/RoleSelection.ts`
- [x] T019 Add composition root DI wiring (ports → adapters) in `apps/mobile/src/di/container.ts` (UI must not import Supabase client directly)
- [x] T020 Unit tests for auth/role validation in `packages/domain/src/auth/__tests__/RoleSelection.test.ts`
- [x] T021 Verify Cursor/agent gates: constitution rule + post-change checklist paths in `.cursor/rules/` and `.specify/checklists/post-change-security-memory.md`

**Checkpoint**: Foundation ready — user story implementation can begin

---

## Phase 3: User Story 1 — First-time studio hire (Priority: P1) 🎯 MVP

**Goal**: Hyd studio completes language → OTP → Studio → call sheet → lookbook → ranked/instant offer → UPI deposit → Confirmed (J1)

**Independent Test**: With seeded talent profiles + fake PaymentPort, studio completes happy path in ≤ 5 minutes without training (en/te/hi)

### Tests for User Story 1

> Write these FIRST; ensure they FAIL before implementation

- [x] T022 [P] [US1] Unit tests for ranked offer state machine in `packages/domain/src/offers/__tests__/RankedOfferMachine.test.ts`
- [x] T023 [P] [US1] Unit tests for instant offer state machine in `packages/domain/src/offers/__tests__/InstantOfferMachine.test.ts`
- [x] T024 [P] [US1] Unit tests for `BookingConfirmService` deposit → confirm in `packages/domain/src/bookings/__tests__/BookingConfirmService.test.ts`

### Implementation for User Story 1

- [x] T025 [P] [US1] Studio profile model + repository methods in `packages/domain/src/profiles/StudioProfile.ts` and Supabase adapter `apps/mobile/src/data/supabase/StudioProfileRepository.ts`
- [ ] T026 [P] [US1] Studio profile CRUD screens in `apps/mobile/src/screens/studio/StudioProfileScreen.tsx`
- [x] T027 [US1] Call sheet / job create (multi-function dates) domain + UI in `packages/domain/src/jobs/CallSheetService.ts` and `apps/mobile/src/screens/studio/CallSheetCreateScreen.tsx`
- [x] T028 [US1] Job list pagination (limit ≤ 20, cursor) in `apps/mobile/src/screens/studio/JobsListScreen.tsx` + `packages/domain/src/jobs/JobListQuery.ts`
- [x] T029 [US1] Lookbook search (metadata + thumbnail only, filters, FlashList) in `apps/mobile/src/screens/studio/LookbookScreen.tsx` and `packages/domain/src/talent/LookbookQuery.ts`
- [x] T030 [P] [US1] Favorites/roster repository + UI in `packages/domain/src/talent/RosterService.ts` and `apps/mobile/src/screens/studio/RosterScreen.tsx`
- [x] T031 [US1] Job queue reorder UI + persistence in `apps/mobile/src/screens/studio/JobQueueScreen.tsx` and `packages/domain/src/offers/OfferQueueService.ts`
- [x] T032 [US1] Ranked exclusive offer engine (QUEUED → OFFERED → …) in `packages/domain/src/offers/RankedOfferMachine.ts` + edge/timer worker stub `supabase/functions/offer-timer/index.ts`
- [x] T033 [US1] Instant offer engine (parallel OFFERED, first accept wins) in `packages/domain/src/offers/InstantOfferMachine.ts`
- [ ] T034 [US1] Studio offer status UI in `apps/mobile/src/screens/studio/OfferStatusScreen.tsx`
- [x] T035 [US1] Razorpay deposit (~25%) via PaymentPort in `packages/payments/src/RazorpayPaymentAdapter.ts` + `packages/domain/src/bookings/BookingConfirmService.ts`
- [x] T036 [US1] Deposit pay screen showing amount before charge in `apps/mobile/src/screens/studio/DepositPayScreen.tsx` (i18n keys only)
- [x] T037 [US1] Webhook signature verification handler in `supabase/functions/razorpay-webhook/index.ts`
- [x] T038 [US1] RLS policies for studio jobs/profiles in `supabase/migrations/00002_studio_rls.sql`
- [ ] T039 [US1] Customer-perspective pass for J1 onboarding/hire in te/hi (run `.cursor/agents/customer-perspective.md`); fix copy/CTA issues

**Checkpoint**: User Story 1 fully functional with seeded talent; independently demoable as MVP

---

## Phase 4: User Story 2 — Freelancer calendar & offers (Priority: P2)

**Goal**: Freelancer sets Open/Busy, receives offers, Accept/Pass within timer, calendar auto-Busy on confirm (J2)

**Independent Test**: Freelancer in chosen language marks calendar, receives seeded offer, Accept/Pass is obvious; confirmed booking locks day Busy

### Tests for User Story 2

- [x] T040 [P] [US2] Unit tests for availability conflicts + auto-busy in `packages/domain/src/availability/__tests__/AvailabilityService.test.ts`
- [x] T041 [P] [US2] Unit tests for offer accept/pass/expire transitions in `packages/domain/src/offers/__tests__/OfferResponseService.test.ts`

### Implementation for User Story 2

- [x] T042 [P] [US2] Talent profile model (rates INR/day, gear, radius) in `packages/domain/src/profiles/TalentProfile.ts` + `apps/mobile/src/screens/talent/TalentProfileScreen.tsx`
- [ ] T043 [US2] Portfolio upload + paged thumbnail list in `apps/mobile/src/screens/talent/PortfolioScreen.tsx` and storage adapter `apps/mobile/src/data/supabase/PortfolioRepository.ts`
- [x] T044 [US2] Availability calendar UI + `AvailabilityService` in `packages/domain/src/availability/AvailabilityService.ts` and `apps/mobile/src/screens/talent/CalendarScreen.tsx`
- [x] T045 [US2] Persist open/busy dates with indexed city+date+role query helper in `supabase/migrations/00003_availability.sql` and `packages/domain/src/availability/AvailabilityQuery.ts`
- [x] T046 [US2] Auto-busy on confirmed booking hook in `packages/domain/src/availability/AvailabilityService.ts` (called from `BookingConfirmService`)
- [x] T047 [US2] Freelancer offer inbox UI with timer in `apps/mobile/src/screens/talent/OfferInboxScreen.tsx`
- [x] T048 [US2] Offer Accept/Pass use-case in `packages/domain/src/offers/OfferResponseService.ts`
- [ ] T049 [US2] Booking summary screen after confirm in `apps/mobile/src/screens/talent/BookingDetailScreen.tsx`
- [x] T050 [US2] RLS for talent profiles/availability/offers in `supabase/migrations/00004_talent_rls.sql`
- [ ] T051 [US2] Customer-perspective pass: freelancer calendar + offer clarity in te/hi

**Checkpoint**: User Stories 1 AND 2 work together for a full hire; each still testable with seeds/mocks

---

## Phase 5: User Story 3 — Admin trust actions (Priority: P3)

**Goal**: Platform admin on **web only** finds user, suspends with reason, user blocked from login/search, open offers cancelled, audit logged (J3)

**Independent Test**: Admin web suspends a seeded user → mobile login fails, lookbook hides user, open offers cancelled, audit row present

### Tests for User Story 3

- [x] T052 [P] [US3] Unit tests for `ModerationService` suspend/cascade in `packages/domain/src/moderation/__tests__/ModerationService.test.ts`

### Implementation for User Story 3

- [x] T053 [P] [US3] Scaffold admin app routes/layout in `apps/admin/src/app/` (or `apps/admin/src/pages/`)
- [x] T054 [US3] Admin auth allowlist / `admin` role claim gate in `apps/admin/src/lib/adminAuth.ts`
- [x] T055 [US3] Implement `ModerationService` (suspend, force-cancel, verify badge, refund flag) in `packages/domain/src/moderation/ModerationService.ts`
- [x] T056 [US3] Paginated users list + search by phone/name in `apps/admin/src/screens/UsersListPage.tsx` (page size ≤ 20)
- [x] T057 [US3] Suspend/ban UI with required reason in `apps/admin/src/screens/UserDetailPage.tsx`
- [x] T058 [US3] Jobs force-cancel action in `apps/admin/src/screens/JobsPage.tsx`
- [x] T059 [P] [US3] Deposit refund ops flag action in `apps/admin/src/screens/RefundsPage.tsx`
- [x] T060 [P] [US3] Verification badge toggle in `apps/admin/src/screens/UserDetailPage.tsx`
- [x] T061 [US3] Audit log table + viewer in `supabase/migrations/00005_audit.sql` and `apps/admin/src/screens/AuditLogPage.tsx`
- [x] T062 [US3] Suspend cascade: block auth, hide from lookbook, cancel open offers in `packages/domain/src/moderation/ModerationService.ts`
- [x] T063 [US3] Ensure **no** ban/refund admin tools ship in `apps/mobile/` (grep/guard in CI or README checklist)
- [ ] T064 [US3] Customer/ops clarity pass on admin copy (reason required, irreversible warnings)

**Checkpoint**: J3 acceptance met; admin remains web-only

---

## Phase 6: Messaging, notifications & reviews (Cross-journey completion)

**Purpose**: Completes J1 “chat + later review” and notification ports after hire path works

- [x] T065 [P] Per-job chat domain + Realtime repository in `packages/domain/src/chat/ChatService.ts` and `apps/mobile/src/data/supabase/ChatRepository.ts`
- [x] T066 Job chat screen with unsubscribe/abort on unmount in `apps/mobile/src/screens/chat/JobChatScreen.tsx`
- [x] T067 [P] Wire `FcmPushAdapter` + Expo Notifications in `packages/notification/src/FcmPushAdapter.ts` and `apps/mobile/src/notifications/registerForPush.ts`
- [x] T068 [P] Wire `WaMeNotificationAdapter` deep links in `packages/notification/src/WaMeNotificationAdapter.ts`
- [x] T069 Notification templates as data (locale + event) in `packages/notification/src/templates/{en,te,hi}.ts` for offer/accept/deposit/message
- [x] T070 Two-way reviews + no-show report in `packages/domain/src/reviews/ReviewService.ts` and `apps/mobile/src/screens/reviews/ReviewScreen.tsx`
- [x] T071 Unit tests for review eligibility / deposit-confirm notify hooks in `packages/domain/src/reviews/__tests__/ReviewService.test.ts`
- [ ] T072 Security + memory checklist on chat/realtime listeners (`.specify/checklists/post-change-security-memory.md`)

**Checkpoint**: Full J1/J2 including chat, reviews, FCM/wa.me

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Hardening, perf, coverage, pilot readiness

- [ ] T073 [P] Pixel device QA checklist en/te/hi in `specs/001-mvp-android/checklists/customer-ux.md` (execute and mark)
- [ ] T074 Performance pass: FlashList pagination, thumbnail sizes, no full-table fetches — audit `apps/mobile/src/screens/`
- [ ] T075 Domain coverage report for `packages/domain`; fill gaps in offer/payment/auth/moderation tests
- [x] T076 [P] EAS preview profile in `apps/mobile/eas.json` and document APK distribution in `README.md`
- [ ] T077 Gap review vs `specs/001-mvp-android/spec.md` (converge-style); update open decisions if needed
- [ ] T078 Final customer-perspective gate (Hyd studio ≤ 3–5 min hire; freelancer calendar obvious; te/hi first-class)
- [x] T079 [P] Confirm legal/ops open items still tracked in `specs/001-mvp-android/checklists/requirements.md` (refund copy, Play privacy URL)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup — **BLOCKS** all user stories
- **US1 (Phase 3)**: After Foundational — MVP slice
- **US2 (Phase 4)**: After Foundational; integrates with US1 offers but testable with seeded offers
- **US3 (Phase 5)**: After Foundational; needs users/jobs data model from US1/US2 for realistic cascade (can mock early)
- **Messaging (Phase 6)**: After US1 booking confirm path (T035–T037)
- **Polish (Phase 7)**: After desired stories complete

### User Story Dependencies

- **US1 (P1)**: No dependency on US2/US3 — use seeded talent for lookbook/offers
- **US2 (P2)**: No hard dependency on admin; uses offer machines from US1 domain
- **US3 (P3)**: Uses `ModerationService` against users/jobs created in US1/US2

### Parallel Opportunities

- Phase 1: T003–T006 in parallel after T001–T002
- Phase 2: T008–T011, T014–T016 in parallel
- US1 tests T022–T024 in parallel; T025–T026 in parallel; T030 parallel with lookbook work
- US2 tests T040–T041 in parallel; profile + calendar can split across developers after foundation
- US3: T059–T060 parallel; admin scaffold while mobile US1 proceeds (after ports exist)
- Phase 6: T065/T067/T068 parallel once booking exists

---

## Parallel Example: User Story 1

```bash
# Tests first (parallel):
Task: "Unit tests for ranked offer state machine in packages/domain/src/offers/__tests__/RankedOfferMachine.test.ts"
Task: "Unit tests for instant offer state machine in packages/domain/src/offers/__tests__/InstantOfferMachine.test.ts"
Task: "Unit tests for BookingConfirmService in packages/domain/src/bookings/__tests__/BookingConfirmService.test.ts"

# Then parallel models/screens:
Task: "Studio profile domain + repository"
Task: "Studio profile CRUD screen"
```

---

## Parallel Example: User Story 2

```bash
Task: "AvailabilityService conflict/auto-busy tests"
Task: "OfferResponseService accept/pass tests"
Task: "Talent profile model + screen"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup  
2. Complete Phase 2: Foundational  
3. Complete Phase 3: US1 (studio hire → deposit → confirmed with seeds)  
4. **STOP and VALIDATE** J1 independent test  
5. Demo / Expo Go or dev client  

### Incremental Delivery

1. Setup + Foundational → foundation ready  
2. US1 → MVP demo  
3. US2 → real two-sided marketplace  
4. Phase 6 messaging/reviews/notify  
5. US3 admin trust rails  
6. Phase 7 hardening → Hyd pilot  

### Parallel Team Strategy

1. Team completes Setup + Foundational together  
2. Then: Dev A → US1 · Dev B → US2 · Dev C → US3 admin scaffold  
3. Phase 6 after US1 confirm path exists  

---

## Notes

- [P] = different files, no incomplete-task dependencies  
- Obey constitution: ports for notify/pay, paginate lists, i18n keys only, admin web-only  
- After each implementation task: `.specify/checklists/post-change-security-memory.md`  
- User-facing tasks: Customer Perspective Agent  
- Commit after each task or logical group  
- Stop at any checkpoint to validate independently  
---

## Phase 8: Convergence

**Purpose**: Close gaps between spec/plan intent and current codebase (post-implement assessment 2026-10-27). Does not replace open tasks T026/T034/T039/T043/T049/T051/T064/T072–T075/T077/T078.

- [ ] T080 CRITICAL: Replace `DevAuthAdapter` with Supabase phone OTP `AuthPort` adapter in `apps/mobile/src/data/supabase/SupabaseAuthAdapter.ts` and wire via `apps/mobile/src/di/container.ts` per FR-AUTH-01 (partial)
- [ ] T081 CRITICAL: Verify Razorpay webhook HMAC in `supabase/functions/razorpay-webhook/index.ts` using `PaymentPort.handleWebhook` / `RazorpayPaymentAdapter` before any paid transition per Constitution §I / SEC-PAY-1 (contradicts)
- [ ] T082 CRITICAL: Implement Supabase repository adapters under `apps/mobile/src/data/supabase/` for studio/talent profiles, jobs, and offers (composition root only) per plan:adapters (missing)
- [ ] T083 Implement Realtime `ChatRepository` in `apps/mobile/src/data/supabase/ChatRepository.ts` with channel unsubscribe on leave per FR-MSG-01 / T065 (missing)
- [ ] T084 Add two-way review UI screen `apps/mobile/src/screens/reviews/ReviewScreen.tsx` using `ReviewService` after job completed per FR reviews (missing)
- [ ] T085 Add talent profile screen `apps/mobile/src/screens/talent/TalentProfileScreen.tsx` (rates, gear, radius) per FR-PROF (missing)
- [ ] T086 Rebuild lookbook as portfolio-first FlashList with filters + thumb-only cards in `apps/mobile/app/lookbook.tsx` (or `screens/studio/LookbookScreen.tsx`) per US1/J1 and NFR-PERF-1 (partial)
- [ ] T087 Persist offers and make `supabase/functions/offer-timer` apply expire/advance via ranked/instant domain transitions per FR-OFFER-02/03 (partial)
- [ ] T088 Add studio roster, job-queue reorder, and paginated jobs list screens under `apps/mobile/src/screens/studio/` per FR-SEARCH-05/06 and FR-JOB-05 (missing)
- [ ] T089 Enforce `assertAdminEmail` (or admin claim) on all `apps/admin/src/app/**` routes/actions per SEC-ADM-1 (partial)
- [ ] T090 Persist suspend cascade: block sessions, exclude from lookbook queries, cancel open offers in repositories per J3 / T062 (partial)
- [ ] T091 Wire Expo Notifications device tokens through `FcmPushAdapter` in `apps/mobile/src/notifications/registerForPush.ts` per NFR-PORT-1 (partial)
- [ ] T092 Support multi-function dates on call sheet create UI in `apps/mobile/app/hire.tsx` per FR-JOB-02 (partial)
- [ ] T093 Add Supabase migrations for offers, bookings, deposit_payments, chat_messages, reviews, favorites per data-model.md (missing)
- [ ] T094 Integrate Razorpay checkout on Android dev client (not Expo Go) via PaymentPort while keeping amount visible before pay per FR-PAY-01 (partial)
- [ ] T095 CRITICAL: Gate DevAuth fixed OTP `123456` so it cannot ship in production builds per Constitution §I (unrequested)

