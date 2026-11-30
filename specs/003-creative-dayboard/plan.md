# Implementation Plan: Creative Dayboard & Craft Engagement

**Branch**: _(unspecified — feature dir `003-creative-dayboard`)_ | **Date**: 2026-10-28 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/003-creative-dayboard/spec.md`

## Summary

Upgrade availability and booking from **day-level Open/Busy** to **time-window Dayboard** (week strip + agenda, multi-block days, 90m travel buffer, conflict on Accept) and extend call sheets with **timed functions**. Add discreet **craft signals** (Slate Score, streak, freshness, worked-with) without XP/badge walls. Domain conflict logic lives in `@frame-with-me/domain` with heavy unit tests; mobile UI extends 002 chrome (`Screen`/`AppHeader`/i18n). Seeded/stub data OK for local demo; admin remains web-only.

## Technical Context

**Language/Version**: TypeScript 5.x · Expo SDK 52 · React Native 0.76 (Hermes)

**Primary Dependencies**: Expo Router, `@frame-with-me/domain`, `@frame-with-me/ui`, i18next, FlashList; Jest for domain unit tests

**Storage**: In-memory / seeded models for local demo (same as current mobile stubs). Persist shape designed for later Supabase tables (`availability_windows`, booking intervals) but **no mandatory migration** in this feature if stubs demonstrate SC-001–SC-006. Product schema notes in [data-model.md](./data-model.md).

**Testing**: Jest unit tests for `ConflictCheck`, window migration, timed call-sheet validation, craft score pure helpers; emulator quickstart scenarios; customer-perspective gate on Dayboard + lookbook

**Target Platform**: Android (emulator / Pixel / Expo Go)

**Project Type**: Domain + mobile UI enhancement in existing monorepo (`packages/domain`, `apps/mobile`, `packages/ui`)

**Performance Goals**: Dayboard loads **one week** of blocks only; lists paginated; no fetch-all history; skeleton on first paint

**Constraints**: Asia/Kolkata times; buffer default 90m; soft max 3 blocks/day (warn); legacy Open→06:00–22:00; i18n en/te/hi only; no PII on craft/LookCard; no admin on Android; constitution security/memory checklist after code changes

**Scale/Scope**: Domain modules (windows, conflict, timed functions, craft); replace/extend calendar → Dayboard UI; hire timed fields; LookCard craft marks; ~i18n key set; studio job dayboard view

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Plan evidence |
|---|---|---|
| §I Security & PII | PASS | Craft marks / LookCard: no phone; studio display name only; no public PII leaderboards |
| §II Memory / leaks | PASS | Week-bounded Dayboard fetch; FlashList for agendas if long; no unbounded history |
| §III Perceived speed | PASS | Skeletons; week window; conflict check pure/sync in domain before UI commit |
| §IV Notification ports | PASS | No new providers; conflict copy is local i18n only |
| §V Separation of concerns | PASS | ConflictCheck / windows / craft score in domain; UI presents results |
| §VI Design system + i18n | PASS | Extend ui components; all chrome via `t()`; cinema-set tokens; no XP walls on CTAs |
| §VII Testing | PASS | Domain unit tests mandatory for conflict/buffer/migration |
| §VIII Spec-driven | PASS | This feature’s artifacts; 001 calendar superseded note already in 001 spec |
| §IX Customer-perspective | PASS | Required on Dayboard + lookbook before marking P1/P2 UI done |
| §X Platform scope | PASS | Android only; admin web excluded |

**Gate result**: PASS — no violations.

### Post–Phase 1 re-check

Contracts define pure conflict API and UI acceptance without client-trusted admin, full-history loads, or PII on cards. **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/003-creative-dayboard/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── conflict-check.md
│   ├── dayboard-ui.md
│   └── craft-signals.md
└── tasks.md             # via /speckit-tasks (not this command)
```

### Source Code (touch points)

```text
packages/domain/src/
  availability/          # AvailabilityWindow, migrate legacy day, ConflictCheck
  bookings/              # confirm locks intervals (not whole-day Busy)
  jobs/                  # timed functionDates validation
  craft/                 # slateScore / streak / freshness pure helpers (new)
  ports/                 # JobRepository functionDates shape + times
apps/mobile/app/
  calendar.tsx           # evolve → Dayboard (or dayboard.tsx + redirect)
  hire.tsx               # start/end or duration per function
  lookbook.tsx / roster  # secondary craft marks
  studio.tsx / offers    # soft-max warn; conflict ErrorBanner on accept
packages/ui/src/components/
  LookCard.tsx           # optional craft band props (no phone)
  (optional) DayBlockRow / WeekStrip
apps/mobile/src/i18n/locales/  # en/te/hi dayboard + conflict keys
```

**Structure Decision**: Extend existing domain + Expo app; do not add a new package. Prefer pure domain functions first, then wire mobile screens on 002 chrome.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Delivery approach

1. **Domain first**: `AvailabilityWindow`, `ConflictCheck` (overlap + buffer), legacy day migration, timed `functionDates`, booking confirm locks intervals, craft pure helpers + Jest  
2. **Talent P1 UI**: Dayboard week strip + agenda, window editor, Accept path shows conflict banner  
3. **Studio P1 UI**: Hire timed functions + studio job dayboard  
4. **P2 craft**: LookCard/roster secondary marks; soft-max-3 warning copy  
5. **Gates**: quickstart scenarios + customer-perspective + security/memory  

## Phased work

| Phase | Outcome |
|---|---|
| D0 | Domain ConflictCheck + windows + tests green |
| D1 | Timed call sheet + booking interval lock |
| U1 | Talent Dayboard + free windows + Accept conflict UX |
| U2 | Studio timed hire + job dayboard |
| U3 | Craft marks + soft-max warn; i18n; QA gates |

## Risks

| Risk | Mitigation |
|---|---|
| Whole-day Busy regressions in offer machines | Adapter: interval lock + `fitsWindow` for matching; keep old helpers as thin wrappers calling migration |
| Buffer edge cases (touching endpoints) | Spec: gap must be ≥ 90m between end and next start; unit matrix in tests |
| Craft clutter on hire path | FR-008; customer-perspective fail if CTA competed |
| Time parsing / TZ bugs | Store `startMin`/`endMin` integers 0–1439; display Asia/Kolkata labels only |
