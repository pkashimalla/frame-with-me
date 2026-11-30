# Contract: Calendar-First Hire

**Feature**: `006-plain-calendar-home` · Story US2  
Routes: `hire-calendar` → `hire` (details) → lookbook / shoot days

## Entry

| From | Opens |
|---|---|
| Studio home **Hire help** | `/hire-calendar` first |
| Studio day empty CTA “Hire for this day” | `/hire-calendar` with date preselected |

**Forbidden**: Primary home CTA → `/hire` form as first screen.

## Hire calendar screen

1. Month calendar (current month)
2. Select one or more function slots: date + start + end + optional label
3. Inspect blocked day → time + function list (read-only context)
4. Continue → details step with draft preserved
5. Back from details → calendar with draft intact

## Details step (`hire`)

Short fields only: job name, role, day rate → continue to lookbook / shoot days with timed functions.

## Acceptance

- SC-002 · FR-002, FR-006, FR-011, FR-012
