# Implementation Plan: Unified Crew Network

**Branch**: _(unspecified — feature dir `010-unified-crew-network`)_ | **Date**: 2026-10-31 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/010-unified-crew-network/spec.md`  
**User ask**: Plan the tasks — one photography vertical; anyone posts / anyone picks; drop hard Studio vs Freelancer gate; job-scoped hirer/worker; optional flavor; Hire help + Find work on calendar home

## Summary

Unify the mobile product into **one crew network**: every signed-in photographer can **Hire help** and **Find work** on the same account. Replace the blocking Studio/Freelancer/Both picker with optional **profile flavor** (Studio brand / Solo). Introduce **job-scoped hirer vs worker** in domain + booking/deposit UI copy. Collapse dual homes (`studio.tsx` / `talent.tsx`) into a **single calendar-led home** (shell from 009) with both verbs; keep Find crew, Favorites, dual-path hire, offers, deposit. Map legacy modes without re-registration. Associations/elections stay out of scope. Literacy/WoM follow-ons (**izzat share** = going/on-set/wrap, never ₹ on Status; **voice hire**) are ranked in [product-spikes.md](./product-spikes.md) — not required to close 010 P1–P2.

## Technical Context

**Language/Version**: TypeScript 5.x · Expo SDK 52 · React Native 0.76 (Hermes)

**Primary Dependencies**: Expo Router, `@frame-with-me/domain` (role/flavor + job-party helpers), `@frame-with-me/ui` (shell reuse), i18next, existing hire/favorites/offer/deposit flows, AuthPort

**Storage**: Demo/session: persist optional `ProfileFlavor` + unified home preference (AsyncStorage pattern like portfolio); booking/job party fields on existing seed/domain objects; no mandatory new backend migration for demo slice — document shapes for later RLS

**Testing**: Jest for domain (`mapLegacyPrimaryMode`, `assertNotSelfHire`, `resolveJobParties`, deposit-payer = hirer); manual quickstart A–D; customer-perspective on hire-first and work-first personas

**Target Platform**: Android (emulator / Expo Go)

**Project Type**: Mobile UX + domain — `apps/mobile`, `packages/domain`, light `@frame-with-me/ui` if shared party labels needed

**Performance Goals**: Single home mount; no dual full calendars; paginated Find crew / offers unchanged

**Constraints**: en/te/hi `t()`; ≥44 targets; no peer phones on lists; deposit via PaymentPort; notifications via NotificationPort; green = Accepted/Booked only; trusted hire paths preferred; Android only; constitution list discipline

**Scale/Scope**: Onboarding change; one home screen; job-party domain + i18n; wire Hire help / Find work; legacy redirects from `/studio` `/talent`; profile flavor on profile screens; deposit payer check

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Plan evidence |
|---|---|---|
| §I Security & PII | PASS | No new phone reveal; self-hire blocked; deposit still hirer-only |
| §II Memory / leaks | PASS | No new intervals; reuse shell/subscribe patterns with cleanup |
| §III Perceived speed | PASS | One home; seeded demo; no full-network fetch |
| §IV Notification ports | PASS | Offer/hire events stay on NotificationPort |
| §V Separation of concerns | PASS | Job-party rules in domain; UI composes |
| §VI Design system + i18n | PASS | Shell + craft labels; new keys en/te/hi |
| §VII Testing | PASS | Domain unit tests for parties / legacy map / self-hire |
| §VIII Spec-driven | PASS | 010 owns unification; prior hire specs remain |
| §IX Customer-perspective | PASS | Required for hire-first and work-first on same home |
| §X Platform scope | PASS | Mobile; admin excluded; no Uber broadcast default |

**Gate result**: PASS — no violations.

### Post–Phase 1 re-check

Contracts lock: unified home verbs, job parties, flavor non-gating, legacy map, no associations. **PASS**.

**Note**: Constitution product one-liner still says “studios with freelance crew.” Behavior changes in 010; optional constitution amendment is a follow-on doc task (not a gate failure).

## Project Structure

### Documentation (this feature)

```text
specs/010-unified-crew-network/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── README.md
│   ├── onboarding-home.md
│   ├── job-parties.md
│   └── profile-flavor.md
└── tasks.md             # via /speckit-tasks
```

### Source Code (touch points)

```text
packages/domain/src/
  auth/          # evolve RoleSelection → flavor + legacy map; PrimaryMode compat
  jobs/ or hire/ # resolveJobParties, assertNotSelfAccept, hirerPaysDeposit
  types          # ProfileFlavor, JobPartyRole
apps/mobile/app/
  index.tsx              # skip blocking role fork → home (+ optional flavor step)
  home.tsx               # NEW canonical calendar home (Hire help + Find work)
  studio.tsx / talent.tsx # redirect/replace → /home (compat)
  studio-profile.tsx / talent-profile.tsx  # flavor picker; or merge profile later
  offers.tsx, hire-calendar.tsx, deposit.tsx  # hirer/worker copy + payer guard
apps/mobile/src/
  shell/tabConfig.ts     # unified primary tabs for one home
  i18n/locales/en|te|hi.json
  screens/RoleSelectScreen.tsx  # replace or repurpose as FlavorSelectScreen
```

**Structure Decision**: Prefer **one `/home`** route as canonical; keep `/studio` and `/talent` as thin redirects for deep links and muscle memory. Domain owns party/flavor rules; screens stay thin. Do not build association/voting modules.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Delivery approach (by story)

| Story | Delivery |
|---|---|
| **US1** One network | Onboarding → home; both Hire help + Find work; legacy map |
| **US2** Job parties | Domain helpers + booking/deposit UI; self-hire block; post≠busy |
| **US3** Home verbs | Calendar home CTAs + tab/shell labels; Find work → offers/availability |

## Phased work

| Phase | Outcome |
|---|---|
| U0 | Domain: flavor, legacy map, job parties, self-hire, deposit payer |
| U1 | Onboarding + `/home` with calendar + Hire help + Find work |
| U2 | Redirects, profile flavor, deposit/booking copy |
| U3 | Quickstart + customer + security gates; optional constitution note |

## Risks

| Risk | Mitigation |
|---|---|
| Users miss “talent-only” mental model | Find work CTA + offers empty state teaching free days |
| Dual routes drift | Canonical `/home`; studio/talent replace immediately |
| Deposit charged to wrong party | Domain `hirerUserId` required before checkout |
| Scope creep into job board / associations | Explicit out of scope in contracts |

---

## Implemented (code)

**Status**: Shipped (demo). See [`../IMPLEMENTATION.md`](../IMPLEMENTATION.md) and [`../../docs/mobile-architecture.md`](../../docs/mobile-architecture.md).

| Concern | Code |
|---|---|
| Canonical home | `apps/mobile/app/home.tsx` — calendar + Hire help + Find work |
| Legacy redirects | `studio.tsx` / `talent.tsx` → `/home` |
| Flavor (optional) | `FlavorSelectScreen` / profile — **display only**, no capability gate |
| Job parties | `packages/domain` — `resolveJobParties`, `assertNotSelfAccept`, deposit payer = hirer |
| Shell tabs | Evolved by 013 — Home · Calendar · Offers · More |

**Control flow**: onboarding → `/home` → Hire help (`/hire-calendar`…) **or** Find work (`/offers`). Same account does both. Associations / elections still out of scope.
