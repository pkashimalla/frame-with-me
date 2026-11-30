# Contract: Job parties & deposit

## Parties

Every active hire/booking exposes:

| Role | Meaning |
|---|---|
| **Hirer** | Posted the need; pays deposit |
| **Worker** | Accepted the work |

## Invariants

1. `workerUserId !== hirerUserId` — self-accept rejected with clear i18n error.
2. Deposit amount shown **before** pay; only **hirer** may start checkout for that job.
3. Posting alone does **not** mark hirer calendar busy.
4. Confirmed booking marks **worker** busy for the booked window (existing booking rules).

## Trusted discovery (unchanged preference)

Primary fill paths remain Favorites / direct check / ranked-or-interest queues.  
MUST NOT make unrestricted nearby broadcast the default in 010.

## UI copy

Plain India English keys, e.g.:
- who hired / who is working
- “You can’t accept your own job”
- deposit due for hirer only
