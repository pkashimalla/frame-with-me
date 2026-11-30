# Feature Specification: App Shell Navigation

**Feature Branch**: `009-app-shell-nav`

**Created**: 2026-10-31

**Status**: Draft

**Input**: User description: "I like the current UI, but I want the bottom option to just reflect like LinkedIn ones, like job, network, and more option opens, and on top left corner profile pic upon clicking opens profile details that can be edited along with logout button and on top right corner message, notification buttons, so bottom option we need to keep just our buttons but with icons and it should be fixed just like LinkedIn or WhatsApp."

**Related**: Keeps calendar-led homes (`006`), hire/favorites (`008`), logout (`007`), portfolios (`005`). This feature is **app chrome only**—not a redesign of calendar, hire, or portfolio content.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Fixed bottom tabs with icons (Priority: P1)

A studio or freelancer uses the app with a **fixed bottom bar** (always visible on main role screens, like LinkedIn or WhatsApp). The bar keeps **this product’s own primary destinations** (not LinkedIn’s Job/Network labels)—for example studio: Home, Jobs, Find crew, Favorites; freelancer: Home, Calendar, Offers—each with a clear **icon + short label**. A **More** item opens secondary actions without crowding the bar.

**Why this priority**: Fixed icon tabs are how users expect to move around; today’s text-only bar feels unfinished and can scroll away with content.

**Independent Test**: On studio and talent home, bottom bar stays fixed while scrolling; each primary tab navigates correctly; More opens a menu/sheet with secondary items; active tab is visually obvious.

**Acceptance Scenarios**:

1. **Given** studio home, **When** scrolling the calendar content, **Then** the bottom bar stays pinned and usable (not scrolled off-screen).
2. **Given** the bottom bar, **When** viewing tabs, **Then** each primary destination shows an icon and plain short label (en/te/hi)—product destinations, not “LinkedIn Job/Network” wording.
3. **Given** More is tapped, **When** the overflow opens, **Then** secondary actions appear (e.g. language, portfolio, other non-primary tools) without leaving the user stuck.
4. **Given** talent home, **When** using the bottom bar, **Then** talent’s own primary tabs work the same fixed + icon pattern.
5. **Given** customer-perspective review, **When** comparing to WhatsApp/LinkedIn familiarity, **Then** the bar feels fixed and tappable (≥44) without looking like a foreign product’s copy.

---

### User Story 2 — Top-left profile opens editable profile + logout (Priority: P1)

On main shell screens, the **top-left** shows the user’s **profile picture** (or a clear placeholder). Tapping it opens **profile details** the user can **edit** (existing profile/portfolio fields as appropriate for their role) and includes a visible **Log out** control (reuse logout behavior from `007`).

**Why this priority**: Users expect “me” top-left; logout must stay findable without hunting Language-only settings.

**Independent Test**: Tap avatar → profile/edit screen → change a field and save; Log out → OTP entry again.

**Acceptance Scenarios**:

1. **Given** studio or talent main home, **When** viewing the top bar, **Then** a profile photo/placeholder is visible top-left.
2. **Given** they tap the profile photo, **When** the profile surface opens, **Then** they can view and edit their profile details (role-appropriate) with plain labels.
3. **Given** the profile surface, **When** they choose Log out and confirm, **Then** they return to the login/OTP entry path (same outcome as existing logout).
4. **Given** te/hi, **When** using profile chrome and Log out, **Then** strings stay localized and layout remains usable.

---

### User Story 3 — Top-right messages and notifications (Priority: P1)

On main shell screens, the **top-right** shows **Messages** and **Notifications** actions (icon buttons). Messages opens the job chat / messages entry; Notifications opens a notifications list (or empty state with clear meaning). Badges may show counts when demo/real data exists; absence of badge is OK when count is zero.

**Why this priority**: Completes LinkedIn-like header; messages/alerts must be one tap away for hire trust.

**Independent Test**: Tap Messages → chat/messages surface; tap Notifications → list or plain empty state; no peer phone leaked on notification rows beyond reveal rules.

**Acceptance Scenarios**:

1. **Given** main home shell, **When** viewing top-right, **Then** Messages and Notifications controls are visible and tappable.
2. **Given** Messages is tapped, **When** navigation completes, **Then** user reaches messages/chat entry (existing chat OK for MVP of this feature).
3. **Given** Notifications is tapped, **When** the screen opens, **Then** they see a notifications list or a clear empty state in plain language—not a blank crash.
4. **Given** notification items (seed or real), **When** listed, **Then** no peer phone numbers appear unless existing reveal rules already allow.

