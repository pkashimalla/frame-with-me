# Implementation Plan: Production-Grade Mobile UI

**Branch**: `master` (feature dir `002-production-mobile-ui`) | **Date**: 2026-10-27 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-production-mobile-ui/spec.md`

## Summary

Upgrade the Android Expo app from a bare functional shell to **wireframe-parity (or better)** production UI: shared navigation chrome (Back + titles), cinema-set design system usage, complete reachable MVP mobile screens (studio hire + freelancer calendar/offers + chat/reviews), localized empty/loading/error states, and customer-perspective gates — while keeping admin web-only and allowing stub backends for local demo.

## Technical Context

**Language/Version**: TypeScript 5.x · Expo SDK 52 · React Native 0.76 (Hermes)

**Primary Dependencies**: Expo Router, `@frame-with-me/ui`, i18next + react-i18next, FlashList, existing `@frame-with-me/domain` for validation/machines; seeded/stub data OK for demo

**Storage**: No new product DB schema required for this UI feature; reuse 001 models/seeds. Optional AsyncStorage for locale/role session only if not already persisted

**Testing**: Manual QA vs wireframes + customer-perspective agent; RNTL smoke on AppHeader/Back and Lookbook card; domain tests unchanged unless UI triggers new pure helpers

**Target Platform**: Android (emulator / Pixel / Expo Go for UI; Razorpay native later out of this feature’s critical path)

**Project Type**: Mobile UI enhancement inside existing monorepo `apps/mobile` + `packages/ui`

**Performance Goals**: List page ≤ 20; skeleton on load; no full-table fetches; FlashList for lookbook/offers/jobs

**Constraints**: i18n keys only (en/te/hi); design-system components preferred over one-offs; no admin tools in mobile; constitution security/memory checklists after code changes; `compatibilityJSON: 'v3'` for i18n on RN

**Scale/Scope**: ~12–18 polished screens/routes; shared AppHeader, EmptyState, ErrorBanner, LookCard, TabBar wiring; studio + talent trees

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Plan evidence |
|---|---|---|
| §I Security & PII | PASS | No new PII surfaces; lookbook still thumb-only; no peer phones; no admin in mobile |
| §II Memory / leaks | PASS | FlashList + page 20; chat unsubscribe unchanged; no unbounded image lists |
| §III Perceived speed | PASS | Skeletons, primary CTA clarity, on-demand screens |
| §IV Notification ports | PASS | No provider SDKs in UI; notify UX copy only |
| §V Separation of concerns | PASS | Presentational UI + hooks; domain stays in packages; DI composition root |
| §VI Design system + i18n | PASS | Extend `packages/ui`; all chrome via `t()`; Noto fonts already loaded |
| §VII Testing | PASS | Domain untouched; UI smoke + customer gate |
| §VIII Spec-driven | PASS | This feature’s artifacts; 001 remains product backend reference |
| §IX Customer-perspective | PASS | Required before marking P1 screens done |
| §X Platform scope | PASS | Android mobile only; admin web excluded |

**Gate result**: PASS — no violations.

### Post–Phase 1 re-check

UI contracts and nav model do not introduce client-trusted admin, full-table loads, or hardcoded chrome strings. **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/002-production-mobile-ui/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
└── tasks.md             # via /speckit-tasks
```

### Source Code (touch points)

```text
apps/mobile/
  app/                    # Expo Router screens (restyle + add missing routes)
  src/screens/            # Shared screen compositions where needed
  src/i18n/locales/       # en/te/hi keys for new chrome
  src/components/         # App-level shells if not in packages/ui
packages/ui/
  src/tokens.ts           # already void/ink/gel/bone — extend if gaps
  src/components/         # AppHeader, EmptyState, ErrorBanner, LookCard, …
wireframes/index.html     # visual acceptance reference (do not edit for product)
```

**Structure Decision**: Enhance existing Expo app and design-system package; do not add a new app. Backend adapters remain as in 001 (stubs OK for UI demo).

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## UI delivery approach

1. **Chrome first**: `AppHeader` (title + Back), role `TabBar` on homes, Empty/Error/Skeleton patterns  
2. **Studio P1**: Restyle home, hire (multi-date), lookbook (FlashList cards), roster, queue, offer-type, deposit  
3. **Talent P1**: Calendar Open/Busy, offer inbox + timer UI, booking detail  
4. **Reachability**: Profile, portfolio, chat, review, settings/language entry points  
5. **Gates**: Customer-perspective on studio + talent; Back audit; no admin surfaces  

## Phased UI work

| Phase | Outcome |
|---|---|
| U0 | Design-system additions + i18n keys + nav shell |
| U1 | Studio wireframe-parity hire path |
| U2 | Talent wireframe-parity calendar/offers |
| U3 | Missing MVP screens + empty/error polish |
| U4 | QA vs wireframes + customer-perspective Pass |

## Risks

| Risk | Mitigation |
|---|---|
| One-off styles drift from tokens | Force `@frame-with-me/ui` components |
| te/hi overflow | Design tokens + Pixel/emulator QA |
| Stub data feels fake | Seeded realistic cards; never show “TODO” copy |
| Expo Router stack loses Back | Explicit header Back via `router.back()` / known parent |
