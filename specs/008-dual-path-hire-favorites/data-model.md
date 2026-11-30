# Data Model: Dual-Path Hire and Favorites

**Feature**: `008-dual-path-hire-favorites` · **Date**: 2026-10-30

## Entities

### FavoriteLink

| Field | Meaning |
|---|---|
| `id` | Stable id |
| `ownerUserId` | Who favorited |
| `ownerRole` | `studio` \| `talent` |
| `targetUserId` | Favorited counterpart |
| `createdAt` | When saved |

**Rules**: Unique (owner, target); owner can remove; lists paginated by owner.

### DirectCheck

| Field | Meaning |
|---|---|
| `id` | Stable id |
| `jobId` | Job / hire draft context |
| `studioUserId` | Sender |
| `talentUserId` | Named freelancer |
| `date` | Primary shoot date (YYYY-MM-DD) |
| `roleLabel` | Role needed (plain) |
| `status` | `pending` \| `accepted` \| `passed` \| `expired` \| `withdrawn` |

**Transitions**:

```text
pending --accept--> accepted --> (talk) --> deposit path
pending --pass|expire|withdraw--> terminal
```

### InterestSignal

| Field | Meaning |
|---|---|
| `id` | Stable id |
| `jobId` | Job |
| `round` | Interest round number (≥1) |
| `talentUserId` | Freelancer |
| `status` | `interested` \| `picked` \| `not_selected` \| `withdrawn` |

### InterestRound

| Field | Meaning |
|---|---|
| `jobId` | Job |
| `round` | Current round |
| `status` | `open` \| `closed` \| `picked` |

**Rules**: At most one `picked` InterestSignal per job success path; starting round+1 closes prior `open` round and marks leftover `interested` → `not_selected`.

### StudioPick

| Field | Meaning |
|---|---|
| `jobId` | Job |
| `source` | `interest` \| `direct` |
| `talentUserId` | Chosen person |
| `interestSignalId` / `directCheckId` | Optional link |

### DateAvailabilityHint

| Field | Meaning |
|---|---|
| `userId` | Person checked |
| `date` | YYYY-MM-DD |
| `mark` | `free` \| `busy` \| `booked` \| `unknown` (plain labels in UI) |

Derived from existing day marks / blocks where possible—not a separate booking.

## Relationships

```text
Job --has--> InterestRound* --has--> InterestSignal*
Job --has--> DirectCheck*
StudioPick --chooses--> Talent (one)
User --owns--> FavoriteLink* --> TargetUser
FavoritesStrip --queries--> FavoriteLink + DateAvailabilityHint(selectedDate)
```

## Validation

- Interest never sets calendar booked/locked
- Direct `accepted` alone does not set job `confirmed` (deposit still required)
- No peer phone on these entities’ UI projections
- Page size default (e.g. 20) for list queries
