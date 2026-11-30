# Research: Unified Crew Network

**Feature**: `010-unified-crew-network` · **Date**: 2026-10-31

## R1 — Single home vs keep studio/talent screens

**Decision**: Canonical **`/home`** calendar shell with Hire help + Find work; `/studio` and `/talent` become immediate redirects (or replace) to `/home`.

**Rationale**: Spec requires one account with both verbs. Dual full homes will diverge (already partly true). One composition matches 009 shell and customer clarity.

**Alternatives considered**:
- Keep both homes and unlock hire on talent / offers on studio — rejected (double maintenance, confusing chrome).
- Mode toggle “Hiring / Working” that swaps entire IA — rejected (recreates role gate).

## R2 — What replaces RoleSelectScreen

**Decision**: After OTP, go to **`/home`**. Optional **profile flavor** step (Studio brand / Solo / skip) may appear once; never blocks hire or work. Legacy `PrimaryMode` values map: `studio`→flavor studioBrand, `talent`→solo, `both`→unset or studioBrand; all land on `/home`.

**Rationale**: FR-010 forbids forever-role picker; FR-003 flavor is display-only.

**Alternatives considered**:
- Keep three-button role screen but route all to home — weak (still teaches false dichotomy).
- Remove onboarding choice entirely with no flavor — acceptable MVP; flavor can live only on profile edit.

## R3 — Find work surface (no public job board)

**Decision**: **Find work** opens **Offers** (and empty-state guidance to mark free days on calendar). No Uber-style open board in 010.

**Rationale**: FR-013 + prior dual-path hire; liquidity and trust via invite/favorites/ranked first.

**Alternatives considered**:
- Public “open needs” list — deferred; high noise, out of preferred discovery model.

## R4 — Job-scoped hirer / worker

**Decision**: Domain helpers: every job/booking carries `hirerUserId` + `workerUserId` (or workers list later). `assertNotSelfAccept(hirerId, actorId)`. Deposit flow reads hirer only. UI labels via i18n (`job.hirer`, `job.worker`).

**Rationale**: FR-004, FR-005, FR-009; money and calendar rules need an explicit party model.

**Alternatives considered**:
- Infer hirer from “account was studio mode” — rejected (breaks freelancer-hires-freelancer).
- Separate UserType enum forever — rejected by product decision.

## R5 — Calendar busy rules

**Decision**: Posting a ShootNeed does **not** mark hirer busy. Worker becomes busy on **confirmed** booking (existing rule). Hirer’s own free/busy remains manually managed unless they are worker on another job.

**Rationale**: FR-008; matches set-life (producer still shoots other days).

## R6 — Constitution product line

**Decision**: Do **not** block 010 on constitution rewrite. Add optional polish task to amend constitution one-liner to “photography/videography crew network (hire and get hired)” after implement.

**Rationale**: Behavior change is spec-driven; constitution amendment is governance hygiene.

## R7 — Associations / elections

**Decision**: Explicit non-goals; no modules, routes, or i18n stubs that imply shipping them in 010.

**Rationale**: Spec FR-012 / out of scope; avoid premature surface area.

## R8 — Literacy / WoM ideas after unification

**Decision**: Rank five layman-facing ideas; **spike next**: (1) **Izzat share** as **going / on-set clip / program complete** (never money), (2) **Bol ke bharo** voice draft on Hire help. Defer reel lookbook, picture dayboard, always-on Set buddy. Detail in [product-spikes.md](./product-spikes.md); User Story 4 in spec is P3 follow-on only.

**Rationale**: Target crews are WhatsApp-native and form-averse. They already Status “Chennai program”, mid-shoot clips, and wrap — not ₹ or deposit. Voice removes English-form friction on hire. Full AI agents stay behind ports and must not block 010 P1–P2.

**Alternatives considered**:
- Share after deposit / “money locked” pride card — **rejected** (India Status culture: people avoid money talk on Status).
- Lead with Set buddy overlay — rejected (high effort before any viral loop).
- Lead with Reel lookbook — strong engagement, but weaker cold referral than Status share; park as #3.
