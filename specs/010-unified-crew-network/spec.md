# Feature Specification: Unified Crew Network

**Feature Branch**: `010-unified-crew-network`

**Created**: 2026-10-31

**Status**: Implemented (see [plan.md](./plan.md) · [`../IMPLEMENTATION.md`](../IMPLEMENTATION.md))

**Input**: User description: "As per last discussion, implement the recommended model: photography vertical where anyone can post jobs and anyone can pick; drop hard Studio vs Freelancer gate; job-scoped hirer/worker; optional studio/solo profile flavor; calendar home with Hire help and Find work; keep favorites, checks, ranked offers, deposit; associations/elections later out of scope."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - One network, post or pick without picking a life role (Priority: P1)

A photographer (studio owner or solo) opens the app after phone login and lands on a **calendar-led home**. They are not forced to choose permanent “Studio” or “Freelancer” before they can hire or work. From home they see two clear actions: **Hire help** (post / fill a shoot need) and **Find work** (see and respond to offers or open needs). The same person can hire this week and take a second-shooter day next week.

**Why this priority**: Removes the false identity wall that blocks freelancers hiring freelancers and matches how Indian photo/video crews actually work. Without this, the product stays misaligned with the market.

**Independent Test**: After login, user reaches calendar home without a blocking Studio/Freelancer-only gate; can open Hire help and Find work from the same account; no dead-end that says only studios may post.

**Acceptance Scenarios**:

1. **Given** a newly verified user, **When** they finish onboarding, **Then** they reach calendar home without being locked into “post only” or “work only” forever.
2. **Given** a user who previously would have been “Freelancer,” **When** they tap Hire help, **Then** they can create a shoot need and invite or offer to others (same hire paths as today’s studio hire flows).
3. **Given** a user who previously would have been “Studio,” **When** they tap Find work (or open Offers), **Then** they can receive and accept/pass work when someone else hires them (if they marked availability).
4. **Given** the same user, **When** they hire on day A and accept work on day B, **Then** both flows succeed on one account without switching permanent role.

---

### User Story 2 - Job-scoped hirer and worker (Priority: P1)

Every shoot need has a clear **hirer** (who posts and pays the deposit signal) and **worker(s)** (who accept). Labels on that job show who is hiring whom. Profile may show an optional flavor badge (**Studio brand** or **Solo**), but that badge never blocks posting or accepting.

**Why this priority**: Trust and money only make sense if “who pays / who shows up” is per job, not per lifetime role.

**Independent Test**: Create a job as user A, accept as user B; UI and booking language identify A as hirer and B as worker; A is prompted for deposit; B’s calendar marks busy when confirmed.

**Acceptance Scenarios**:

1. **Given** user A posts a need and user B accepts, **When** deposit is due, **Then** A (hirer) is the one shown the amount before pay; B is not asked to pay the hire deposit.
2. **Given** a confirmed booking, **When** either party opens the job, **Then** they see who hired and who is working (plain India English).
3. **Given** a user with “Solo” flavor (or no flavor), **When** they post a job, **Then** posting succeeds the same as a “Studio brand” user.
4. **Given** posting a job for a date, **When** the job is only posted (not yet confirmed with a worker), **Then** the hirer’s calendar is **not** forced busy solely because they posted.

---

### User Story 3 - Home actions: Hire help and Find work (Priority: P2)

Calendar stays the emotional and practical center. Primary chrome offers **Hire help** (opens date/shoot flow first) and **Find work** (offers / availability-led entry). Secondary paths (Find crew, Favorites, messages, notifications, profile) remain available via existing shell patterns. Soft invite paths (Favorites, direct check, ranked/instant queues) remain preferred over blasting everyone nearby.

**Why this priority**: Customer clarity — two verbs beat two apps. Keeps prior calendar-first and dual-path hire value.

**Independent Test**: From home, Hire help reaches date/shoot entry in a few taps; Find work reaches offers or “how to get hired” without requiring a different account type.

**Acceptance Scenarios**:

