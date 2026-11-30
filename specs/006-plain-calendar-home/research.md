# Research: Plain-Language Calendar Home

**Feature**: `006-plain-calendar-home` · **Date**: 2026-10-28

Defaults locked in [spec.md](./spec.md). ShootWith.Me (`shootwithme-ref/`) informs legend and day-edit clarity; hire order stays **calendar-first** (our product choice).

---

## R1 — Plain label glossary (India basic English)

**Decision**: Visible English defaults:

| Old / jargon | New visible |
|---|---|
| New call sheet | **Hire help** (primary) / alt “New shoot” |
| Call sheet (title) | **Hire** / **Job details** |
| Dayboard / Job dayboard | **My calendar** / **Shoot days** |
| Open / Busy (grid) | **Free** / **Busy** |
| Booked / Accepted | **Booked** on talent grid; **Accepted** (green) on studio programs |

te/hi must match meaning, not transliterate “dayboard.”

**Rationale**: Spec US1; SWM already uses “Hire Help” / “Availability”—good plain models.

**Alternatives considered**: Keep call sheet for industry users (rejected—user said locals don’t understand).

---

## R2 — Calendar-first hire (not SWM form-first)

**Decision**: Primary studio CTA → `/hire-calendar` (month + select dates + times + inspect blocked). Continue → `/hire` details (name, role, rate) with params. Never open long form as first step from home.

**Rationale**: Spec US2 / FR-002; user report that form still opens.

**Alternatives considered**: SWM single form with date field (rejected for this product).

---

## R3 — MonthCalendar + legend (SWM-inspired)

**Decision**: Shared `MonthCalendar` with day marker tones + `CalendarLegend`: Free · Busy · Booked (talent); Empty · Shoot day · Has accepted (studio—accepted day can use green accent on cell). Prev/next month; selected day; ≥44pt cells.

**Rationale**: SWM dashboard Availability widget; FR-003/004/009.

**Alternatives considered**: Week strip only (failed user trust); full Google Calendar sync (later).

---

## R4 — Talent day panel

**Decision**: Tap day → bottom section or sheet:

- If blocks exist: `DayBlockList` rows `{ startMin, endMin, label, kind: free|busy|booked }` with times formatted HH:MM Asia/Kolkata labels in UI.
- If no blocks: primary **Add free time** / **Add busy time** using `TimeRangeFields` (not empty form).

**Rationale**: FR-012/013; stronger than SWM’s Available/Unavailable toggle—we keep 003 exact times.

**Alternatives considered**: SWM day-level Available only (too coarse for wedding Haldi/Reception).

---

## R5 — Studio day panel + green Accepted

**Decision**: Tap day → list `StudioDayProgram[]` with `acceptStatus: accepted | waiting | open`. Accepted rows: green chip/dot + `t('status.accepted')`. Waiting/Open: mute/amber, never green. Empty day → “No shoots this day” + **Hire help for this day** (preselect date on hire-calendar).

**Glossary lock**: **Green = Accepted (or Booked on talent grid)** only. Deposit pending = secondary note, green stays if accepted.

**Rationale**: Spec US4 / FR-014–016 / SC-009; aligns SWM green Booked with our Accepted language.

**Alternatives considered**: Green for any activity (confusing); traffic-light three colors without text (fails plain English).

---

## R6 — Month grid math

**Decision**: Pure `buildMonthCells(year, month)` returns 6×7 or compact grid of `{ date: 'YYYY-MM-DD' | null, inMonth: boolean }` using local calendar arithmetic (Asia/Kolkata display in UI only). `aggregateDayMarks(days, blocks, bookings)` → per-date mark enum.

**Rationale**: Testable; matches 003 date strings.

**Alternatives considered**: Third-party calendar libs (heavier; design-system mismatch).

---

## R7 — Seeds & supersede 004 entry

**Decision**: `homeCalendarSeed.ts` supplies Oct/Nov demo marks, talent blocks with function labels, studio programs mixed Accepted/Waiting. Wire studio home CTA away from `/hire` to `/hire-calendar`. 006 owns undelivered 004 home/hire-calendar scope for entry UX.

**Rationale**: FR-011; demo without backend.

**Alternatives considered**: Wait for full 004 task list (user blocked on missing calendar now).

---

## R8 — Out of scope this plan

Profile vanity URL, LinkedIn-style feed/follow, SWM Partners/Certification, ZIP/miles filters—document as follow-ons. Portfolio/`005` unchanged.

---

## Resolved clarifications

No open `NEEDS CLARIFICATION` in Technical Context. Green glossary locked in R5.
