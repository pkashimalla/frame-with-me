# Feature Specification: Portfolio Profiles (Studio & Freelancer)

**Feature Branch**: `005-portfolio-profiles`

**Created**: 2026-10-28

**Status**: Draft

**Input**: User description: "Studio portfolio and freelance portfolio there fill with dummy information as of now and, have provisioning for freelancer to update his gear and also provide instagram link or you tube link, so that if anyone wants to review his profile, app should open respective apps just like how other apps do open them, later in future we will provide flexibility for them to have their specific edits/videos/shorts etc in this app itself - this near future scope probably initially we just do minimal and required jobs and later they should be able to maintain their entire profile here itself."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View studio and freelancer portfolios with placeholder work (Priority: P1)

A studio user opens a studio portfolio screen and sees a credible, filled-out portfolio (name, city, about, and sample work thumbnails) using **dummy / placeholder content** so the product feels complete while real media upload is deferred. A freelancer (talent) opens their own portfolio and sees the same quality of placeholder work plus identity fields. When a studio reviews a freelancer before hiring (from lookbook or roster), they see that freelancer’s public portfolio view with the same structure—still dummy media for now—so review is possible without waiting for in-app uploads.

**Why this priority**: Empty profiles kill trust. Reviewers need *something* to look at; dummy content unblocks hire and demo flows until native media hosting ships.

**Independent Test**: Open studio portfolio and talent portfolio from home/profile entry points; both show non-empty dummy identity + work grid; opening another talent’s profile from lookbook shows a public portfolio view without phone/PII beyond what reveal rules already allow.

**Acceptance Scenarios**:

1. **Given** a signed-in studio, **When** they open Studio portfolio / profile showcase, **Then** they see dummy studio identity (name, city, about) and a paged grid of placeholder work thumbnails (not an empty state).
2. **Given** a signed-in freelancer, **When** they open Freelancer portfolio, **Then** they see dummy talent identity and a paged placeholder work grid suitable for demo review.
3. **Given** a studio reviewing talent from lookbook/roster, **When** they open that talent’s profile portfolio, **Then** they see the public portfolio (identity summary + work grid + gear + social affordances when present) without peer phone until existing reveal rules allow.
4. **Given** either portfolio list, **When** many placeholder items exist, **Then** the UI loads a page at a time (or capped page size) and does not fetch “all media forever” into memory on first paint.

---

### User Story 2 - Freelancer updates gear list (Priority: P1)

A freelancer maintains the gear they bring to set (camera bodies, lenses, lights, drone, other) so studios can judge fit before offer. Edits save on the freelancer’s profile and appear on the public portfolio view others use when reviewing them.

**Why this priority**: Gear is a core hire signal for wedding/event crew; user explicitly required provisioning now even while media stays dummy.

**Independent Test**: As talent, edit gear fields, save, reopen profile and public view; updated gear is visible. Studio view of same talent shows the updated gear without edit controls.

**Acceptance Scenarios**:

1. **Given** a freelancer on their profile/portfolio edit surface, **When** they add, change, or remove gear items across standard categories (bodies, lenses, lights, drone flag/other notes), **Then** they can save and see the updated gear on their own portfolio.
2. **Given** a studio viewing that freelancer’s public portfolio, **When** gear has been saved, **Then** gear is displayed read-only (badges or list) and the studio cannot edit it.
3. **Given** empty gear categories, **When** the public profile is viewed, **Then** the UI shows a clear empty/minimal gear state without breaking layout (not a crash or blank screen).

---

### User Story 3 - Instagram and YouTube links open native apps when reviewing a profile (Priority: P1)

A freelancer can add optional Instagram and/or YouTube profile (or channel) links on their portfolio. Anyone reviewing that profile can tap Instagram or YouTube and the device opens the **respective installed app** to that profile/channel when possible—matching how other mobile apps hand off to Instagram/YouTube—falling back to the mobile browser if the app is not installed or cannot handle the link.

**Why this priority**: Until in-app edits/videos/shorts exist, external social is the real portfolio. Deep handoff is the review path studios already expect.

