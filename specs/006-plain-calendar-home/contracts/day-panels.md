# Contract: Day Panels

**Feature**: `006-plain-calendar-home` · Stories US2–US4

## Talent / hire-inspect panel

| Day state | UI |
|---|---|
| Has blocks | List each: `HH:MM–HH:MM` + label (function / Busy / Free) |
| No blocks | **Add free time** + **Add busy time** with TimeRangeFields — not empty dead form |

No peer phone. Booked vs busy distinguished by label/kind.

## Studio program panel

| Day state | UI |
|---|---|
| Has programs | Rows: title, time, role, **acceptStatus** |
| `accepted` | Green indicator + “Accepted”; optional “Pay pending” note |
| `waiting` / `open` | Non-green plain status |
| No programs | “No shoots this day” + Hire help for this day |

Must not reuse talent add-free-hours editor on studio home.

## Color rule

**Green reserved for Accepted (studio) / Booked (talent grid).** Do not paint Waiting green.

## Acceptance

- SC-007, SC-008, SC-009 · FR-012, FR-013, FR-014, FR-015, FR-016
