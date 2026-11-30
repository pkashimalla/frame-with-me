# Contract: Dayboard & timed hire UI

**App**: `apps/mobile` · Builds on 002 `AppHeader` / `Screen` / `EmptyState` / `ErrorBanner`

## Talent Dayboard

| Requirement | Acceptance |
|---|---|
| Week strip | 7 day cells; selected day highlighted; gel/amber/mute by has-blocks / free / empty |
| Agenda | Selected day lists blocks: time range, role, studioDisplayName; free windows editable |
| Back | Non-root: AppHeader Back works |
| Empty | Localized empty + CTA to add free window |
| Load | Only current week data; skeleton while loading |
| i18n | en/te/hi for titles, Open/Busy-equivalent window labels, conflict copy |

## Offer Accept

| Requirement | Acceptance |
|---|---|
| Conflict | On Accept, run ConflictCheck; if not ok → ErrorBanner with `t(reasonKey)`; no state change |
| Soft max | If day would reach 4+ held/confirmed → warning copy before/alongside confirm; still allow if ok |
| Fits window | If offer times outside free windows → refuse with localized “outside free hours” (may reuse buffer/overlap keys or `conflict.outside_window`) |

## Studio hire

| Requirement | Acceptance |
|---|---|
| Timed functions | Each function: label, date, start, end (or duration) |
| Validate | Domain validateCallSheet rejects missing/invalid times |
| Job dayboard | After save / on job view, list timed functions as blocks |
| Chrome | Back + deposit amount-before-pay unchanged from 002 |

## Navigation

- Talent tab “Days” / calendar route shows Dayboard (replace or wrap `calendar.tsx`).
- Studio may open job dayboard from hire success or studio home jobs snippet.
