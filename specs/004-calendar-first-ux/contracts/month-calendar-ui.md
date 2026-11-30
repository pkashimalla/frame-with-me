# Contract: Month calendar & talent Dayboard

**Surfaces**: `packages/ui` MonthCalendar · `apps/mobile/app/calendar.tsx`

## MonthCalendar

| Requirement | Acceptance |
|---|---|
| Month grid | Shows current month; prev/next month controls |
| Select day | Tap cell (≥ 44) sets selected date |
| Markers | Optional dots/tones for free / busy / booked days |
| i18n | Month title and weekday headers localized |
| A11y | Selected state exposed |

## Talent Dayboard screen

| Requirement | Acceptance |
|---|---|
| Layout | MonthCalendar primary; agenda for selected day below |
| Add free | Opens time range entry; saves free block; shows Free label |
| Add busy | Same with Busy label |
| Bookings | Read-only rows with studio name + role + times (no phone) |
| Empty | CTA to add free/busy (“block your Saturday” tone) |
| Back | AppHeader Back to talent home |
| Bound | Only selected month cells + that day’s agenda in memory |

## Time range

| Requirement | Acceptance |
|---|---|
| Fields | Start and end required |
| Validate | end ≤ start → ErrorBanner; no save |
| Overlap | Overlapping self-serve blocks refused with localized reason |
