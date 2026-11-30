# Data Model: Logout and Re-login

**Feature**: `007-logout-relogin` · **Date**: 2026-10-29

## Entities

### AuthSession

| Field | Meaning |
|---|---|
| `userId` | Present when signed in after successful OTP verify |
| _(absent)_ | Signed out — `getSession()` returns `null` |

**Rules**:

- Created/updated only by successful `verifyOtp`
- Cleared only by `signOut` (or process death for in-memory demo adapter)
- UI MUST treat `getSession() === null` as signed out (navigation reset is still required so role homes are not shown)

### LogoutAction

Logical user intent (not a persisted row):

| Field | Meaning |
|---|---|
| `confirmed` | User accepted confirm dialog |
| `cancelled` | User dismissed confirm — session unchanged |

**Transitions**:

```text
SignedIn --tap Log out--> ConfirmPending
ConfirmPending --Cancel--> SignedIn
ConfirmPending --Confirm--> signOut() --> SignedOut --> show LoginEntry (/)
```

### LoginEntry

Product surface after logout (not a DB entity):

| Step | Purpose |
|---|---|
| Language (optional first) | en / te / hi |
| Auth OTP | Phone + OTP |
| Role select | Studio vs talent → role home |

## Validation

- Confirm required before `signOut` (FR-009)
- No partial state: either session fully cleared and on `/`, or still SignedIn on previous screen
- Logout messages MUST NOT include phone, OTP, or tokens

## Relationships

```text
AuthSession --cleared by--> LogoutAction(confirmed)
LogoutAction(confirmed) --navigates to--> LoginEntry
LoginEntry --verifyOtp--> AuthSession
LoginEntry --role select--> StudioHome | TalentHome
```