---

### Edge Cases

- Long te/hi tab labels: prefer short words; icons carry meaning; bar stays one row.
- More menu while already on a secondary screen: Back still returns sensibly to home shell.
- No profile photo yet: placeholder avatar (initials or default), still tappable.
- Unread count overflow: show “9+” style or hide precise large numbers—never show raw tokens/PII.
- Keyboard open on profile edit: bottom bar behavior on edit screens may hide or stay—default: bottom primary bar on **main tabs only**, not necessarily on full-screen editors.
- Safe area / gesture nav: bottom bar clears home indicator; top bar clears status bar.
- Switching role after re-login: shell tabs match the new role.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Main role homes MUST show a **fixed** bottom navigation bar that does not scroll away with page content.
- **FR-002**: Bottom bar MUST use **icons + short labels** for this app’s primary destinations (studio and talent sets may differ); MUST NOT copy LinkedIn’s “Job/Network” wording as product labels.
- **FR-003**: Bottom bar MUST include a **More** control that opens secondary actions in a clear overflow (sheet or menu).
- **FR-004**: Main shell screens MUST show a **top-left profile photo/placeholder** that opens editable profile details for the signed-in role.
- **FR-005**: The profile surface opened from the avatar MUST include **Log out** with confirm → session clear → OTP/login entry (consistent with existing logout rules).
- **FR-006**: Main shell screens MUST show **top-right Messages** and **Notifications** icon actions.
- **FR-007**: Messages MUST navigate to the app’s messaging/chat entry; Notifications MUST open a notifications list or plain empty state.
- **FR-008**: All new chrome strings MUST be available in en / te / hi via plain language.
- **FR-009**: Tap targets on tabs and header icons MUST meet large-touch guidance (≥44).
- **FR-010**: Notification and message list rows MUST NOT expose peer phone numbers beyond existing reveal rules.
- **FR-011**: Bottom primary destinations MUST remain the product’s current main buttons/concepts (Home, Find crew, Favorites, Calendar, Offers, etc.)—icons enhance them, not replace product meaning with LinkedIn nouns.
- **FR-012**: Admin web is unchanged; this feature is Android app shell only.
- **FR-013**: Push/in-app notification delivery continues through notification ports/adapters when counts or items are populated (no provider SDKs in UI).

### Key Entities

- **AppShell**: Top bar + fixed bottom bar wrapping main role tabs.
- **PrimaryTab**: Icon + label + destination for a main section.
- **MoreMenu**: Overflow of secondary actions.
- **ShellProfileEntry**: Avatar affordance → editable profile + logout.
- **ShellAlerts**: Messages and Notifications header actions.
- **NotificationItem**: Title/body/time for the notifications list (no phone by default).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On studio and talent home, while scrolling content, the bottom bar remains visible and tappable in 100% of manual trials.
- **SC-002**: Untrained tester identifies and opens profile from top-left avatar in ≤ 5 seconds.
- **SC-003**: Untrained tester opens Messages and Notifications from top-right in ≤ 5 seconds each.
- **SC-004**: Log out from profile path returns to OTP/login entry without reinstalling the app (100% of logout confirm trials).
- **SC-005**: Cold check: bottom labels remain product language (Find crew / Favorites / etc.), not LinkedIn Job/Network clones.
- **SC-006**: Customer-perspective Pass for “know next tap” on shell chrome (studio + freelancer).
- **SC-007**: en / te / hi expose new shell strings (More, Notifications empty, etc.) with plain meaning.

## Assumptions

- Current UI content (calendars, hire, portfolios) stays; this feature upgrades **chrome** (header + fixed icon tabs + More).
- Studio primary tabs default: Home, Jobs (or hire entry), Find crew, Favorites, plus More for the rest.
- Talent primary tabs default: Home, Calendar, Offers, plus More for profile/portfolio/language if not in header.
- Exact icon artwork may use simple system/design-system icons; visual style stays cinema-set tokens.
- Notifications list may be seeded/empty for demo; real push wiring stays on ports.
- Logout confirm behavior from `007` is reused, not reinvented.
- “Jobs” on studio may map to existing jobs/hire entry points already in the app.

## Out of Scope

- Redesigning calendar month grid, hire machines, or portfolio upload
- Building a full LinkedIn feed or Network graph
- Admin web navigation
- Replacing WhatsApp as an external channel (in-app Messages only for this feature’s entry)
- Custom illustration packs beyond design-system icons
