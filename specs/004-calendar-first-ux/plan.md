# Implementation Plan: Calendar-First Creative UX

**Branch**: _(unspecified — feature dir `004-calendar-first-ux`)_ | **Date**: 2026-10-28 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/004-calendar-first-ux/spec.md`

## Summary

Raise freelancer Dayboard and studio hire from thin week-strip / form-first flows to a **calendar-first creative shell**: month calendar + exact free/busy time entry for talent; **New call sheet opens on calendar** (times before job metadata); **role switch** after onboarding; subtle attraction strips without XP. Reuse 003 domain intervals/conflict/craft; primarily Expo UI + light session persistence for role preference. Customer-perspective gates on Dayboard and calendar-first hire.

## Technical Context

**Language/Version**: TypeScript 5.x · Expo SDK 52 · React Native 0.76 (Hermes)

**Primary Dependencies**: Expo Router, `@frame-with-me/ui`, `@frame-with-me/domain` (windows, conflict, craft), i18next, FlashList; AsyncStorage (or existing session store) for primary mode

**Storage**: In-memory/seeded blocks for demo; persist `primaryMode` (+ optional call-sheet draft in memory/nav params). No mandatory Supabase migration in this feature

**Testing**: Manual quickstart + customer-perspective; domain unit tests only if new pure helpers (month grid math, self-serve overlap); RNTL optional for MonthCalendar day press

**Target Platform**: Android (emulator / Pixel / Expo Go)

**Project Type**: Mobile UX enhancement — `apps/mobile` + `packages/ui` (+ small domain helpers if needed)

**Performance Goals**: Render one month at a time; agenda for selected day only; no fetch-all history

**Constraints**: Asia/Kolkata; en/te/hi via `t()`; hit targets ≥ 44; no PII on strips/cards; no admin on Android; 003 buffer/conflict unchanged; cinema-set tokens; abandon unfinished hire on role switch

**Scale/Scope**: MonthCalendar + TimeRangeField UI; rewrite `calendar.tsx`; split hire into `hire-calendar` → `hire-details`; role switch on homes/settings; attraction strip component; i18n keys

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Plan evidence |
|---|---|---|
| §I Security & PII | PASS | No phones on calendar/attraction; craft marks unchanged |
| §II Memory / leaks | PASS | Month-bounded UI state; clear hire draft on role switch |
| §III Perceived speed | PASS | Skeletons optional; calendar first paint local; no full history |
| §IV Notification ports | PASS | No new providers |
| §V Separation of concerns | PASS | Time validation / overlap refuse in domain; UI presents |
| §VI Design system + i18n | PASS | New ui components + tokens; all chrome `t()` |
| §VII Testing | PASS | Domain helpers tested if added; UX via quickstart + customer gate |
| §VIII Spec-driven | PASS | This feature’s artifacts |
| §IX Customer-perspective | PASS | Required on Dayboard + calendar-first hire + homes |
| §X Platform scope | PASS | Android only; admin excluded |

**Gate result**: PASS — no violations.

### Post–Phase 1 re-check

Contracts keep PII off surfaces, month-bounded loads, and role switch without admin tools. **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/004-calendar-first-ux/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── month-calendar-ui.md
│   ├── calendar-first-hire.md
│   └── role-switch-homes.md
└── tasks.md             # via /speckit-tasks
```

### Source Code (touch points)

```text
packages/ui/src/components/
  MonthCalendar.tsx      # month grid, selected day, dots for free/busy/booked
  TimeRangeFields.tsx    # start/end HH:MM entry (shared)
  AttractionStrip.tsx    # single home cue
apps/mobile/app/
  calendar.tsx           # talent Dayboard: MonthCalendar + agenda + add free/busy
  hire.tsx               # redirect or become details step
  hire-calendar.tsx      # NEW: studio calendar-first function picker
  studio.tsx / talent.tsx# creative homes + role switch entry + attraction
  settings-lang.tsx      # or settings.tsx: role switch
  index.tsx              # persist mode on select; allow return via switch
apps/mobile/src/
  session/primaryMode.ts # get/set PrimaryMode (AsyncStorage)
  i18n/locales/          # en/te/hi calendar-first keys
packages/domain/src/
  availability/          # optional: assertSelfServeNoOverlap helper
```

**Structure Decision**: Extend existing apps/packages; do not add a new app. Prefer shared MonthCalendar for talent Dayboard and studio hire-calendar.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Delivery approach (by story)

| Story | Delivery |
|---|---|
| **US1** Talent calendar | MonthCalendar + TimeRangeFields; rewrite `calendar.tsx` agenda editor |
| **US2** Studio calendar-first | `hire-calendar` route first from New call sheet → `hire` details with params → lookbook/dayboard |
| **US3** Homes + role switch | Persist mode; switcher UI; restyle homes with calendar cue + dominant CTA |
| **US4** Attraction | AttractionStrip on homes; Dayboard empty CTA “block Saturday” |

## Phased work

| Phase | Outcome |
|---|---|
| U0 | MonthCalendar + TimeRangeFields + i18n + primaryMode session |
| U1 | Talent Dayboard month + exact free/busy |
| U2 | Studio hire-calendar → details |
| U3 | Homes polish + role switch |
| U4 | Attraction strips + QA gates |

## Risks

| Risk | Mitigation |
|---|---|
| Time entry typos | Validate end > start; localized ErrorBanner |
| Hire stack + role switch | Spec default: abandon draft, `replace` role home |
| Calendar cell too small | minHeight 44; month header clear |
| Overbuilding “innovation” | One attraction strip max; customer-perspective fail if CTA buried |
