# Feature Specification: Fix Fixed Bottom Tab Bar

**Feature Branch**: `013-fix-fixed-tabbar`

**Created**: 2026-11-03

**Status**: Implemented (see [plan.md](./plan.md) · [`../IMPLEMENTATION.md`](../IMPLEMENTATION.md))

**Input**: User description: "the bottom bar with home, calendar, offers and more should be fixed it shouldn't be moved, fix this, issue immediately"

## Clarifications

### Session 2026-11-03

- Q: On Calendar / Offers, does the bottom shell bar stay visible like Home? → A: **No today (bug)** — bar disappeared on Calendar/Offers; only Home showed fixed options. Spec requires the same fixed Home · Calendar · Offers · More bar on every primary shell screen (FR-003 / US2 / SC-004). Implementation must keep the bar in layout on those screens (not Home-only).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Bottom shell bar stays pinned while content scrolls (Priority: P1)

A craft user on the main shell (home / calendar-related primary tab / offers / more entry) scrolls the page content up and down. The bottom icon tab bar stays **fixed at the bottom of the screen**. It does not scroll away with the content and does not jump or drift as the list or calendar grows.

**Why this priority**: Moving chrome breaks trust and muscle memory; users expect WhatsApp/LinkedIn-style fixed tabs.

**Independent Test**: Open home with long content (programs + share actions); scroll to top and bottom; tab bar remains fully visible and aligned to the bottom edge (above system safe area).

**Acceptance Scenarios**:

1. **Given** the user is on a primary shell screen that shows the bottom tab bar, **When** they scroll content, **Then** the tab bar does not move with the scroll and remains pinned to the bottom of the viewport.
2. **Given** content is short or long, **When** the layout updates, **Then** the tab bar stays at the same bottom position (no floating mid-screen, no gap that pushes it up with content).
3. **Given** the tab bar is visible, **When** the user taps Home, Calendar (or the configured days/hire primary tab), Offers, or More, **Then** those controls remain tappable (≥44dp targets) and are not covered by scrolling content.

---

### User Story 2 - Tab bar still present when switching primary shell destinations (Priority: P1)

When the user switches among primary bottom tabs that belong to the app shell, the bottom bar remains part of the chrome (does not “disappear then reappear mid-screen” or only exist on Home). Secondary push screens (e.g. deposit, chat detail) may hide the bar; primary shell tabs must keep it.

**Why this priority**: Users described Home / Calendar / Offers / More as one fixed bar; losing it on Offers/Calendar feels like the bar “moved.”

**Independent Test**: From Home tap Offers (and Calendar/days primary if configured); confirm the same fixed bottom bar pattern remains; return to Home; bar still fixed.

**Acceptance Scenarios**:

1. **Given** the user is on Home with the fixed bar, **When** they open another **primary** shell tab (Offers / Calendar-or-equivalent primary / More sheet entry), **Then** they still have a fixed bottom shell bar (or More overlay) consistent with shell design — not a content-only screen that dropped the bar unexpectedly for a primary tab.
2. **Given** a secondary flow (e.g. deposit), **When** they leave the shell, **Then** hiding the tab bar is allowed; Back returns to a shell screen with the fixed bar restored.

---

### User Story 3 - Content never hidden under the fixed bar (Priority: P2)

Scrollable content has enough bottom padding (or equivalent) so the last items are not permanently hidden behind the fixed tab bar.

**Why this priority**: Fixing the bar without inset makes the last CTAs untappable.

**Independent Test**: Scroll to end of home (and offers if barred); last row/button is reachable above the tab bar.

**Acceptance Scenarios**:

1. **Given** a long home (or barred shell) list, **When** scrolled to the end, **Then** the last interactive control is fully visible above the tab bar (or scrollable into view above it).

---

### Edge Cases

- Safe-area / home indicator: bar sits above the system inset, not under it.
- Keyboard open on a shell screen: bar should not permanently cover primary fields in a broken way; prefer system-safe behavior without the bar scrolling away with the page.
- Landscape / small height: bar remains usable; content scrolls in the remaining area.
- More sheet open: sheet overlays content; tab bar behavior stays predictable (bar may stay visible behind/under sheet per existing More pattern).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST pin the primary bottom icon tab bar to the bottom of the viewport on shell screens that show it.
- **FR-002**: System MUST NOT scroll the tab bar away with page content.
- **FR-003**: System MUST keep Home, Offers, More, and Calendar as primary shell destinations that **each render the same fixed bottom tab bar** (bar MUST NOT disappear when leaving Home).
- **FR-003a**: Stack / screen containers for shell destinations MUST fill the viewport height so the bar remains visible at the bottom of the screen (not off-screen below the fold).
- **FR-004**: System MUST reserve space (padding/inset) so scrolling content is not permanently obscured by the fixed bar.
- **FR-005**: System MUST respect bottom safe-area inset under the tab bar.
- **FR-006**: Secondary non-shell screens MAY omit the tab bar; returning to shell MUST restore the fixed bar.
- **FR-007**: All tab labels remain via en / te / hi `t()` keys (no new hardcoded chrome strings).

### Key Entities

- **ShellTabBar**: Fixed bottom chrome with primary destinations (Home, Calendar-or-configured equivalent, Offers, More, plus any other configured primary tabs).
- **ShellScreen**: A primary destination that participates in the fixed tab chrome.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On Home with seeded long content, scrolling top↔bottom in a 30-second test never moves the tab bar off the bottom edge of the viewport.
- **SC-002**: In customer-perspective checks, ≥ 9/10 testers say the bottom bar feels “stuck” like WhatsApp (not sliding with the page).
- **SC-003**: Last home content control remains reachable above the bar (no dead zone) in the same scroll test.
- **SC-004**: From Home, opening Calendar then Offers then Home again always shows the bottom tab bar on every screen (0 missing-bar failures in a 5-switch manual test).

## Assumptions

- Primary tabs follow current shell config (may be labeled Hire / Find crew / Calendar depending on build); the bug is **fixed position**, not renaming tabs.
- Android mobile is the required surface.
- Design-system `IconTabBar` (or equivalent) remains the visual component.
- Immediate fix prioritizes Home + any primary tab screens that already should show the bar; deep secondary stacks stay bar-less.

## Out of Scope

- Redesigning tab icons or information architecture beyond keeping the bar fixed
- iOS as a required surface for this bugfix
- Floating action buttons unrelated to the shell tab bar
- Removing More sheet behavior
