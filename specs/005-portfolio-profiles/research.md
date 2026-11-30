# Research: Portfolio Profiles (Studio & Freelancer)

**Feature**: `005-portfolio-profiles` · **Date**: 2026-10-28

All product defaults were locked in [spec.md](./spec.md). This document records technical decisions for implementers.

---

## R1 — Dummy work media (no upload)

**Decision**: Ship a seeded list of placeholder work items (stable ids, thumbnail URLs, optional titles) for studio and talent portfolios. Page via `pageWorkItems(items, page, pageSize)` with default `pageSize = 12` (cap ≤ 20). No image picker, camera, or Supabase Storage upload in this feature.

**Rationale**: Spec FR-003 / FR-012 / US4; constitution §III (don’t block first paint on full portfolio downloads).

**Alternatives considered**: Real Storage upload now (scope creep); empty states only (fails SC-001 trust).

---

## R2 — Gear model

**Decision**: Domain type `GearInventory`:

```ts
{ bodies: string[]; lenses: string[]; lights: string[]; hasDrone: boolean; other: string[] }
```

Validate: trim strings, drop empties, max length per item (e.g. 64), max items per category (e.g. 20). Owner-only write; public view read-only chips.

**Rationale**: Matches product docs (`specs/04-roles-profiles-jobs.md`); testable without I/O; FR-004/005.

**Alternatives considered**: Free-text blob only (hard for lookbook filters later); nested SKU catalog (overkill for MVP).

---

## R3 — Social link allowlist & normalize

**Decision**: Pure `normalizeSocialLink(kind: 'instagram' | 'youtube', input: string)`:

- Accept full `https://` URLs **or** bare handles (`@name`, `name`, `channel/UC…`).
- Output canonical https URL on allowed hosts only:
  - Instagram: `instagram.com` / `www.instagram.com`
  - YouTube: `youtube.com`, `www.youtube.com`, `m.youtube.com`, `youtu.be`
- Reject everything else (`invalid_social_url`).
- Empty input → `undefined` (clear link).

**Rationale**: FR-006/008 phishing guard; domain-testable.

**Alternatives considered**: Store raw arbitrary URLs (unsafe); OAuth connect to IG/YT (far outside MVP).

---

## R4 — Open Instagram / YouTube (app then browser)

**Decision**: Mobile helper `openSocial(kind, httpsUrl)` using React Native `Linking`:

1. Try platform app URI when useful (e.g. Instagram `instagram://user?username=…` when username parseable; YouTube `vnd.youtube://` / channel path when parseable).
2. If `canOpenURL` is false or open fails, `Linking.openURL(httpsUrl)`.
3. On total failure, surface i18n error (`portfolio.socialOpenFailed`) — no crash.

Declare Android intent queries / Expo linking config as needed so `canOpenURL` works on newer Android.

**Rationale**: FR-007; matches user expectation “like other apps.”

**Alternatives considered**: WebView embed (heavy, ToS, out of scope); https-only always (weaker when apps installed but often still OK via OS).

---

## R5 — Persistence for gear + social

**Decision**: `PortfolioStore` (AsyncStorage JSON keyed by `userId`) behind a small port/adapter used by talent-profile save. Seed defaults for demo users (`t1`, etc.). Studio showcase identity can remain screen-local/dummy for this slice.

**Rationale**: Spec assumption “local/dev-friendly behind ports”; unblocks UI without migration.

**Alternatives considered**: Immediate Supabase migration (slower, not required for dummy era); memory-only (lost on reload during demo).

---

## R6 — Routes & public review

**Decision**:

| Surface | Route |
|---|---|
| Studio identity + entry | `studio-profile` |
| Studio dummy work grid | `studio-portfolio` (new) or section on profile |
| Talent edit (identity, gear, social) | `talent-profile` |
| Talent own work grid | `portfolio` |
| Public talent review | `talent-public?userId=` (new) |
| Entry from hire | `lookbook` / roster → `talent-public` |

Public route never shows edit fields or peer phone.

**Rationale**: FR-001/002/014; clear owner vs viewer.

**Alternatives considered**: Single portfolio route with mode flag (easy to leak edit controls).

---

## R7 — Design system pieces

**Decision**: Add `GearChips` and `SocialLinkRow` to `@frame-with-me/ui` (props carry labels/accessibility; screens pass `t()` strings). Work grid stays FlashList + `Image` (or thin `PortfolioThumb` if needed).

**Rationale**: Constitution §VI reusable UI.

**Alternatives considered**: One-off JSX per screen (rejected).

---

## R8 — Near-future media library

**Decision**: Document follow-on feature: native portfolio media CRUD (photos/videos/shorts/edits), freshness craft signal wiring, optional studio media. This plan ships at most a non-functional “coming soon” line (`portfolio.nativeMediaSoon`).

**Rationale**: US4 / SC-007.

**Alternatives considered**: Half-built picker (confuses users).

---

## Resolved clarifications

No open `NEEDS CLARIFICATION` items remain from Technical Context. Expo Go intent quirks are a **quickstart caveat**, not a product blocker (https fallback still satisfies SC-004).
