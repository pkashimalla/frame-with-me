# Data Model — 004 Calendar-First Creative UX

Builds on 003 (`AvailabilityWindow`, `BookingBlock`, `TimedFunction`). Additions for UI/session.

Times: `startMin` / `endMin`. Dates: `YYYY-MM-DD`. TZ display: Asia/Kolkata.

---

## MonthViewState

| Field | Notes |
|---|---|
| year | number |
| month | 1–12 |
| selectedDate | YYYY-MM-DD |
| cells[] | date \| null (padding), markers: free/busy/booked |

Load/render **one month** only (FR-012).

---

## SelfServeBlock

Talent-owned interval (extends window concept):

| Field | Notes |
|---|---|
| id | |
| talentUserId | |
| date | |
| startMin / endMin | |
| kind | `free` \| `busy` |
| source | `manual` |

**Validation**: end > start; no overlap with other self-serve blocks same day; bookings display separately and are not deletable here.

**Matching**: only `kind: free` feeds `fitsAvailabilityWindow`.

---

## CallSheetDraft

| Field | Notes |
|---|---|
| functions | TimedFunction[] (from hire-calendar) |
| name / role / rate | filled on details step |
| status | `picking_times` \| `details` \| `ready` |

Abandoned on role switch.

---

## PrimaryModeSession

| Field | Notes |
|---|---|
| mode | `studio` \| `talent` \| `both` |
| updatedAt | ISO optional |

Persisted locally; switch updates and navigates.

---

## AttractionCue

| Field | Notes |
|---|---|
| kind | `next_shoot` \| `open_saturday` \| `freshness` |
| titleKey | i18n |
| bodyKey | optional |
| actionRoute | e.g. `/calendar`, `/hire-calendar` |

At most **one** cue rendered on a home screen.

---

## DayAgendaItem (presentation)

Union for selected day list:

| kind | Fields |
|---|---|
| free | start/end |
| busy | start/end |
| booking | start/end, studioDisplayName, role |

Sort by startMin ascending.

---

## Relationships

```text
Talent 1—* SelfServeBlock
Talent 1—* BookingBlock (from 003)
Studio session → CallSheetDraft (ephemeral)
User → PrimaryModeSession
Home → 0..1 AttractionCue
```
