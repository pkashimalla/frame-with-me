# Data Model — 003 Creative Dayboard

Supersedes day-binary availability for **matching and Accept conflict**. Legacy `AvailabilityDay` remains as an input for migration only.

Times: `startMin` / `endMin` integers, Asia/Kolkata display. Dates: `YYYY-MM-DD`.

---

## AvailabilityWindow

| Field | Type | Notes |
|---|---|---|
| id | string | stable id |
| talentUserId | string | |
| date | string | YYYY-MM-DD |
| startMin | number | 0–1439 inclusive |
| endMin | number | 1–1440; must be > startMin |
| source | `manual` \| `migrated` | |

**Validation**: `endMin > startMin`; windows on same day may not overlap each other.

**Legacy migrate**: `open` → one window 360–1320; `busy`/`blocked` → zero windows.

---

## BookingBlock

| Field | Type | Notes |
|---|---|---|
| id | string | |
| bookingId / offerId | string | link |
| jobId | string | |
| talentUserId | string | |
| date | string | |
| startMin / endMin | number | from timed function |
| role | string | |
| status | `held` \| `confirmed` \| `cancelled` | |
| studioDisplayName | string | **no phone** |

Confirmed/held blocks participate in ConflictCheck. Cancelled ignored.

---

## TimedFunction (call sheet)

Extends 001 `functionDates` entry:

| Field | Type | Notes |
|---|---|---|
| label | string | e.g. Haldi |
| date | string | YYYY-MM-DD |
| startMin | number | |
| endMin | number | or derived from start + durationMinutes |

**Validation**: date format; `endMin > startMin`; at least one function per job.

---

## TravelBufferPolicy

| Field | Default |
|---|---|
| bufferMinutes | 90 |

---

## ConflictCheckInput / Result

**Input**: `candidate: { date, startMin, endMin }`, `existing: BookingBlock[]` (same talent, relevant dates), `bufferMinutes`.

**Result**:

| status | meaning |
|---|---|
| `ok` | may accept |
| `overlap` | intervals intersect |
| `buffer_violation` | gap < buffer |

UI maps status → i18n key (`conflict.overlap`, `conflict.buffer`).

---

## SoftMaxDay

| Field | Default |
|---|---|
| softMaxPaidBlocksPerDay | 3 |

Count `held`+`confirmed` on that date; if Accept would make count ≥ 4, UI warns; ConflictCheck still governs hard fail.

---

## CraftProfile (presentation DTO)

| Field | Notes |
|---|---|
| slateScore | 0–100 |
| slateBand | `good` \| `strong` \| `elite` (derived) |
| streakWeeks | number |
| portfolioFreshDays | number \| null |
| workedWith | boolean (viewer-studio context) |

**MUST NOT** include phone, email, UPI, device tokens.

---

## DayboardWeekView (UI state)

| Field | Notes |
|---|---|
| weekStartDate | Monday or locale week start (India: Monday) |
| days[] | date + windows[] + blocks[] |
| selectedDate | |
| status | idle \| loading \| empty \| error |

Load **only** this week’s windows/blocks (FR-010).

---

## Relationships

```text
Talent 1—* AvailabilityWindow
Talent 1—* BookingBlock
Job 1—* TimedFunction
TimedFunction → BookingBlock (on confirm)
CraftProfile ← derived from completed jobs / reviews / portfolio meta (no PII)
```

---

## State transitions (booking block)

```text
held --deposit_paid--> confirmed
held --cancel/expire--> cancelled
confirmed --complete--> (job completed; craft inputs update)
```

Conflict uses `held` and `confirmed` only.

---

## Intended persistence (later / converge)

Not required to ship local demo:

- `availability_windows (user_id, date, start_min, end_min, source)`
- `booking_blocks (…)` or job_assignments with interval columns
- Index: `(talent_user_id, date)` for week queries