**Independent Test**: Talent saves valid Instagram and YouTube links; viewer taps each; Instagram/YouTube app opens when installed, otherwise browser opens the public URL; invalid/empty links are not offered as tappable actions (or show a clear error without crashing).

**Acceptance Scenarios**:

1. **Given** a freelancer editing their portfolio, **When** they enter Instagram and/or YouTube links (or handles that resolve to those services), **Then** they can save and see social actions on their public portfolio.
2. **Given** a viewer on a talent portfolio with Instagram set, **When** they tap Instagram, **Then** the Instagram app opens to that profile if installed; otherwise the system browser opens the Instagram web URL.
3. **Given** a viewer on a talent portfolio with YouTube set, **When** they tap YouTube, **Then** the YouTube app opens to that channel/profile if installed; otherwise the browser opens the YouTube web URL.
4. **Given** a talent with neither link set, **When** a viewer opens the portfolio, **Then** Instagram/YouTube actions are hidden or disabled (no dead buttons that pretend to open apps).
5. **Given** a malformed link the app cannot trust, **When** the talent tries to save or a viewer taps, **Then** the product rejects or ignores unsafe URLs (only Instagram/YouTube destinations) and shows a clear message—no arbitrary URL open that could phish reviewers.

---

### User Story 4 - Minimal now; full in-app profile media later (Priority: P2 / deferred boundary)

Product messaging and scope make clear that **in-app** upload/management of personal edits, videos, shorts, and full profile media is **near-future**, not this slice. This feature only ships dummy showcase media + gear + social handoff. Later, freelancers (and studios) should maintain their entire profile—including native media—inside Frame With Me without relying on Instagram/YouTube alone.

**Why this priority**: Bounds MVP so implementers do not build storage/upload pipelines prematurely while still documenting the intended destination.

**Independent Test**: Spec/plan/out-of-scope list excludes in-app media library CRUD; UI may show a short “coming soon” or omit upload CTAs rather than shipping half-broken upload.

**Acceptance Scenarios**:

1. **Given** this feature release, **When** a freelancer seeks to upload their own video/edit/short into the app, **Then** that capability is not required (absent or clearly marked future)—dummy thumbnails remain the in-app work grid.
2. **Given** product docs for this feature, **When** future work is planned, **Then** “native portfolio media + full profile maintenance in-app” is listed as follow-on scope, not forgotten.

---

### Edge Cases

- Freelancer clears Instagram or YouTube after save → public actions disappear on next view.
- Device has neither Instagram/YouTube app nor working browser → user sees a clear failure message; app does not crash.
- Very long gear lists → display remains scrollable/paginated; no unbounded memory load of unrelated profile blobs.
- Studio portfolio in this slice may remain mostly showcase + identity with dummy work; studio gear editing is out of scope unless already present elsewhere.
- Switching language (en/te/hi) → all new portfolio/gear/social labels and errors use translations (no hardcoded English-only strings).
- Reviewer must not see peer phone/email solely because they opened portfolio (existing reveal/deposit rules still apply).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a **studio portfolio / showcase** view that displays identity summary and a non-empty **dummy** work grid suitable for demo and early hire review.
- **FR-002**: System MUST provide a **freelancer portfolio** view (own and public-as-reviewed) with identity summary, dummy work grid, gear section, and optional social actions.
- **FR-003**: Dummy / placeholder portfolio media MUST be used for in-app work grids in this release; real user upload of edits/videos/shorts is out of scope (see FR-012).
- **FR-004**: Freelancers MUST be able to create, update, and clear their **gear** (at least: bodies, lenses, lights, drone presence or note, other) from a profile/portfolio edit surface.
- **FR-005**: Public talent portfolio MUST show saved gear read-only to studios and other allowed viewers.
- **FR-006**: Freelancers MUST be able to save optional **Instagram** and/or **YouTube** links (or service handles normalized to those destinations) on their portfolio.
- **FR-007**: When a viewer taps Instagram or YouTube on a talent portfolio, the app MUST attempt to open the **native Instagram or YouTube app** for that profile/channel when available, otherwise fall back to the public web URL in the system browser.
- **FR-008**: Social open actions MUST only target Instagram or YouTube destinations; arbitrary third-party URLs MUST NOT be launched from these controls.
- **FR-009**: If a social link is missing, the corresponding action MUST NOT appear as a working control that fails silently.
- **FR-010**: Portfolio work grids MUST load on demand / paged (constitution list discipline)—never load unbounded media for first paint.
- **FR-011**: All new user-visible copy for this feature MUST be available in English, Telugu, and Hindi via the existing i18n approach.
- **FR-012**: In-app upload and management of personal portfolio edits, videos, and shorts, and “maintain entire profile media here,” MUST be treated as **near-future follow-on**—not delivered in this feature.
- **FR-013**: Portfolio views MUST NOT expose peer phone/email beyond existing reveal rules; portfolios remain sensitive PII surfaces (no logging of full social tokens or unrelated secrets).
- **FR-014**: Studio users reviewing talent MUST reach portfolio from existing hire paths (e.g. lookbook/profile entry) without requiring admin tools; admin ban/refund controls remain web-only and out of this feature.

