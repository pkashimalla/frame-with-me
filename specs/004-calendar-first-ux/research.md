# Research: Calendar-First Creative UX

**Feature**: `004-calendar-first-ux` · **Date**: 2026-10-28

Product defaults locked in [spec.md](./spec.md). Technical decisions below.

---

## R1 — Month calendar implementation

**Decision**: Custom `MonthCalendar` in `@frame-with-me/ui` (cinema-set tokens)—not a heavy third-party calendar SDK. Days show optional dots: free / busy / booked. Selected day drives agenda below.

**Rationale**: Full control over i18n, hit targets, dark gel aesthetic; avoid dependency bloat on Expo Go.

**Alternatives considered**: `react-native-calendars` (theming/i18n friction); week-strip-only (rejected by product).

---

## R2 — Time entry UX

**Decision**: Shared `TimeRangeFields` with HH:MM text fields (same pattern as current studio hire) plus validate via domain (`endMin > startMin`). Optional later: wheel picker—out of v1.

**Rationale**: Symmetric with studio; fast to ship; testable.

**Alternatives considered**: Drag-on-timeline (higher UX, higher cost); 30-min chip grid (clutter on small screens).

---

## R3 — Self-serve free vs busy

**Decision**: Extend availability model: free windows remain `AvailabilityWindow`; busy self-blocks stored as windows with `kind: 'free' | 'busy'` **or** separate `SelfBusyBlock` list. Prefer adding `kind` to window DTO for UI; matching/offers only use `free` windows (`fitsAvailabilityWindow`). Busy is display + soft block for user planning; Accept still uses 003 ConflictCheck against booking blocks.

**Rationale**: Spec: refuse overlapping self-serve free/busy on same interval; bookings read-only.

**Alternatives considered**: Busy = delete free only (too weak); busy as fake BookingBlock (pollutes conflict).

---

## R4 — Calendar-first hire navigation

**Decision**: Route ` /hire-calendar` as first screen from New call sheet. Collect `TimedFunction[]` in component state → navigate to `/hire` (details) with params JSON → then lookbook. Back from details returns to hire-calendar with params restored when possible.

**Rationale**: Clear mental model; keeps existing hire validation.

**Alternatives considered**: Single scrolling screen with calendar on top (long; weaker “first step” story).

---

## R5 — Role persistence & switch

**Decision**: Persist `PrimaryMode` in AsyncStorage (`fwm.primaryMode`). Onboarding writes it; homes read it. Switcher sets mode and `router.replace('/studio'|'/talent')`. On switch: discard in-memory hire draft (nav reset).

**Rationale**: Spec FR-006; recovers from wrong role without re-OTP.

**Alternatives considered**: Mode only in memory (lost on kill); force re-auth (hostile).

---

## R6 — Attraction without toys

**Decision**: One `AttractionStrip` max on home (next shoot / open Saturday). Copy via i18n. No scores as hero. Lookbook craft marks stay secondary (003).

**Rationale**: Constitution §IX; user ask for creative attraction without gamification.

**Alternatives considered**: Multi-card promo carousel (clutter); XP (rejected).

---

## R7 — Month math / timezone

**Decision**: Build month grids with `YYYY-MM-DD` + Asia/Kolkata noon anchors (same pattern as 003 dayboardSeed). Pure helper `buildMonthCells(year, month)` in domain or ui util with unit tests if in domain.

**Rationale**: Avoid DST edge issues in India (no DST).

---

## Resolved clarifications

No open `NEEDS CLARIFICATION` — defaults locked at specify time.
