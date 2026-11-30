# Implementation Plan: Dual-Path Hire and Favorites

**Branch**: _(unspecified — feature dir `008-dual-path-hire-favorites`)_ | **Date**: 2026-10-30 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/008-dual-path-hire-favorites/spec.md`  
**User ask**: Interest pool + studio pick (+ round 2); direct name-check → talk → lock; two-way favorites; date Favorites strip; plain Find crew / Favorites labels

## Summary

Ship **two hire paths** on Android: (A) freelancers mark **Interested**, studio reviews and **picks one** (or **round 2**); (B) studio **direct-checks** a named freelancer, on Accept they **talk** then deposit-lock. Add **two-way Favorites** and a bottom **Favorites strip** on a selected date for quick free/busy/booked checks. Keep Instant race out of the interest path. Reuse Find crew / Favorites screens (former lookbook/roster routes); plain i18n already partially applied.

## Technical Context

**Language/Version**: TypeScript 5.x · Expo SDK 52 · React Native 0.76 (Hermes)

**Primary Dependencies**: Expo Router, `@frame-with-me/domain` (extend offer machines / new interest+direct helpers), `@frame-with-me/ui`, i18next, FlashList, existing NotificationPort adapters

**Storage**: Seeded demo stores for favorites, interest rounds, direct checks (AsyncStorage or in-memory seed pattern like portfolio/calendar); no mandatory new Supabase migration for demo slice—document port shapes for later backend

**Testing**: Jest for pure interest/direct/favorite domain reducers; manual quickstart; customer-perspective on both hire paths + strip

**Target Platform**: Android (emulator / Expo Go)

**Project Type**: Mobile UX + domain — `apps/mobile`, `packages/domain`, `packages/ui`

**Performance Goals**: Paginated Find crew / Interested / Favorites; strip loads only selected-date hints for visible favorites (cap list)

**Constraints**: Asia/Kolkata dates; en/te/hi `t()`; ≥44 targets; no peer phone on lists/strip; notifications via ports; green = Accepted/Booked only; constitution list discipline; Android only

**Scale/Scope**: Domain state for DirectCheck + InterestRound + FavoriteLink; studio Interested UI; freelancer interest CTA; Favorites strip component; i18n polish

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Plan evidence |
|---|---|---|
| §I Security & PII | PASS | No phones on Find crew / Interested / strip; reveal rules unchanged |
| §II Memory / leaks | PASS | Paginated lists; strip bounded; clear timers on offer windows if used |
| §III Perceived speed | PASS | Seeded demo; skeletons on lists; date-hint on demand |
| §IV Notification ports | PASS | Interest / not-selected / direct check via NotificationPort |
| §V Separation of concerns | PASS | Reducers/use-cases in domain; UI via container |
| §VI Design system + i18n | PASS | FavoritesStrip + lists in ui; Find crew / Favorites plain labels |
| §VII Testing | PASS | Domain unit tests for interest pick / direct check / favorites |
| §VIII Spec-driven | PASS | This feature owns new hire paths vs Instant race |
| §IX Customer-perspective | PASS | Required on direct check, interest pick, strip |
| §X Platform scope | PASS | Mobile only; admin excluded |

**Gate result**: PASS — no violations.

### Post–Phase 1 re-check

Contracts lock interest ≠ hire; direct Accept ≠ deposit confirm; strip is availability hint only. **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/008-dual-path-hire-favorites/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── README.md
│   ├── hire-paths.md
│   ├── favorites-strip.md
│   └── plain-labels.md
└── tasks.md             # via /speckit-tasks
```

### Source Code (touch points)

```text
packages/domain/src/
  favorites/          # FavoriteLink add/remove; list by owner
  hire/
    directCheck.ts    # DirectCheck state machine helpers
    interestRound.ts  # InterestSignal + round + studio pick
  calendar/           # reuse day marks for DateAvailabilityHint
packages/ui/src/components/
  FavoritesStrip.tsx  # bottom strip; tap → availability
apps/mobile/app/
  lookbook.tsx        # Find crew surface (labels)
  roster.tsx          # Favorites surface + two-way entries
  hire-calendar.tsx / hire.tsx  # entry to direct vs interest
  interested.tsx      # NEW: studio Interested list + pick / round 2
  offers.tsx          # freelancer: interest + direct-check actions
  studio.tsx / talent.tsx / calendar.tsx  # mount FavoritesStrip on selected date
apps/mobile/src/
  data/*Seed.ts       # favorites, interest, direct-check seeds
  i18n/locales/en|te|hi.json
```

**Structure Decision**: Extend domain offer/hire helpers rather than overloading Instant. Keep route paths `/lookbook` `/roster` with plain titles.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Delivery approach (by story)

| Story | Delivery |
|---|---|
| **US1** Direct check | Domain DirectCheck + UI send/accept + chat/deposit handoff |
| **US2** Interest pool | InterestRound + Interested screen + pick / round 2 + not-selected |
| **US3** Favorites + strip | Two-way FavoriteLink + FavoritesStrip on date + Find crew/Favorites labels |

## Phased work

| Phase | Outcome |
|---|---|
| U0 | Domain favorites + direct + interest reducers + tests; i18n keys |
| U1 | Direct check end-to-end (demo) |
| U2 | Interest list + pick + round 2 |
| U3 | Favorites strip on calendar homes / hire date |
| U4 | Quickstart + customer + security gates |

## Risks

| Risk | Mitigation |
|---|---|
| Confusing Instant vs Interest | Hide Instant from interest CTA; copy: Interested ≠ hired |
| Calendar soft-lock on interest | FR-006: never lock on interest; only after confirm rules |
| Strip clutter on home | Cap visible favorites; “see all” to Favorites screen |
| Overlap with Ranked | Ranked remains queue-order offers; Direct = queue of one; Interest = new mode |
