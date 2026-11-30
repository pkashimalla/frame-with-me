# Research: Logout and Re-login

**Feature**: `007-logout-relogin` · **Date**: 2026-10-29

## Decision 1 — Log out lives on Language / settings

- **Decision**: Add **Log out** to `apps/mobile/app/settings-lang.tsx`. Studio and talent homes already push `/settings-lang`.
- **Rationale**: Spec assumes settings/account path; avoids a second settings surface; findable from both roles with one implementation.
- **Alternatives considered**:
  - Log out only on profile screens — profiles are portfolio-focused; settings is the natural “account” chrome.
  - FAB / header Log out on every home — noisier; calendar home stays primary.

## Decision 2 — Confirm with system Alert

- **Decision**: Use React Native `Alert.alert` with Cancel + Log out (destructive) before calling `signOut`.
- **Rationale**: FR-009; no new design-system modal required for MVP; copy via `t()`.
- **Alternatives considered**: Custom modal component — heavier; defer unless Alert UX fails te/hi wrapping badly.

## Decision 3 — Clear session via AuthPort, then replace `/`

- **Decision**: `await getContainer().auth.signOut()` then `router.replace('/')` (prefer also clearing stack with Expo Router `dismissAll` / equivalent when available).
- **Rationale**: FR-002, FR-003, FR-005, FR-007. `DevAuthAdapter.signOut` already sets `session = null`. Index resets to language → OTP → role in component state.
- **Alternatives considered**:
  - `router.back()` only — leaves authenticated routes on stack (fails FR-005).
  - Navigate to a dedicated `/login` route — index already is the login entry; avoid duplicate screens.

## Decision 4 — Post-logout entry starts at language step

- **Decision**: Landing on `/` re-runs index steps from **language** (then auth OTP). Language preference in i18n instance may already be set; user can continue quickly.
- **Rationale**: Matches cold-start entry; user asked for OTP home; language step is one tap Continue if already chosen.
- **Alternatives considered**: Deep-link index with `?step=auth` — nice polish; optional later, not required for SC-002.

## Decision 5 — Settings back fallback for talent

- **Decision**: Stop assuming studio-only fallback. Prefer `router.canGoBack()`; else fallback from route param `from=talent|studio` or pathname history when opening settings.
- **Rationale**: Current `settings-lang` uses `useAppBack('/studio')` which can mis-route talent if stack is empty.
- **Alternatives considered**: Separate settings routes per role — unnecessary duplication.

## Decision 6 — No AuthPort interface change

- **Decision**: Keep existing `AuthPort.signOut(): Promise<void>`.
- **Rationale**: Already defined and implemented on `DevAuthAdapter`; future Supabase adapter must implement the same.
- **Alternatives considered**: New `LogoutUseCase` class — optional; direct port call from screen via container is consistent with current OTP screen pattern.

## Open items resolved

| Topic | Resolution |
|---|---|
| Where is Log out? | Settings-lang |
| Confirm? | Yes, Alert |
| Where after logout? | `/` index (OTP path) |
| Admin? | Out of scope |
| Persist session across restarts? | Dev adapter is in-memory; logout still required for in-session re-demo |

## References

- Spec: [spec.md](./spec.md)
- Port: `packages/domain/src/ports/AuthPort.ts`
- Entry: `apps/mobile/app/index.tsx`
- Adapter: `apps/mobile/src/data/DevAuthAdapter.ts`