### Key Entities

- **StudioPortfolio**: Studio identity showcase (name, city, about) plus placeholder work items for display.
- **TalentPortfolio**: Freelancer identity showcase, placeholder work items, gear inventory, optional Instagram link, optional YouTube link.
- **GearInventory**: Structured list of equipment categories the freelancer brings (bodies, lenses, lights, drone, other).
- **SocialProfileLink**: Optional Instagram or YouTube destination used only for external app/browser handoff when reviewing a talent.
- **PortfolioWorkItem (placeholder)**: Dummy thumbnail/title used until native media library exists.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In a demo session, an untrained reviewer can open a studio portfolio and a freelancer portfolio and see non-empty identity + work content in under 30 seconds from the home/profile entry (no empty dead ends).
- **SC-002**: A freelancer can add or change at least three gear items and save successfully in under 2 minutes; a studio then sees those items on the public portfolio without editing them.
- **SC-003**: On a device with Instagram installed, tapping Instagram from a talent portfolio opens Instagram (or documented equivalent handoff) for that profile in under 3 seconds of user perception; same for YouTube when installed.
- **SC-004**: On a device without those apps, tapping social still reaches the correct public web profile in the browser without app crash, in under 5 seconds of user perception.
- **SC-005**: 100% of new portfolio/gear/social labels and error strings used in acceptance tests exist in en, te, and hi.
- **SC-006**: First paint of a portfolio work grid does not require loading an unbounded full media set (page size capped, e.g. on the order of tens of items per page).
- **SC-007**: Product scope for this release explicitly excludes in-app edit/video/short upload; follow-on “full profile media in-app” is documented so later planning can pick it up without re-litigating intent.

## Assumptions

- Dummy/placeholder images and copy are acceptable for studios and freelancers until a later feature adds real media storage and upload.
- Gear editing is required for **freelancers** in this slice; studio “gear” is not a primary requirement here.
- Instagram and YouTube are the only external portfolio handoff targets in this slice (no Behance/Vimeo/WhatsApp portfolio links yet).
- Opening “the respective apps” means standard OS handoff: prefer installed app, else browser—same pattern users know from other Android apps.
- Persistence may start as local/dev-friendly storage wired behind profile ports; production sync can follow existing backend plans without blocking UI.
- Existing lookbook, talent profile, studio profile, and portfolio routes are extended or composed rather than inventing a parallel admin surface on Android.
- Full profile maintenance (rates, availability, verification, native media library) remains split across current and future features; this slice focuses on portfolio showcase + gear + social handoff.
- Near-future follow-on will add in-app edits/videos/shorts and richer self-serve profile editing so freelancers need not rely solely on Instagram/YouTube.

## Out of Scope (this feature)

- Uploading, hosting, or managing real portfolio photos/videos/shorts/edits inside the app
- Embedding Instagram/YouTube feeds or scraping social media content into the app
- Additional social networks beyond Instagram and YouTube
- Admin web tools for portfolio moderation (may come later on admin web only)
- Changing deposit/reveal/chat rules for phone numbers
- Calendar, offers, payments, or dayboard behavior (owned by other features)