1. **Given** calendar home, **When** the user taps Hire help, **Then** they land on a date/shoot-first flow (not a buried form).
2. **Given** calendar home, **When** the user taps Find work, **Then** they see offers and/or clear guidance to keep free days so they can be hired.
3. **Given** Hire help, **When** the user prefers trusted people, **Then** Favorites / direct check / ranked queue remain available (not removed by this feature).
4. **Given** shell tabs/header from prior chrome work, **When** roles unify, **Then** product labels stay craft-native (e.g. Find crew / Favorites) — not generic “Jobs/Network” social copy.

---

### User Story 4 - Literacy + word-of-mouth product spikes (Priority: P3 — follow-on)

Audience for Frame With Me in India photo/video is often **12th-pass / diploma / street-smart**, WhatsApp-native, not form-native. After the unified network ships, two **product spikes** (full detail in [product-spikes.md](./product-spikes.md)) raise attention and referral without changing the one-network model:

1. **Izzat share** — share **program life**, not pay: **going** (e.g. Chennai for program), **in-progress clip/still** from set, **program complete** wrap card. Status/WhatsApp via OS share; optional AI voice about day/place. **MUST NOT** show ₹, deposit, rates, or “got paid” on any share surface (India Status culture).
2. **Bol ke bharo** — big mic on Hire help: speak Hinglish/TE/HI need → agent drafts job fields → voice + big confirm before offers. (Private hire draft may include rate; that must not leak into izzat share.)

**Why this priority**: Core 010 is identity + verbs; these spikes are how less-formally-educated crews *feel* the app and recommend it. Money-on-Status was rejected as culturally wrong; craft/program moments match how they already brag.

**Independent Test**: Spike demos only — (A) on an active/seeded shoot day, user can share Going / clip / Complete artifacts with **zero money fields**; (B) voice stub produces a reviewable Hire help draft the user can edit/confirm. Neither blocks calendar home or Hire help / Find work happy paths.

**Acceptance Scenarios** *(spike / follow-on feature, not required to close 010 P1–P2)*:

1. **Given** an active booking / shoot day, **When** the user chooses Going, Share clip, or Program complete, **Then** a primary share path produces Status/chat-ready media with place/program vibe and app deep link, and **no** rupee, deposit, or payment copy appears on the shared artifact.
2. **Given** Hire help, **When** the user uses voice draft (spike), **Then** they see a reviewable job draft (date/role/rate/place as available) and must confirm before offers start; typing path remains available.
3. **Given** either spike, **When** network/AI is unavailable, **Then** the user still completes hire/book / basic local share via existing non-AI UI (graceful fallback).

---

### Edge Cases

- User tries to accept their own posted job → blocked with a clear message.
- User has no free days and opens Find work → empty/offers state explains marking free time; no crash.
- User posts then cancels before anyone accepts → no spurious busy on calendar; no deposit charged.
- Two users hire each other on different jobs the same week → both allowed; each job has its own hirer/worker.
- Optional flavor unset → treated as normal member; hiring and working still allowed.
- Legacy “Studio” / “Freelancer” / “Both” accounts → map into the unified network without forcing re-registration; preserve portfolio and favorites where possible.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST treat every signed-in craft user as a member of one photography/videography crew network who can both post needs and accept work, subject to availability and offer rules.
- **FR-002**: System MUST NOT require a permanent Studio-only or Freelancer-only mode to unlock posting or accepting.
- **FR-003**: System MUST allow optional profile flavor (at least Studio brand vs Solo / individual) that is display-only for trust/context and MUST NOT gate hire or work capabilities.
- **FR-004**: System MUST attach **hirer** and **worker** roles to each job/booking (job-scoped), visible to both parties in plain language.
- **FR-005**: System MUST charge / prompt hire deposit to the **hirer** of that job, with amount shown before payment.
- **FR-006**: System MUST provide calendar-led home with clear **Hire help** and **Find work** entry points for the same account.
- **FR-007**: System MUST keep existing trusted hire paths usable after unification: Favorites, direct check, and ranked/instant-style offering (as already specified in prior features).
- **FR-008**: System MUST NOT mark the hirer’s calendar busy solely because a job was posted; confirmed accepted work MUST mark the worker busy per existing booking rules.
- **FR-009**: System MUST prevent a user from accepting their own job posting.
- **FR-010**: System MUST present onboarding that explains the network in craft terms (hire and get hired) without a blocking forever-role picker; if a legacy role picker remains temporarily, choosing any option MUST still land in the unified capability set.
- **FR-011**: System MUST preserve en / te / hi user-facing strings via translation keys (no hardcoded English-only chrome for new copy).
- **FR-012**: System MUST NOT include association membership, election campaigns, or voting in this feature’s scope.
- **FR-013**: Default hire discovery MUST prefer known/trusted or queued offering over unrestricted “anyone nearby” broadcast as the primary path.

