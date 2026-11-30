# Feature Specification: Production-Grade Mobile UI

**Feature Branch**: `002-production-mobile-ui`

**Created**: 2026-10-27

**Status**: Draft

**Input**: User description: "Make the UI look like a production grade mobile app have all the required functionality in it"

**Related**: Builds on product MVP intent in `specs/001-mvp-android/spec.md`. Visual north star: `wireframes/index.html`. Constitution: `.specify/memory/constitution.md`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Studio hire path feels like a finished product (Priority: P1)

A Hyderabad studio opens the app and completes language → login → studio home → new call sheet → lookbook → queue → offer style → deposit without confusion. Every screen has clear hierarchy, a visible primary action, and a way back. The look matches the cinema-set wireframe quality (dark voids, gel accents, portfolio-first lookbook), not a blank form stack.

**Why this priority**: Current shell is usable for login but fails trust and ease-of-use; studios will not hire on an unfinished-looking app. This is the P1 revenue journey.

**Independent Test**: Cold start as Studio (seeded talent OK). Complete happy path to deposit screen with amount visible before pay. No dead-end screens; back always works. Observer rates UI ≥ wireframe for studio home, call sheet, and lookbook.

**Acceptance Scenarios**:

1. **Given** a logged-in studio on home, **When** they view the screen, **Then** “New call sheet” is the obvious primary action and recent jobs/status are scannable without training.
2. **Given** they open Lookbook, **When** results load, **Then** work/thumbnails lead (not spreadsheet rows), filters are obvious, and lists feel fast (paged, skeletons while loading).
3. **Given** any nested studio screen (hire, lookbook, queue, deposit, chat), **When** they want to leave, **Then** a clear Back control returns to the prior step without resetting language or role.
4. **Given** deposit step, **When** before paying, **Then** deposit amount is shown in plain language and they are not surprise-charged.
5. **Given** UI language te or hi, **When** they complete the same path, **Then** chrome is localized, fonts render without tofu (□), and layout does not break.

---

### User Story 2 — Freelancer calendar & offers feel finished (Priority: P1)

A freelancer sets Open/Busy on a calendar that is unmistakable, receives offers with a readable countdown, and Accept/Pass are large and clear. Bookings show deposit status simply. Navigation and visual quality match studio side.

**Why this priority**: Two-sided marketplace fails if talent UX is weaker than studio; same production bar.

**Independent Test**: As Talent, mark a day Open, open offer inbox, Accept/Pass with clear controls; calendar shows Busy after confirm (or seeded confirm). Back navigation and te/hi chrome work.

**Acceptance Scenarios**:

1. **Given** calendar screen, **When** viewing days, **Then** Open vs Busy is clear by color **and** label.
2. **Given** an active offer, **When** viewing inbox, **Then** countdown is readable and Accept / Pass are large primary/secondary actions.
3. **Given** a booking, **When** opened, **Then** deposit pending vs paid is obvious in plain language.
4. **Given** nested talent screens, **When** navigating, **Then** Back always works and language remains stable.

---

### User Story 3 — App chrome & navigation are production-grade (Priority: P2)

Shared app shell: headers with title + Back (except roots), consistent spacing/typography/tokens, bottom or role-appropriate navigation where wireframes show it, empty/loading/error states with localized plain-language copy, and no placeholder “debug” feel.

**Why this priority**: Cross-cutting quality makes every journey feel finished; without it P1 screens still feel bolted together.

**Independent Test**: Walk studio and talent trees; every non-root screen has Back; loading shows skeletons; errors are localized; visual tokens match wireframe (void/ink/gel/bone).

**Acceptance Scenarios**:

1. **Given** any non-root screen, **When** displayed, **Then** a Back affordance is visible and works.
2. **Given** a slow list load, **When** waiting, **Then** skeletons appear—not a blank white/black void with no feedback.
3. **Given** a failed action (e.g. invalid OTP), **When** error shows, **Then** copy is localized and non-scary (no raw codes/stack traces).
4. **Given** studio home and talent home, **When** compared to wireframes, **Then** information hierarchy and primary CTA match or beat wireframe ease of use.

---

### User Story 4 — Required MVP functionality is present end-to-end on mobile (Priority: P2)

All mobile MVP capabilities from the product vision are reachable in the UI (not missing screens): profiles, calendar, call sheet with multi-function dates, lookbook + favorites/roster, ranked/instant offers, deposit confirmation UX, job chat, reviews after complete, language switch anytime. Admin remains web-only (unchanged by this feature’s UI mandate).

**Why this priority**: “Production-grade” without complete functionality still fails the user’s ask; UI polish must not drop required features.

**Independent Test**: Feature checklist walkthrough—each capability has a reachable screen/flow; missing-only-stub items are either completed in UI or explicitly out of scope below.

**Acceptance Scenarios**:

