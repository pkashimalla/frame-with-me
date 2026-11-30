# Contract: Studio calendar-first call sheet

**Surfaces**: `apps/mobile/app/studio.tsx` → `hire-calendar.tsx` → `hire.tsx` → lookbook / job-dayboard

## Entry

| Requirement | Acceptance |
|---|---|
| New call sheet CTA | Navigates to **hire-calendar** first (not details form) |
| First screen | Month calendar + list of staged timed functions + add slot |

## Hire calendar step

| Requirement | Acceptance |
|---|---|
| Add function | Select date on month calendar; enter start/end (+ optional label); append to draft list |
| Multi | ≥ 2 functions supported (e.g. Haldi + Reception) |
| Continue | Disabled until ≥ 1 valid function; then push hire details with functions param |
| Back | Returns to studio home |

## Hire details step

| Requirement | Acceptance |
|---|---|
| Prefill | Shows/carries timed functions from draft (read-only summary OK) |
| Fields | Job name, role, rate (short form) |
| Validate | Domain `validateCallSheet` with startMin/endMin |
| Next | Lookbook and/or job dayboard with same times |
| Back | Returns to hire-calendar without losing staged functions when possible |

## Regression

Deposit amount-before-pay and 002 Back chrome remain on later hire path screens.
