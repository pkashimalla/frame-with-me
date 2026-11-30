# Contract: Plain Labels

**Feature**: `006-plain-calendar-home` · Story US1

## Visible English (defaults)

| Key area | Must show | Must not show |
|---|---|---|
| Studio primary CTA | Hire help | New call sheet |
| Hire flow title | Hire / Job details | Call sheet |
| Talent calendar | My calendar | Dayboard |
| Job agenda | Shoot days | Job dayboard |
| Marks | Free / Busy / Booked | Cryptic icons only |
| Accept | Accepted (green) | — |

## Rules

- en / te / hi updated together for every chrome string touched
- Internal i18n key names may keep old ids; **user-visible values** must be plain
- Optional one-time industry hint OK; not primary button text

## Acceptance

- SC-001, SC-005 · FR-001, FR-007, FR-008
