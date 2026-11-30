# Feature Specification: Logout and Re-login

**Feature Branch**: `007-logout-relogin`

**Created**: 2026-10-29

**Status**: Draft

**Input**: User description: "I don't see a logout button, once logged in I am unable to go to home page where I can again login with otp"

**Related**: Builds on existing phone OTP entry and role home (`001` / current mobile onboarding). Does not change calendar (`006`) or portfolio (`005`) behavior beyond adding a way out of the logged-in shell.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Find Log out and leave the app shell (Priority: P1)

A studio owner or freelancer who is already inside the app (calendar home) wants to **log out**. Today there is no clear way to leave; Back may not return them to the phone/OTP start. They need a plain-language **Log out** control they can find in under a few seconds from either role home (via settings or an equally obvious path).

**Why this priority**: Without exit, testers and real users cannot switch accounts, re-demo OTP, or recover from picking the wrong role—app feels “stuck.”

**Independent Test**: From talent home and from studio home, locate Log out without help, confirm it, and land on a screen where phone/OTP login is possible again.

**Acceptance Scenarios**:

1. **Given** the user is on freelancer (talent) home, **When** they open the settings / language path (or the designated account path), **Then** they see a clear **Log out** action in en (and matching te/hi)—not buried jargon.
2. **Given** the user is on studio home, **When** they use the same account/settings path, **Then** **Log out** is available with the same meaning.
3. **Given** they tap Log out, **When** they confirm (if a confirm step is shown) or the action completes, **Then** they leave the role home shell and are no longer treated as signed in for that session.
4. **Given** customer-perspective review, **When** looking for “how do I leave / switch phone,” **Then** Log out is findable within ~10 seconds without asking an engineer.

---

### User Story 2 — After logout, login with OTP again (Priority: P1)

After logging out, the user must reach the **entry path where they can enter phone and OTP again** (the same “start” experience as a fresh open for authentication)—not remain on studio/talent calendar with a dead Back stack.

**Why this priority**: This is the user’s stated goal—re-login with OTP; logout without return to OTP fails the feature.

**Independent Test**: Log out → see phone/OTP (or language→OTP) → verify OTP → choose role → land on the correct home again.

**Acceptance Scenarios**:

1. **Given** a successful logout, **When** the next screen appears, **Then** the user can start or continue **phone + OTP** login without force-closing or reinstalling the app.
2. **Given** they complete OTP after logout, **When** they pick studio or freelancer, **Then** they enter that role’s home normally (calendar-led homes remain as today).
3. **Given** they logged out, **When** they use Android Back from the post-logout entry screens, **Then** they are not dumped back into the previous role home as if still logged in.
4. **Given** te/hi language was chosen earlier, **When** they return to login after logout, **Then** chrome stays in that language (or they can change language again before OTP)—no English-only logout/login labels on that path.

---

### User Story 3 — Safe, plain confirmation (Priority: P2)

Accidental taps should not silently wipe the session. A short confirm (“Log out?” / Cancel) uses plain India English (and te/hi), then proceeds.

**Why this priority**: Prevents frustration on small screens; secondary to having any logout at all.

**Independent Test**: Tap Log out → Cancel stays signed in on same home; Confirm → OTP entry path.

**Acceptance Scenarios**:

1. **Given** Log out is tapped, **When** a confirm is shown and the user cancels, **Then** they remain on the logged-in home with session intact.
2. **Given** they confirm Log out, **When** the action finishes, **Then** session is cleared and OTP-capable entry is shown (US2).

---

### Edge Cases

- User opens Log out then backgrounds the app mid-confirm → on return, either still signed in (cancel) or fully logged out; no half-logged UI.
- Double-tap Log out / confirm → single logout; no crash or blank screen.
- Deep link or notification opens a logged-in-only screen after logout → treat as signed out; send to login entry rather than crashing.
- Wrong role chosen before logout → logout + OTP + role select is the supported recovery (no separate “switch role only” required in this feature).
- Long te/hi “Log out” strings wrap; control stays tappable (≥44).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: While signed in as studio or talent, the user MUST be able to find and use a **Log out** action from an obvious account/settings path reachable from that role’s home.
- **FR-002**: Log out MUST clear the current auth session so the app no longer treats the user as signed in.
- **FR-003**: After logout, the user MUST be taken to the **authentication entry** where they can enter phone and OTP again (same product entry path as cold start for login—not a dead end or empty screen).
- **FR-004**: After re-verifying OTP, the user MUST be able to select role and open the corresponding home again.
- **FR-005**: Android Back after logout MUST NOT restore the previous role home as an authenticated session without logging in again.
- **FR-006**: All new user-visible strings (Log out, confirm, cancel) MUST use plain language via en / te / hi—no hardcoded English-only chrome.
- **FR-007**: Log out MUST go through the app’s auth boundary (session clear), not a UI-only navigation trick that leaves a live session.
- **FR-008**: Peer phones, OTP codes, and tokens MUST NOT be logged or shown on logout success/error messages.
- **FR-009**: Accidental logout MUST be preventable via a cancelable confirmation before session clear (default: confirm dialog).
- **FR-010**: Admin web is unchanged; this feature is Android app only.

### Key Entities

- **AuthSession**: Whether the device currently has a verified user session (signed in vs signed out).
- **LogoutAction**: User-initiated request to end the session and return to login entry.
- **LoginEntry**: The phone + OTP (and preceding language, if shown) path used before role homes.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: From either role home, an untrained tester finds and completes Log out in ≤ 30 seconds without help.
- **SC-002**: After logout, 100% of test runs show a path to enter phone/OTP again without reinstalling or clearing app data manually.
- **SC-003**: After logout → OTP → role select, user reaches the correct home in ≤ 2 minutes on a happy path.
- **SC-004**: Cancel on logout confirm leaves the user signed in in 100% of cancel attempts in manual test.
- **SC-005**: Customer-perspective gate Pass for “I can leave and come back with another OTP” on studio and talent.
- **SC-006**: en / te / hi all expose Log out and confirm copy with plain meaning.

## Assumptions

- Existing OTP + role-select entry remains the login path; this feature adds exit + return, not a new auth method.
- “Home page” in the user request means the **pre-role login / OTP entry**, not calendar home.
- Log out lives on the **language/settings** (or equivalent account) screen already linked from homes—avoid inventing a second settings app; if that screen is too hidden, homes must expose a clear path to it (or an equally clear Log out).
- Confirm-before-logout is the default; no remote “sign out all devices” in this feature.
- Demo/dev auth adapters must honor sign-out the same way production auth will.
- Account deletion, password reset, and changing phone number without logout are out of scope.
- Calendar, hire, portfolio, and deposit flows are unchanged except for availability of logout from the signed-in shell.

## Out of Scope

- Full account deletion / DPDP export flows (beyond ending local session)
- Server-side revoke-all-sessions for every device
- Social login
- Admin web logout UX
- Switching role without logging out (may come later; logout + role select is enough for MVP)
