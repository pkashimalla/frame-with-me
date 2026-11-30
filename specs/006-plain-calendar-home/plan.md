# Implementation Plan: Plain-Language Calendar Home

**Branch**: _(unspecified — feature dir `006-plain-calendar-home`)_ | **Date**: 2026-10-28 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/006-plain-calendar-home/spec.md`  
**Reference UX**: ShootWith.Me screenshots in `shootwithme-ref/` (month Availability + legend + day edit; form-first hire **not** copied — we stay calendar-first)

## Summary

Ship **home-as-calendar** for studio and freelancer with plain India English (no visible “call sheet” / “dayboard”), **Hire help → month calendar first**, day panels that show **time + function** when blocked (talent) or **programs + green Accepted** (studio), and free-day **add time** editors—not empty forms. Reuse 003 intervals/conflict; build shared `MonthCalendar` + day panels that 004 planned but did not land. Demo seeds for blocked/accepted days.

## Technical Context

**Language/Version**: TypeScript 5.x · Expo SDK 52 · React Native 0.76 (Hermes)

**Primary Dependencies**: Expo Router, `@frame-with-me/ui`, `@frame-with-me/domain` (windows, bookings, conflict), i18next, FlashList

**Storage**: Seeded month marks + studio programs + talent blocks in-app (extend dayboard/portfolio seed style); no new Supabase migration required for demo

**Testing**: Jest for month-grid helper + day-status aggregation if pure; manual quickstart; customer-perspective on both homes + hire calendar

**Target Platform**: Android (emulator / Expo Go)

**Project Type**: Mobile UX — `apps/mobile` + `packages/ui` + small `packages/domain` helpers

**Performance Goals**: One month at a time; day panel loads only selected day; no fetch-all history

**Constraints**: Asia/Kolkata dates; en/te/hi `t()`; ≥44 hit targets; no peer phone; green = Accepted/Booked only; cinema-set tokens; constitution list discipline

**Scale/Scope**: Plain i18n rename; MonthCalendar + legend; talent/studio home rewrite; `hire-calendar` route; hire details second; day panels; job-dayboard retitle; seeds

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Plan evidence |
|---|---|---|
| §I Security & PII | PASS | No phones on calendar/day panels; accept status without revealing peer phone |
| §II Memory / leaks | PASS | Month-bounded UI; clear hire draft on unmount/back; no unbounded lists |
| §III Perceived speed | PASS | Local/seeded month; skeleton optional; day detail on demand |
| §IV Notification ports | PASS | No new providers |
| §V Separation of concerns | PASS | Day-status / month-grid pure helpers in domain; UI presents |
| §VI Design system + i18n | PASS | MonthCalendar, DayLegend, panels in ui; all chrome `t()` plain words |
| §VII Testing | PASS | Domain helpers tested; UX via quickstart + customer gate |
| §VIII Spec-driven | PASS | This feature supersedes undelivered 004 home/hire entry |
| §IX Customer-perspective | PASS | Required on studio home, talent home, hire-calendar |
| §X Platform scope | PASS | Android only; admin excluded |

**Gate result**: PASS — no violations.

### Post–Phase 1 re-check

Contracts lock plain labels, calendar-first hire, green=accepted only, PII-free day panels. **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/006-plain-calendar-home/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── README.md
│   ├── plain-labels.md
│   ├── month-home-calendar.md
│   ├── calendar-first-hire.md
│   └── day-panels.md
└── tasks.md             # via /speckit-tasks
```

### Source Code (touch points)

```text
packages/domain/src/calendar/
  monthGrid.ts              # buildMonthCells(year, month) → day cells
  dayStatus.ts              # aggregate free/busy/booked marks for a month
  __tests__/…
packages/ui/src/components/
  MonthCalendar.tsx         # prev/next, select day, marker tones
  CalendarLegend.tsx        # Free / Busy / Booked (plain)
  DayBlockList.tsx          # time + label rows (talent / hire inspect)
  StudioProgramRow.tsx      # program + green Accepted / Waiting
  TimeRangeFields.tsx       # start/end HH:MM (shared)
apps/mobile/app/
  studio.tsx                # calendar-led home + Hire help CTA
  talent.tsx                # calendar-led home
  hire-calendar.tsx         # NEW: calendar-first hire
  hire.tsx                  # details-only step (params from calendar)
  job-dayboard.tsx          # retitle to shoot days; plain copy
  calendar.tsx              # optional deep link; home owns primary calendar
apps/mobile/src/
  data/homeCalendarSeed.ts  # month marks, programs, talent blocks
  i18n/locales/en|te|hi.json
```

**Structure Decision**: Extend existing apps/packages. Prefer shared MonthCalendar for talent home, studio home, and hire-calendar (ShootWith.Me pattern, calendar-first hire difference).

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Delivery approach (by story)

| Story | Delivery |
|---|---|
| **US1** Plain words | i18n replace visible call sheet/dayboard; Hire help / My calendar / Shoot days |
| **US2** Hire → calendar | `hire-calendar` first from studio CTA; details in `hire`; blocked day inspect |
| **US3** Talent home | Month + legend on `talent.tsx`; day panel: blocks or add time |
| **US4** Studio home | Distinct layout; day panel: programs + green Accepted |

## Phased work

| Phase | Outcome |
|---|---|
| U0 | monthGrid + MonthCalendar + Legend + TimeRangeFields + plain i18n |
| U1 | Talent home calendar + day panel |
| U2 | Studio home calendar + program panel + Hire help → hire-calendar |
| U3 | Hire details handoff + shoot-days rename |
| U4 | Seeds, quickstart, customer + security gates |

## Risks

| Risk | Mitigation |
|---|---|
| 004 unfinished overlap | 006 owns home/hire entry; don’t wait on 004 tasks |
| Copying SWM form-first | Explicitly reject; calendar first always |
| Green overused | Tokens: accepted/booked only; Waiting uses mute/amber |
| Empty day feels dead | Always CTA: add time (talent) or hire for this day (studio) |
