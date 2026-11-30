# Feature Specification: Izzat Status Share

**Feature Branch**: `012-izzat-status-share`

**Created**: 2026-11-02

**Status**: Implemented (see [plan.md](./plan.md) · [`../IMPLEMENTATION.md`](../IMPLEMENTATION.md))

**Input**: User description: "Add camera and WhatsApp Status related changes so craft users can click a pic in the app and share it as WhatsApp Status; izzat share is program life (going / on set / program complete), never money on Status; implement this."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Click a photo in-app and share to WhatsApp Status (Priority: P1)

A photographer or crew member on a program day opens Frame With Me, taps a clear **Click & share** (or equivalent craft-plain label), the app opens an **in-app camera**, they take a photo, preview it, optionally see a light program line (place / function vibe — **no money**), then confirm share. The device share sheet opens so they can send it to **WhatsApp Status** (or chat). Sharing is never automatic.

**Why this priority**: This matches how Indian photo crews already brag — camera then Status — and is the core ask for literacy-friendly word-of-mouth.

**Independent Test**: From a seeded active program / booking day, complete camera → preview → share sheet with a still that contains no rupee/deposit/rate text; cancel share leaves the booking unchanged.

**Acceptance Scenarios**:

1. **Given** the user has an active or today’s program context (or demo seed), **When** they tap the primary click-and-share action, **Then** the in-app camera opens (after permission if needed) without leaving the app for a separate camera app as the only path.
2. **Given** they capture a photo, **When** preview appears, **Then** they can **Share** or **Retake** / cancel; Share opens the system share flow suitable for WhatsApp Status.
3. **Given** preview or shared still, **When** any overlay or caption is shown, **Then** it MUST NOT include rupees, deposit, UPI, day rate, or “got paid” / payment-success wording.
4. **Given** the user denies camera permission, **When** they try click-and-share, **Then** they see plain guidance to allow camera (or use gallery pick if offered) and are not stuck in a dead end.

---

### User Story 2 - Program moments: Going, On set, Program complete (Priority: P1)

On shoot / booking day surfaces, the user sees three share-minded moments they already live: **Going** (e.g. “Going to Chennai for a program”), **On set** (camera/clip path — photo in this feature), and **Program complete** (wrap pride). Each path can produce Status-ready media; none require sharing to finish the job.

**Why this priority**: Status culture here is program life, not payment success; wrong moment (money after deposit) was explicitly rejected.

**Independent Test**: Open today’s job / dayboard-style surface; trigger each of the three moments; each offers a shareable artifact with no money fields; skipping share still leaves hire/booking usable.

**Acceptance Scenarios**:

1. **Given** a program today or soon, **When** the user chooses **Going**, **Then** they get a Status-ready card or photo path with place/city/program vibe and no payment data.
2. **Given** an in-progress program day, **When** they choose **On set** / click share, **Then** they can capture (or pick) a still and share via the system sheet.
3. **Given** they mark or choose **Program complete**, **When** wrap share is offered, **Then** the artifact celebrates completion/wrap without money or deposit copy.
4. **Given** any moment, **When** they dismiss share, **Then** the underlying job/booking state is unchanged (share is never mandatory).

---

### User Story 3 - Gallery pick as fallback (Priority: P2)

If the user prefers an existing shot (or camera fails), they can pick a photo from the device gallery, preview with the same no-money rules, and share to Status the same way.

**Why this priority**: Real sets are messy; gallery backup prevents abandonment when camera permission or lighting is awkward.

**Independent Test**: Choose gallery instead of camera → select image → preview → share sheet; overlay rules same as camera path.

**Acceptance Scenarios**:

1. **Given** click-and-share or On set flow, **When** gallery is available, **Then** user can pick one still and continue to preview/share.
2. **Given** a picked image, **When** shared, **Then** no money fields appear on the framed/captioned result.

---

### User Story 4 - Find share in under three seconds on program day (Priority: P2)

On calendar home or the active job / day surface for today, the share/camera entry is visually obvious (large tap target, craft-plain label in en/te/hi). A cold user does not need a tutorial to start Click & share.

**Why this priority**: Word-of-mouth fails if the action is buried; customer-perspective gate requires knowing the next tap quickly.

**Independent Test**: Customer-perspective pass on seeded “today’s program”: primary share/camera action found within ~3 seconds; Telugu/Hindi labels readable.

**Acceptance Scenarios**:

