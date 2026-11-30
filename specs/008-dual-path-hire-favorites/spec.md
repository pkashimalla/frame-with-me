# Feature Specification: Dual-Path Hire and Favorites

**Feature Branch**: `008-dual-path-hire-favorites`

**Created**: 2026-10-30

**Status**: Draft

**Input**: User description (accumulated): interest pool then studio pick (+ round 2); direct name-check with freelancer then talk and lock; two-way favorites; phone-style favorites strip to check availability on a selected date; plain labels **Find crew** / **Favorites** instead of Lookbook / Roster.

**Related**: Extends hire/calendar (`006`), portfolios (`005`), and MVP offer modes (`001` Ranked/Instant). Does not reopen logout (`007`). Supersedes visible “lookbook/roster” jargon with plain India English already started in mobile i18n.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Direct check a known person (Priority: P1)

A studio already trusts someone (or finds them in Favorites / Find crew). They select that freelancer by name for a shoot date/role, send a **direct check**. If the freelancer **Accepts**, they can **talk** (chat) and then **lock** the deal with deposit as today. Calendar is not locked until confirm rules say so.

**Why this priority**: Fastest path for Saturday fills with known crew; closest to WhatsApp “are you free?”

**Independent Test**: Studio picks one freelancer → direct check → freelancer accepts → chat reachable → deposit/confirm path available; decline ends without lock.

**Acceptance Scenarios**:

1. **Given** a studio on a job with dates/role, **When** they select a specific freelancer and send a direct check, **Then** that freelancer sees a clear request (not “you are hired yet”).
2. **Given** the freelancer accepts the direct check, **When** both continue, **Then** they can open chat/talk and proceed toward deposit lock.
3. **Given** the freelancer passes/declines, **When** the studio views the job, **Then** they can pick another person or use the interest path—no false “confirmed.”

---

### User Story 2 — Interest pool, studio picks one, optional round 2 (Priority: P1)

Studio posts a job and invites a set (from Find crew / Favorites) or opens to matched talent. Freelancers mark **I’m interested** (not hired). Studio reviews the **Interested** list (portfolios) and **picks one** → deposit → confirmed. If they pick **no one**, they start **round 2** (new invites / reopen). Unpicked interested people are told they were **not selected**; their calendar was never locked by interest alone.

**Why this priority**: Lets studios compare several willing people carefully—unlike Instant “first accept wins.”

**Independent Test**: ≥2 freelancers mark interested → studio picks one → that one goes to deposit path; others see not selected; round 2 invites a new set after “no one.”

**Acceptance Scenarios**:

1. **Given** a posted job, **When** freelancers mark interested, **Then** studio sees an Interested list with portfolio entry points—no phone before reveal rules.
2. **Given** several interested, **When** studio picks one, **Then** only that person proceeds toward lock; others get not-selected notice; calendars of unpicked stay unlocked.
3. **Given** studio chooses no one, **When** they start round 2, **Then** they can invite again / reopen interest without treating prior interest as hired.
4. **Given** Instant mode from MVP, **When** studio wants careful pick-after-interest, **Then** this interest path is used instead of Instant race semantics.

---

### User Story 3 — Two-way favorites + date check strip (Priority: P2)

Studios favorite freelancers; freelancers favorite studios. On a **selected date**, a bottom **Favorites** strip (like phone favorites) shows saved people for a **quick availability check** on that date, then optional direct check (US1).

**Why this priority**: Speeds Path B; builds trust loops; roster today is studio→talent only.

**Independent Test**: Both roles can add/remove favorite; on calendar date, strip shows favorites; tap shows free/busy/booked for that date without opening full Find crew.

**Acceptance Scenarios**:

1. **Given** studio view of a freelancer, **When** they favorite, **Then** that person appears under Favorites (plain label—not “roster”).
2. **Given** freelancer view of a studio, **When** they favorite, **Then** that studio appears in their favorites list.
3. **Given** a selected shoot/home date, **When** favorites strip is shown, **Then** tapping a favorite shows availability for that date in plain words.
4. **Given** en/te/hi, **When** viewing these surfaces, **Then** UI says Find crew / Favorites (or matching te/hi)—not Lookbook / Roster as primary words.

