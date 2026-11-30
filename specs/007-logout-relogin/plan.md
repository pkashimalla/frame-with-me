# Implementation Plan: Logout and Re-login

**Branch**: _(unspecified — feature dir `007-logout-relogin`)_ | **Date**: 2026-10-29 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/007-logout-relogin/spec.md`  
**User ask**: No logout; once logged in cannot return to OTP login home

## Summary

Add a plain-language **Log out** on the existing Language/settings screen (reachable from studio and talent homes), confirm before clearing session via `AuthPort.signOut()`, then **replace** navigation to `/` (index entry: language → OTP → role) so Android Back cannot restore a live role-home session. Wire i18n en/te/hi; fix settings back-fallback so talent is not forced to studio; keep admin web untouched.

## Technical Context

**Language/Version**: TypeScript 5.x · Expo SDK 52 · React Native 0.76 (Hermes)

**Primary Dependencies**: Expo Router, `@frame-with-me/domain` (`AuthPort`), `@frame-with-me/ui`, i18next, React Native `Alert` for confirm

**Storage**: In-memory `DevAuthAdapter` session today; `signOut()` already nulls session. No new persistence. Future Supabase Auth adapter must implement same port method.

**Testing**: Manual quickstart (logout cancel / confirm / OTP again); optional thin unit test only if a pure helper is extracted (not required). Customer-perspective + security-memory gates.

**Target Platform**: Android (emulator / Expo Go)

**Project Type**: Mobile UX — `apps/mobile` (+ existing domain `AuthPort`)

**Performance Goals**: Logout → login entry feels instant (&lt;1s local); no network required for demo adapter

**Constraints**: Asia/Kolkata product; en/te/hi `t()`; ≥44 hit targets; no OTP/phone/token in logs or toasts; auth only via port/adapter; Android only (constitution §X)

**Scale/Scope**: One settings screen + nav reset + i18n; both role homes already link to settings

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Gate | Status | Plan evidence |
|---|---|---|
| §I Security & PII | PASS | `signOut` via AuthPort; no OTP/phone in logout UI messages; no console of secrets |
| §II Memory / leaks | PASS | No new listeners/intervals; session cleared; replace to `/` avoids orphan authenticated stack |
| §III Perceived speed | PASS | Local session clear + router replace |
| §IV Notification ports | PASS | Untouched |
| §V Separation of concerns | PASS | UI calls container `auth.signOut()`; no Supabase in screens |
| §VI Design system + i18n | PASS | `Button` + `Alert` copy via `t()`; plain Log out |
| §VII Testing | PASS | Quickstart scenarios; customer gate; adapter already has `signOut` |
| §VIII Spec-driven | PASS | This plan + upcoming tasks |
| §IX Customer-perspective | PASS | Required on settings logout path from both homes |
| §X Platform scope | PASS | Mobile only; admin excluded (FR-010) |

**Gate result**: PASS — no violations.

### Post–Phase 1 re-check

Contracts lock confirm → signOut → replace `/`; Back must not restore authenticated home. **PASS**.

## Project Structure

### Documentation (this feature)

```text
specs/007-logout-relogin/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── README.md
│   ├── logout-entry.md
│   └── logout-labels.md
└── tasks.md             # via /speckit-tasks
```

### Source Code (touch points)

```text
packages/domain/src/ports/AuthPort.ts     # already has signOut — no API change expected
apps/mobile/src/data/DevAuthAdapter.ts    # verify signOut clears session (already)
apps/mobile/src/di/container.ts           # auth adapter (unchanged wiring)
apps/mobile/app/settings-lang.tsx         # Log out + confirm + signOut + replace '/'
apps/mobile/app/index.tsx                 # login entry after replace (language→OTP→role)
apps/mobile/app/studio.tsx                # ensure settings path label clear (link exists)
apps/mobile/app/talent.tsx                # ensure settings path label clear (link exists)
apps/mobile/src/i18n/locales/en|te|hi.json
apps/mobile/src/navigation/useAppBack.ts  # optional: pass-through from settings only
```

**Structure Decision**: Extend existing mobile app + AuthPort. No new packages. Prefer settings-lang as single Log out surface (both homes already navigate there).

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |

## Delivery approach (by story)

| Story | Delivery |
|---|---|
| **US1** Find Log out | Button on `settings-lang`; homes keep Language/settings entry |
| **US2** OTP again | `signOut` + `router.replace('/')`; dismiss stack if Expo API available |
| **US3** Confirm | `Alert.alert` with Cancel / Log out before `signOut` |

## Phased work

| Phase | Outcome |
|---|---|
| U0 | i18n keys + settings Log out UI + confirm |
| U1 | AuthPort.signOut + navigate replace to index; fix settings back fallback for talent |
| U2 | Quickstart + customer + security gates; AGENTS pointer |

## Risks

| Risk | Mitigation |
|---|---|
| `router.push` then back restores role home while “logged out” | Always `replace('/')` (and dismissAll when supported); never only `back()` |
| Settings back hardcoded to `/studio` | Use `useAppBack` with role from route params or `canGoBack` first (already) + correct fallback |
| UI-only “logout” without signOut | Contract: call AuthPort before navigate |
| User cannot find settings | Confirm both homes expose Language/settings; plain title |
