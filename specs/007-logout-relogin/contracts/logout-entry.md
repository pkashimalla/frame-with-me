# Contract: Logout entry & navigation

## Preconditions

- User is on studio or talent shell (or a pushed settings screen from those homes).
- Settings (`/settings-lang`) is reachable from both homes.

## Sequence (MUST)

1. User taps **Log out**.
2. App shows cancelable confirm (plain copy).
3. On **Cancel**: no `signOut`; stay on settings; session unchanged.
4. On **Confirm**:
   - Call `AuthPort.signOut()` and await completion.
   - Navigate with **replace** to `/` (index login entry). Prefer clearing the auth stack so Back cannot open `/talent` or `/studio` as if still signed in.
5. Index shows language and/or OTP path; user can send/verify OTP and select role again.

## MUST NOT

- Navigate away without calling `signOut` while leaving `getSession()` non-null.
- Log or toast OTP codes, full phone numbers, or tokens on success/failure.
- Leave the user on a blank screen with no path to OTP.

## Back behavior after logout

- From login entry screens, Back MUST NOT restore the previous role home **with an active session**.
- If stack edges remain, they MUST still observe signed-out session (preferred: stack cleared via replace/dismiss).

## Role home unchanged

- Calendar / hire / portfolio behavior unchanged except availability of Log out via settings.
