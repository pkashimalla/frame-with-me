# Research: Creative Dayboard & Craft Engagement

**Feature**: `003-creative-dayboard` · **Date**: 2026-10-28

All product defaults were locked in [spec.md](./spec.md). This document records technical decisions for implementers.

---

## R1 — Interval representation

**Decision**: Store times as integer minutes from local midnight (`startMin`, `endMin`) in `0…1440` range, with `endMin > startMin`. Dates as `YYYY-MM-DD`. Display formatting uses Asia/Kolkata labels in UI only.

**Rationale**: Avoids floating Date TZ bugs on device; matches wedding “Haldi 6–10am” mental model; easy overlap math.

**Alternatives considered**: ISO datetime strings (TZ footguns on RN); Date objects in domain (harder to unit test / serialize).

---

## R2 — Conflict + travel buffer

**Decision**: Pure `checkConflict({ candidate, existing, bufferMinutes })` returns `ok | overlap | buffer_violation`. Buffer default **90**. Two blocks conflict if intervals overlap **or** the gap between them (either order) is `< bufferMinutes`. Touching endpoints with gap 0 = conflict when buffer > 0.

**Rationale**: Spec SC-002; Hyderabad traffic; testable without I/O.

**Alternatives considered**: Buffer only after booking (too late for Accept UX); geographic distance buffer (out of scope).

---

## R3 — Legacy Open/Busy migration

**Decision**: Interpret `status: open` as one window `06:00–22:00` (`startMin=360`, `endMin=1320`); `busy`/`blocked` as **no** free windows that day. Booking confirm no longer sets whole-day Busy; it appends a `BookingBlock` and conflict uses blocks + buffer.

**Rationale**: FR-012; keeps existing seeded calendars usable.

**Alternatives considered**: Force all users to re-enter windows (bad UX); keep dual systems forever (drift).

---

## R4 — Timed call sheet functions

**Decision**: Extend `functionDates` entries to `{ label, date, startMin, endMin }` with validation `endMin > startMin`. UI may collect start + duration minutes and convert to `endMin`. Offer matching: talent available if some free window fully covers `[startMin, endMin]` and no booking conflict on that interval.

**Rationale**: FR-005 / US2; Haldi vs Reception same date.

**Alternatives considered**: Separate “events” table only (heavier); date-only + optional notes (fails multi-book).

---

## R5 — Soft max 3 blocks/day

**Decision**: When Accept or studio assignment would create a **4th** paid/held block that day, UI shows localized warning; user may continue if ConflictCheck is `ok`. Domain does **not** hard-fail on count alone.

**Rationale**: FR-011; creatives sometimes stack short gigs.

**Alternatives considered**: Hard cap 3 (too rigid); no warning (fatigue risk).

---

## R6 — Craft signals (anti-gamification)

**Decision**: Pure helpers compute:
- **Slate Score** 0–100 from weights: completed jobs (+), on-time accepts (+), no-shows (−), avg rating (+). Present as discreet mark or band (Good / Strong / Elite) on LookCard secondary row.
- **Streak**: consecutive calendar weeks with ≥1 completed booking.
- **Freshness**: days since last portfolio upload (lower = fresher).
- **Worked-with**: studio-local preference boost in roster sort only.

No XP, no public leaderboard, no phones.

**Rationale**: FR-007/008; customer-perspective.

**Alternatives considered**: XP + badges (rejected by spec); Elo-style global rank (PII/competition risk).

### Slate Score v1 weights (plan lock)

| Signal | Weight |
|---|---|
| Completed jobs (capped contribution) | +40 max |
| On-time accept rate | +25 max |
| Rating avg mapped 1–5 → 0–25 | +25 max |
| No-show count | −15 each, floor 0 |

Exact formulas in domain tests; UI never invents scores.

---

## R7 — Dayboard UI pattern

**Decision**: Talent `calendar` route becomes Dayboard: horizontal **week strip** + vertical **agenda** for selected day (FlashList if many blocks). Free-window editor on same screen or sheet. Studio: job detail/dayboard list of timed functions. Reuse `AppHeader` Back, `EmptyState`, `ErrorBanner` from 002.

**Rationale**: Teams-like familiarity; constitution design system.

**Alternatives considered**: Full month grid only (poor for hour blocks); third-party calendar SDK (heavy, i18n/TZ risk).

---

## R8 — Persistence for demo vs later

**Decision**: MVP implement with in-memory/seeded state in mobile (same pattern as current lookbook seeds) plus domain pure functions. Document intended tables in data-model for 001 converge later. Do not block UI on Supabase migrations.

**Rationale**: Spec allows seeded demo; user wants 003 implemented locally first.

**Alternatives considered**: Full Supabase schema first (slows demo); dual-write (premature).

---

## Resolved clarifications

No open `NEEDS CLARIFICATION` items — product defaults were locked at specify time.