1. **Given** today’s program is visible on home or job day UI, **When** the screen loads, **Then** a primary share/camera action is visually dominant relative to secondary chrome.
2. **Given** app language is te or hi, **When** the user opens that surface, **Then** share/camera/going/complete labels use translation keys (no hardcoded English-only chrome).

---

### Edge Cases

- Camera permission denied → clear recovery; gallery if offered; no crash.
- Share sheet cancelled → return to preview or job; no forced status.
- No active booking / no “today” program → empty or soft guidance (e.g. share when you have a program day); do not invent fake client money stories.
- Overlay/caption generation fails offline → still allow sharing the raw photo (or simple local frame) without money fields.
- Very large photo → preview still usable; user not blocked by a long hang without feedback.
- User tries to share from deposit/payment success → this feature MUST NOT add a money-brag Status CTA on payment success (deposit stays private).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide an in-app camera capture path for program Status sharing (photo still for this feature).
- **FR-002**: System MUST show a preview with Share and cancel/retake before any external share.
- **FR-003**: System MUST hand off sharing via the device’s normal share sheet so the user can choose WhatsApp Status (or chat); the app MUST NOT auto-post to WhatsApp.
- **FR-004**: System MUST support program share moments: **Going**, **On set** (camera/gallery still), and **Program complete**, reachable from program-day / booking context (including demo seed).
- **FR-005**: Shared artifacts and any captions/overlays MUST NOT include currency amounts, deposit state, UPI, day rates, or payment-success wording.
- **FR-006**: System MUST NOT require sharing to complete hire, booking, deposit, or calendar flows.
- **FR-007**: System MUST request camera access only when the user starts capture (or equivalent on-demand), with plain recovery if denied.
- **FR-008**: System MUST allow gallery image pick as an alternate source for the same preview/share path (P2).
- **FR-009**: System MUST present all new user-facing labels via en / te / hi translation keys.
- **FR-010**: System MUST NOT place an izzat/Status share CTA on deposit or payment-success screens that implies money received or locked for Status bragging.
- **FR-011**: Optional light framing or program line (place, function vibe, date) MAY appear; deep link to the app MAY be included; money-related job fields MUST be excluded from the share payload.
- **FR-012**: Short video clip capture is OUT OF SCOPE for this feature’s required delivery (photo-first); may be a later feature.

### Key Entities

- **ProgramShareMoment**: One of Going | OnSet | ProgramComplete; tied to a program/booking day context when available.
- **StatusShareDraft**: User-chosen still (camera or gallery) plus optional non-money caption/frame metadata for preview and share.
- **ProgramDayContext**: Minimal safe fields for share (e.g. place/city, function label, date) — explicitly excludes rates, deposit, and payment state.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: From a seeded today’s program, a first-time tester completes camera capture → preview → share sheet in under 60 seconds without coaching.
- **SC-002**: In customer-perspective checks, ≥ 8/10 testers say they would put the shared still on WhatsApp Status next to a normal “going to program” story.
- **SC-003**: 100% of sampled share previews/artifacts in test scenarios contain **zero** money, deposit, rate, or payment-success strings.
- **SC-004**: ≥ 90% of testers find the primary Click & share (or On set) control within 3 seconds on the program-day surface.
- **SC-005**: Denying camera permission never crashes the app; user can cancel or use gallery (when offered) and return to the job.
- **SC-006**: Skipping share leaves booking/hire/deposit flows fully usable (no forced Status step).

## Assumptions

- Target users are India photo/video crews who already use WhatsApp Status for program life; Android mobile is the surface.
- WhatsApp is reached through the **system share sheet**, not a mandatory WhatsApp Business API integration in this feature.
- Active booking / “today’s program” can be demo-seeded if live bookings are sparse in the current app.
- Photo-only is enough for v1; clips, AI voice lines, referral ledgers, and in-app social feeds are later.
- Light brand frame / program line is optional polish; raw photo share is acceptable MVP if frame fails.
- Prior calendar-led home, job/booking context, dayboard, and i18n remain foundations.
- Constitution: no peer phone scraping; camera/share stay user-initiated; PII on overlays limited to what the user chose to show.
- “Bol ke bharo” voice hire remains a separate follow-on, not part of this feature.

## Out of Scope

- Auto-posting to WhatsApp Status without user confirm
- Money / deposit / rate pride cards or Status CTAs on payment success
- In-app public feed, likes, or social wall
- Referral rewards ledger
- Required short-video / Reels pipeline
- iOS as a required surface for this feature
- WhatsApp Cloud API as a hard dependency
- Voice hire (“Bol ke bharo”) implementation
