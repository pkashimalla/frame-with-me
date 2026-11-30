# Implementation Plan: Portfolio Profiles (Studio & Freelancer)

**Branch**: _(unspecified — feature dir `005-portfolio-profiles`)_ | **Date**: 2026-10-28 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/005-portfolio-profiles/spec.md`

## Summary

Ship **credible studio and freelancer portfolio surfaces** with **dummy work grids**, freelancer **gear** edit/save, and **Instagram / YouTube** links that hand off to the native apps (browser fallback). Keep in-app media upload out of scope. Domain owns gear + social URL validation; UI extends existing profile/portfolio/lookbook routes; persistence starts local/seeded behind a thin portfolio repository so Supabase sync can follow later.

## Technical Context

**Language/Version**: TypeScript 5.x · Expo SDK 52 · React Native 0.76 (Hermes)

**Primary Dependencies**: Expo Router, React Native `Linking`, `@frame-with-me/ui`, `@frame-with-me/domain`, i18next, FlashList; AsyncStorage (or existing session store) for gear + social drafts until backend

**Storage**: Seeded dummy `PortfolioWorkItem`s in-app; gear + social links persist locally via portfolio repository adapter (dev). No Supabase Storage upload migration in this feature

**Testing**: Jest unit tests for gear normalize/validate and social URL allowlist/normalize; manual quickstart for app handoff; customer-perspective on portfolio + gear edit

**Target Platform**: Android (emulator / Pixel / Expo Go)

**Project Type**: Mobile UX + domain — `apps/mobile` + `packages/ui` + `packages/domain`

**Performance Goals**: Work grid page size ≤ 20; thumbnail-only placeholders; no full-res media; first paint not blocked on “all work”

**Constraints**: en/te/hi via `t()`; no peer phone on public portfolio; social open only Instagram/YouTube; no admin tools on Android; cinema-set tokens; constitution list/pagination discipline

**Scale/Scope**: Studio showcase + talent own/public portfolio; gear editor; social fields + handoff helper; seed module; i18n keys; optional “coming soon” for native media (US4)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Plan evidence |
|---|---|---|
| §I Security & PII | PASS | No peer phone on portfolio; social URLs allowlisted; no secret logging |
| §II Memory / leaks | PASS | FlashList + page ≤ 20; no unbounded work fetch; no new long-lived listeners |
| §III Perceived speed | PASS | Dummy thumbs local/seeded; skeleton on first open if needed |
| §IV Notification ports | PASS | No new notification providers |
| §V Separation of concerns | PASS | Gear/social validation in domain; Linking adapter/helper outside JSX business rules |
| §VI Design system + i18n | PASS | Reuse Screen/Field/Button/Chip; new keys en/te/hi |
| §VII Testing | PASS | Domain unit tests for gear + social normalize |
| §VIII Spec-driven | PASS | This feature’s artifacts |
| §IX Customer-perspective | PASS | Required on studio showcase, talent portfolio, gear edit, social taps |
| §X Platform scope | PASS | Android only; admin moderation out of scope |

**Gate result**: PASS — no violations.

### Post–Phase 1 re-check

Contracts keep allowlisted social destinations, paged work grids, owner-only gear edit, and no upload pipeline. **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/005-portfolio-profiles/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── README.md
│   ├── portfolio-ui.md
│   ├── gear-edit.md
│   └── social-handoff.md
└── tasks.md             # via /speckit-tasks
```

### Source Code (touch points)

```text
packages/domain/src/profiles/
  TalentProfile.ts          # optional: extend or keep separate portfolio types
  GearInventory.ts          # NEW: types + validate/normalize gear
  SocialLinks.ts            # NEW: parse/allowlist Instagram & YouTube
  __tests__/GearInventory.test.ts
  __tests__/SocialLinks.test.ts
packages/domain/src/portfolio/
  PortfolioQuery.ts         # NEW: pageWorkItems(page, pageSize)
  dummyWork.ts              # NEW: seeded placeholder items (or under apps seed)
packages/ui/src/components/
  GearChips.tsx             # NEW: read-only gear badges
  SocialLinkRow.tsx         # NEW: Instagram / YouTube actions (labels via props)
apps/mobile/app/
  studio-profile.tsx        # showcase + entry to studio portfolio
  studio-portfolio.tsx      # NEW or compose: dummy work grid for studio
  talent-profile.tsx        # identity + gear + social edit + save
  portfolio.tsx             # talent work grid (own) — paged dummy
  talent-public.tsx         # NEW: public review view (from lookbook)
  lookbook.tsx              # navigate to talent-public with userId
apps/mobile/src/
  data/portfolioSeed.ts     # dummy studio/talent portfolios
  portfolio/openSocial.ts   # Linking: app URL then https fallback
  portfolio/PortfolioStore.ts  # AsyncStorage adapter for gear + social
  i18n/locales/en|te|hi.json
```

**Structure Decision**: Extend existing mobile + domain packages; no new app. Public talent review is a dedicated route so lookbook can deep-link without exposing edit controls.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Delivery approach (by story)

| Story | Delivery |
|---|---|
| **US1** Dummy portfolios | Seed module + studio-portfolio + talent portfolio FlashList page ≤ 20; lookbook → public view |
| **US2** Gear | Domain `GearInventory` + talent-profile editor + `GearChips` on public view; PortfolioStore save |
| **US3** Social handoff | Domain `SocialLinks` allowlist + fields on edit + `openSocial` Linking helper + `SocialLinkRow` |
| **US4** Boundary | No upload UI (or single “coming soon” string); follow-on noted in Out of Scope / research |

## Phased work

| Phase | Outcome |
|---|---|
| U0 | Domain gear + social + pageWorkItems + i18n keys + seed |
| U1 | Studio + talent dummy portfolio screens (paged) |
| U2 | Gear edit/save + public read-only |
| U3 | Social fields + native app / browser handoff |
| U4 | Lookbook → public portfolio; customer + security gates |

## Risks

| Risk | Mitigation |
|---|---|
| Expo Go may not open all Instagram/YouTube intents | Prefer https URLs that OS routes to app; document emulator caveat in quickstart |
| AsyncStorage-only gear lost on reinstall | Accept for demo; port shape ready for Supabase later |
| Dummy thumbs feel “fake” | Use consistent cinema-set placeholders; enough items to fill grid |
| Scope creep into upload | US4 / Out of Scope; refuse media picker tasks in this feature |