1. **Given** studio role, **When** exploring the app, **Then** they can reach profile, call sheet, lookbook, roster/favorites, queue, offer status, deposit, chat, and review entry points.
2. **Given** talent role, **When** exploring, **Then** they can reach profile, portfolio (paged), calendar, offer inbox, bookings, chat, and review entry points.
3. **Given** Settings/language, **When** switching EN/TE/HI mid-session, **Then** chrome updates without unexpected stack reset.
4. **Given** the Android app, **When** searching for ban/refund admin tools, **Then** none exist (admin stays on web).

---

### Edge Cases

- User presses Back on root home → stays on home (no crash / blank stack).
- Deep link or reload mid-flow → recovers to a sensible screen with navigation still available.
- Empty lookbook / no offers → helpful empty state with next action (e.g. adjust filters / check calendar).
- Long Telugu/Hindi strings → wrap without clipping primary CTA.
- Offline or failed load → localized retry; no infinite spinner without message.
- Deposit abandoned → user can return later without losing job context where still valid.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: App MUST present a production-grade visual design that meets or exceeds `wireframes/index.html` for studio and talent primary screens (hierarchy, contrast, typography, spacing, imagery treatment).
- **FR-002**: Every non-root screen MUST provide an explicit Back control that returns to the previous logical step.
- **FR-003**: Studio home MUST emphasize “New call sheet” (or equivalent localized CTA) as the primary action.
- **FR-004**: Lookbook MUST be portfolio/work-first (cards with thumbnails), not dense spreadsheet rows; lists MUST paginate and show loading skeletons.
- **FR-005**: Call sheet creation MUST support multiple function dates on one job.
- **FR-006**: Offer flow MUST allow Ranked and Instant choices with plain-language explanation of the difference.
- **FR-007**: Deposit step MUST show amount before the user commits to pay.
- **FR-008**: Talent calendar MUST show Open vs Busy with both color and label.
- **FR-009**: Offer Accept and Pass MUST be large, distinct actions; active offers MUST show a readable time remaining when a timer applies.
- **FR-010**: Job chat and post-complete review MUST be reachable from confirmed/completed jobs.
- **FR-011**: All user-visible chrome MUST use localization for English, Telugu, and Hindi; language MAY be changed without unexpectedly wiping navigation.
- **FR-012**: Empty, loading, and error states MUST use localized plain-language copy.
- **FR-013**: Favorites/roster and offer queue ordering MUST be available in the studio hire path.
- **FR-014**: Android app MUST NOT include platform admin ban/refund tools.
- **FR-015**: Primary flows MUST remain completable without a tutorial on a happy path (studio hire ≤ 5 minutes with seeded data where backends are stubbed).

### Key Entities

- **Screen / flow**: A navigable user-facing step (home, call sheet, lookbook, calendar, offer, deposit, chat, review) with defined entry/exit and primary CTA.
- **Navigation chrome**: Header (title, Back), optional tab/role nav, localized labels.
- **Design language**: Shared visual system (void/ink/gel/bone, cinema-set) applied consistently across roles.
- **Job / offer / booking / chat / review**: Same product meaning as MVP; this feature requires them to be fully reachable and polished in UI even if some backends remain stubbed for local demo.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Untrained studio tester completes language → hire path to deposit-visible step in ≤ 5 minutes on happy path (seeded talent allowed).
- **SC-002**: 100% of non-root screens in studio and talent trees expose a working Back control in manual QA.
- **SC-003**: Customer-perspective review (studio + freelancer personas) rates primary screens Pass on: know next tap in 3 seconds, primary action dominant, deposit clear before pay, te/hi readable, no “enterprise ugly” relative to wireframes.
- **SC-004**: Checklist of required mobile MVP capabilities (profiles, calendar, call sheet multi-date, lookbook, roster, ranked/instant, deposit UX, chat, reviews, language switch) is 100% reachable in UI.
- **SC-005**: Zero admin ban/refund surfaces found in the Android app during QA grep/walkthrough.
- **SC-006**: Empty/loading/error states verified on at least lookbook, offers, and jobs lists with localized copy.

## Assumptions

- Product scope remains the Android MVP in `001-mvp-android` (no iOS; no couple CRM; admin stays web-only).
- Visual bar is the existing wireframe pack; “production-grade” means wireframe parity or better, not a new brand redesign.
- Local/demo may continue using stub auth/payments/data where backends are not wired; UI completeness is still required.
- en / te / hi remain the only UI languages for this feature.
- Performance expectations: paginated lists, skeletons, no full-table loads—consistent with constitution.
- Real UPI and live OTP remain behind later backend wiring; deposit UX must still show amount and primary pay CTA.

## Out of Scope

- Redesigning or rebuilding the admin web app’s visual system (except ensuring mobile does not absorb admin tools)
- New product features beyond MVP mobile journeys (e.g. open broadcast, GST invoicing, WhatsApp Cloud API)
- Creative dayboard / hour-level multi-booking / craft engagement → `specs/003-creative-dayboard/` (not this feature)

- App Store / Play listing assets and marketing site
- Full offline-first mode