---

### Edge Cases

- Interest + direct check both open for same person → one clear status (interested vs direct-check pending); no double deposit.
- Round 2 while prior round still “interested” → prior round closed or expired with not-selected notices.
- Favorite removed while strip visible → strip updates; no crash.
- No favorites → strip empty state with hint to save from Find crew.
- Freelancer busy on selected date → strip/check shows busy; studio can still message per product rules but not falsely shown as free.
- Long te/hi labels on strip; targets stay ≥44.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Studio MUST be able to send a **direct check** to a named freelancer for a job (dates/role context).
- **FR-002**: Freelancer MUST be able to accept or pass a direct check; accept MUST NOT alone mean deposit-confirmed hire.
- **FR-003**: After direct-check accept, studio and freelancer MUST be able to continue to talk (chat) and then deposit lock per existing pay rules.
- **FR-004**: Studio MUST be able to collect **interested** freelancers for a job without locking calendars on interest alone.
- **FR-005**: Studio MUST review an Interested list and **pick exactly one** person to advance toward deposit, or pick none and start **round 2**.
- **FR-006**: Unpicked interested freelancers MUST receive a clear not-selected outcome; interest MUST NOT lock availability.
- **FR-007**: Studios MUST favorite/unfavorite freelancers; freelancers MUST favorite/unfavorite studios.
- **FR-008**: On a selected date, a Favorites strip MUST support quick availability check for favorited counterparts (role-appropriate).
- **FR-009**: User-visible primary labels MUST use plain language: **Find crew** and **Favorites** (en) with matching te/hi—not Lookbook/Roster as primary chrome.
- **FR-010**: Peer phone numbers MUST NOT appear on Find crew, Interested, Favorites strip, or interest notices beyond existing reveal rules.
- **FR-011**: Lists (Find crew, Interested, Favorites) MUST paginate / bound page size—no fetch-all.
- **FR-012**: This feature MUST NOT use Instant “first accept wins” semantics for the interest-pool path.
- **FR-013**: Admin web unchanged; Android-only UX for these flows.
- **FR-014**: Notifications for interest / not-selected / direct check MUST go through notification ports/adapters when sent.

### Key Entities

- **DirectCheck**: Studio→freelancer named request for a job; statuses pending / accepted / passed / expired.
- **InterestSignal**: Freelancer marks interested on a job; not a hire.
- **InterestRound**: Round number for a job’s interest collection; round 2+ after studio picks none.
- **StudioPick**: Studio selects one interested (or direct) candidate to advance to deposit.
- **FavoriteLink**: Directed favorite (studio→talent or talent→studio).
- **DateAvailabilityHint**: Free / busy / booked (plain) for one person on one date for strip check.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Untrained studio completes direct-check → accept → see next step (chat or deposit) in ≤ 3 minutes on happy path.
- **SC-002**: With ≥2 interested freelancers, studio can pick one and others are not treated as hired in 100% of test runs.
- **SC-003**: After “no one,” studio can start round 2 without reinstalling or support help.
- **SC-004**: Both roles can favorite and see the other in Favorites within ≤ 30 seconds.
- **SC-005**: On a selected date, availability for a favorite is understandable in ≤ 10 seconds (plain free/busy/booked).
- **SC-006**: Cold check: primary chrome does not show Lookbook or Roster as the main English labels.
- **SC-007**: Customer-perspective Pass on “know next tap” for direct check and interest pick paths.

## Assumptions

- Existing Ranked/Instant remain available where useful; interest-pool is the careful alternative to Instant race.
- Find crew = former lookbook surface; Favorites = former roster surface (routes may keep old paths).
- Demo/seed data may supply favorites, interested lists, and availability marks.
- Deposit % and reveal rules from MVP unchanged.
- “Talk” means existing job chat entry once rules allow—not a new chat stack in this feature unless missing.

## Out of Scope

- Open broadcast to all nearby freelancers without invite/match bounds
- Changing deposit percentage or Razorpay integration details
- Admin ban/refund tooling on mobile
- Full ML ranking redesign
- Native media upload