### Key Entities

- **CrewMember**: Signed-in photographer/videographer; can hire and work; optional flavor badge; portfolio and availability.
- **ProfileFlavor**: Optional Studio brand or Solo (individual) tag for display/trust context.
- **ShootNeed (Job)**: Posted by a hirer; dates/roles needed; links to offers and booking.
- **JobPartyRole**: Hirer or Worker on a specific job/booking (not a lifetime account mode).
- **Availability / Booking**: Free/busy and confirmed work; worker busy on confirm; post alone does not busy the hirer.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time user reaches calendar home and can open Hire help or Find work within 2 minutes of successful login (happy path, demo/seeded environment).
- **SC-002**: In usability checks, ≥ 8/10 photographers correctly state that the same account can both post a need and take work, without being told the answer.
- **SC-003**: Freelancer-hiring-freelancer happy path (A posts, B accepts, A pays deposit signal) completes without creating a second account or switching a permanent “studio mode.”
- **SC-004**: 100% of confirmed bookings in test scenarios show a clear hirer and worker; deposit prompt appears only for the hirer.
- **SC-005**: Customer-perspective gate passes for both “I mainly hire” and “I mainly take days” personas on the same shell (no tutorial required for the two primary verbs).
- **SC-006**: No user-facing primary chrome introduces LinkedIn-style Job/Network labels; craft labels remain.

## Assumptions

- Prior features remain foundation: calendar-first home, app shell chrome, dual-path hire + favorites, portfolios, logout/OTP, deposit concept, offers.
- “Find work” initially surfaces offers and availability guidance; a full public job board for random pickup is not required in this feature (aligned with prefer-trusted offering).
- Mapping legacy Studio / Freelancer / Both into unified members is in scope as product behavior; exact migration mechanics are a planning concern.
- Associations, campaigns, voting, and multi-country expansion stay explicitly out of scope for 010.
- Admin web remains the place for bans/refunds; mobile stays craft-user only.
- India English + te/hi remain the language bar; cinema-set emotional quality and ShootWith.Me calendar clarity remain UX north stars.
- Constitution product one-liner still says “studios with freelance crew”; this feature updates **product behavior** toward one network — constitution wording may be updated in a follow-on if stakeholders agree.
- Literacy / viral spikes (izzat share = program going/clip/wrap + voice hire) are **documented follow-ons** ranked in [product-spikes.md](./product-spikes.md); they must not delay unified home or job-scoped parties; izzat share MUST never put money on Status.

## Out of Scope

- Association directories, election campaigns, voting, member dues
- Couple-facing booking / full studio CRM
- Uber-style default broadcast to all nearby crew
- iOS as a required surface for this feature
- Replacing deposit, chat, or review systems wholesale
- Global payment rails beyond current India-first deposit story
- Full production speech-to-job NLU, always-on “Set buddy” agent, Reels auto-cut pipeline, and comic dayboard rebuild as **required** 010 deliverables (captured as ranked follow-ons in [product-spikes.md](./product-spikes.md); User Story 4 is intentional spike scope only)
