# Feature Specification: Remember Language Preference

**Feature Branch**: `011-remember-language`

**Created**: 2026-10-31

**Status**: Draft

**Input**: User description: "Every time we open the app, it's asking for language selection that's not needed; it should only be asked first time and should be able to remember the language selection and if they want they should be able to select language from more options."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ask language only on first launch (Priority: P1)

A photographer installs or opens Frame With Me for the first time. They pick English, Telugu, or Hindi once and continue. On later opens (cold start or return after leaving the app), they are **not** shown the language picker again; they go straight into the normal entry path (sign-in if needed, or home if already signed in).

**Why this priority**: Repeated language prompts every open feel broken and slow; this is the core pain stated by the user.

**Independent Test**: Complete language once → force-close and reopen → language screen does not appear; UI stays in the chosen language.

**Acceptance Scenarios**:

1. **Given** a fresh install with no saved language preference, **When** the user opens the app, **Then** they see the language selection step before continuing.
2. **Given** the user has completed language selection once, **When** they open the app again, **Then** the language selection step is skipped.
3. **Given** the user chose Telugu (or Hindi/English) on first launch, **When** they reopen the app, **Then** labels appear in that same language without re-picking.

---

### User Story 2 - Remember and restore language on startup (Priority: P1)

The app stores the user’s language choice and applies it as soon as the app starts, so screens load already in the correct language (not a flash of the wrong language then a switch, beyond a brief acceptable load).

**Why this priority**: Skipping the picker without restoring the choice would still feel wrong (always English).

**Independent Test**: Set language to Hindi via first-run (or settings), kill app, reopen — chrome and primary screens use Hindi keys/fonts as already supported.

**Acceptance Scenarios**:

1. **Given** a saved preference of `hi` (or `te` / `en`), **When** the app starts, **Then** that language is active for user-facing copy.
2. **Given** saved preference data is missing or unreadable, **When** the app starts, **Then** it falls back safely (show first-run language picker again, or default English then allow change in More — default: treat as first-run and show picker once).

---

### User Story 3 - Change language anytime from More (Priority: P2)

A signed-in user opens **More** (or the existing Language entry in overflow / settings), changes language, and sees the app update. They do not need to reinstall or clear data. Changing here also updates the remembered preference for next launch.

**Why this priority**: Users must still control language without being forced through onboarding every time.

**Independent Test**: From home → More → Language → switch en↔te↔hi → labels update; reopen app → same language kept.

**Acceptance Scenarios**:

1. **Given** the user is on the main home shell, **When** they open More and choose Language, **Then** they reach the language settings screen.
2. **Given** they change language on that screen, **When** they go back to home, **Then** new copy uses the selected language.
3. **Given** they changed language from More, **When** they fully restart the app, **Then** the new language is still applied and the first-run picker is still skipped.

---

### Edge Cases

- User force-closes mid language picker (never confirms) → next open still shows language picker (preference not saved until confirmed).
- Storage clear / reinstall → language picker appears again (first-run).
- Rapid language switches on settings screen → last confirmed choice wins and is persisted.
- Logout / re-login → language preference remains (it is a device/app preference, not reset by logout unless the user clears app data).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST show the first-run language selection only when no remembered language preference exists.
- **FR-002**: System MUST persist the user’s chosen app language (en / te / hi) when they confirm selection on first run.
- **FR-003**: System MUST restore and apply the remembered language on subsequent app launches before requiring language selection again.
- **FR-004**: System MUST NOT present the first-run language picker on every cold start when a valid preference already exists.
- **FR-005**: Users MUST be able to open language settings from More (or existing Language overflow entry) after they are in the main app.
- **FR-006**: Changing language from settings MUST update the active UI language and MUST update the remembered preference for future launches.
- **FR-007**: Language preference MUST survive normal app restarts and MUST NOT be cleared solely by logging out.
- **FR-008**: If preference cannot be read, system MUST treat the user as needing first-run language selection (safe fallback).
- **FR-009**: All new user-facing strings for this behavior MUST use existing i18n keys / en·te·hi support (no hardcoded English-only prompts for the flow itself beyond what translation already covers).

### Key Entities

- **LanguagePreference**: Saved choice of app locale (`en` | `te` | `hi`) plus whether first-run selection has been completed.
- **FirstRunGate**: Rule that decides whether to show language picker vs continue onboarding/home.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: After one successful language confirmation, 100% of subsequent cold starts in test (n≥5) skip the language picker.
- **SC-002**: After choosing te or hi, reopening the app shows that language on the first main screen without asking again (verified by spot-check of known keys).
- **SC-003**: From More → Language, a user can switch language in under 30 seconds and see updated labels on return to home.
- **SC-004**: Customer-perspective gate: no “why is it asking language again?” frustration on second open (PASS/FAIL).
- **SC-005**: Logout then login does not force language re-selection when preference remains on device.

## Assumptions

- Existing Language settings screen (More → Language) remains the place to change language after first run; no new obscure settings path required.
- Preference is stored on-device with the app (same class of local persistence already used for flavor/profile demo data).
- Auth/session restore behavior from prior features still applies after language is resolved; this feature only changes when language UI appears.
- Default unset state = show picker once; after confirm, never show first-run picker until preference cleared.
- Associations, new locales beyond en/te/hi, and server-synced per-account language are out of scope unless already implied by profile — device preference is enough for MVP.

## Out of Scope

- Adding new languages beyond en / te / hi
- Syncing language preference across devices via backend
- Per-chat or per-job language overrides
- Changing system/device OS language
