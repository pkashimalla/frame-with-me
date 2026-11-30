# Research: Dual-Path Hire and Favorites

**Feature**: `008-dual-path-hire-favorites` · **Date**: 2026-10-30

## Decision 1 — Third hire mode: Interest (not Instant)

- **Decision**: Interest-pool + studio pick is a distinct mode from Instant and Ranked.
- **Rationale**: Instant = first Accept wins (race). User wants compare-then-pick. Overloading Instant would break `001` machines and user trust.
- **Alternatives considered**: Instant with “studio confirm after first N accepts” — ambiguous; rejected.

## Decision 2 — Direct check ≈ named Ranked-of-one + chat

- **Decision**: DirectCheck is an explicit studio→one-talent request; Accept opens talk then deposit; Pass ends.
- **Rationale**: Matches “select by name, check, talk, lock.” Reuses deposit/chat rules; does not require full Ranked queue UI.
- **Alternatives considered**: Only WhatsApp deep link — fails in-app trust and audit; rejected for primary path.

## Decision 3 — Interest ≠ hire; calendar unlock until confirm

- **Decision**: InterestSignal never books/locks day; StudioPick advances one person to deposit_pending path; others get not_selected.
- **Rationale**: Spec FR-006; avoids double-booking from curiosity taps.
- **Alternatives considered**: Soft-hold on interest — complex fairness; defer.

## Decision 4 — Round 2 closes prior open interest

- **Decision**: Starting round 2 expires or not_selects remaining open interest from prior round, then opens new invite window.
- **Rationale**: Prevents stale “still interested?” ghosts and double picks.
- **Alternatives considered**: Keep multi-round interest open forever — confusing; rejected.

## Decision 5 — Two-way FavoriteLink; strip is date-scoped hint

- **Decision**: Separate directed edges (studio→talent, talent→studio). FavoritesStrip shows owner’s favorites with `DateAvailabilityHint` for selected date only.
- **Rationale**: Phone-favorites UX; mutual favorite not required for strip membership.
- **Alternatives considered**: Symmetric only if both favorite — too strict for MVP.

## Decision 6 — Plain labels; keep route ids

- **Decision**: User-facing Find crew / Favorites; routes may remain `/lookbook`, `/roster`.
- **Rationale**: Already partially applied in i18n; avoids churn of deep links.
- **Alternatives considered**: Rename routes — optional later.

## Decision 7 — Demo seed first; ports for notify

- **Decision**: Seed/local state for demo; NotificationPort for interest/direct/not-selected messages (wa.me/FCM adapters).
- **Rationale**: Constitution §IV; matches portfolio/calendar demo pattern.
- **Alternatives considered**: Full Supabase tables in same slice — larger than needed for UX validation.

## Open items resolved

| Topic | Resolution |
|---|---|
| Instant for careful pick? | No — Interest mode |
| Lock on interested? | No |
| Freelancer favorite studios? | Yes |
| Strip location | Selected date on studio/talent calendar-led surfaces + hire date when applicable |

## References

- Spec: [spec.md](./spec.md)
- Prior offer machines: `packages/domain/src/offers/*`
- MVP: `specs/001-mvp-android/spec.md` §8
