# Feature Spec — 001 MVP Android (+ Admin Web)

**Status:** Draft complete for SDD  
**Constitution:** `.specify/memory/constitution.md`  
**Wireframe reference:** `wireframes/index.html` (UX must meet or beat this)  
**Related research specs:** `specs/00-*.md` … `specs/10-*.md`

---

## 1. Problem

Indian wedding/event photo-video studios staff overflow crew via WhatsApp/Instagram. That causes no-shows, double booking, unknown quality, and slow Saturday fills. Freelancers miss work because they must monitor groups constantly.

## 2. Vision

**Frame With Me** lets studios hire assistants, second shooters, leads, cine, and drone via mobile — availability calendar, lookbook search, ranked/instant offer queues, UPI deposit, chat, reviews — with Telugu/Hindi/English UI. Platform ops manage trust via a **separate admin web app**.

## 3. Users & goals

| Persona | Goals |
|---|---|
| Studio | Fill a role in minutes; prefer trusted roster; pay deposit; chat; review |
| Freelancer | Set open days; get offers; accept/decline; get paid deposit signal; chat; review |
| Platform admin (web) | Ban/suspend; force-cancel jobs; refund deposits; verify profiles; audit |

## 4. Out of scope (MVP)

- iOS
- Uber-style broadcast to all nearby as default
- Couple-facing booking / full studio CRM / GST invoices
- WhatsApp Business Cloud API (design for later via port)
- Auto-translate of chat/notes
- Tamil/Kannada UI
- Admin inside Android app

## 5. User journeys (acceptance)

### J1 — First-time studio (Hyd)
1. Install / open app (emulator or Pixel)  
2. Choose language EN/TE/HI  
3. Register phone + OTP  
4. Choose Studio (or Both)  
5. Create call sheet (multi-function dates OK)  
6. Lookbook search → queue → Ranked or Instant offer  
7. On accept → pay UPI deposit → Confirmed  
8. Chat + later review  

**Accept:** Completable without training in ≤ 5 minutes on a happy path.

### J2 — Freelancer calendar & offer
1. Language → register → Freelancer  
2. Mark days Open/Busy on calendar  
3. Receive offer (push + optional wa.me)  
4. Accept/Pass within timer  
5. See booking; calendar auto-Busy when confirmed  

**Accept:** Calendar and offer decision are obvious in chosen language.

### J3 — Admin trust action
1. Admin logs into web  
2. Finds user by phone/name  
3. Suspends user with reason  
4. User cannot login; removed from search; open offers cancelled  
5. Action appears in audit log  

## 6. Functional requirements (summary)

Full FR IDs remain in `specs/03-functional-requirements.md`. MVP MUST include:

| Area | Requirements |
|---|---|
| Auth | Phone OTP; role Studio/Talent/Both |
| i18n | en, te, hi; picker; Noto fonts for te/hi |
| Profiles | Talent: rates INR/day, gear, radius, portfolio (paged); Studio profile |
| Calendar | Open/Busy; confirmed jobs force Busy |
| Hire | Call sheet; lookbook; favorites/roster; filters |
| Offers | Ranked exclusive queue + Instant; timers; auto-advance |
| Pay | Razorpay deposit (~25%); confirm on pay |
| Chat | Per-job thread; push on message |
| Reviews | Two-way after complete |
| Notify | FCM + wa.me via NotificationPort |
| Admin web | Ban, force-cancel, refund flag, verify, audit |
| Perf | Paginated lists; skeletons; no full-table loads |

## 7. Non-functional requirements

| ID | Requirement |
|---|---|
| NFR-SEC-1 | Security & PII per constitution §I |
| NFR-MEM-1 | No listener/timer leaks; post-change checklist |
| NFR-PERF-1 | List endpoints paginated; default page ≤ 20 |
| NFR-I18N-1 | All user-visible chrome via i18n keys |
| NFR-PORT-1 | Notifications/payments behind ports |
| NFR-TEST-1 | Domain offer/payment/auth heavily unit-tested |
| NFR-UX-1 | Customer-perspective gate before done |
| NFR-UI-1 | Shared design system; enterprise consistency |

## 8. Offer state machines

**Ranked:** QUEUED → OFFERED(n) → ACCEPTED → DEPOSIT_PENDING → CONFIRMED  
Decline/Expire → next n+1; empty → UNFILLED. At most one OFFERED at a time.

**Instant:** parallel OFFERED; first ACCEPTED wins; others EXPIRED_LOST → deposit → CONFIRMED.

## 9. Data principles

- Soft-delete / suspend flags preferred over hard-delete where audit needs history  
- Availability queries must be indexed for city + date + role  
- Portfolio media stored in object storage; list returns thumbnails only  

## 10. Success metrics (Hyd, 90 days)

| Metric | Target |
|---|---|
| Active studios | 40–60 |
| Freelancers | 200+ |
| Offer → confirm fill rate | ≥ 50% then ≥ 60% |
| Deposit completion after accept | ≥ 70% |
| Crash-free sessions | ≥ 99% |

## 11. Customer-perspective principles

- Primary CTA always obvious  
- Fewer taps than WhatsApp group hiring for the happy path  
- Errors in plain language (localized)  
- Never surprise-charge; deposit amount shown before pay  
- Language switch doesn’t reset navigation stack unexpectedly  

## 12. Open decisions (defaults locked for MVP)

| Topic | Decision |
|---|---|
| Deposit % | 25% default |
| Instant vs Ranked default | Ranked |
| Nearby open broadcast | Not in MVP |
| Admin surface | Web only |
| Phone reveal | Optional P1; chat first |
| Privacy policy URL | Provisional `https://framewithme.app/privacy` (ops may replace before Play submit; same path must stay valid or redirect) |
| Deposit refund windows | See §13 (MVP product defaults; counsel review tracked as ops follow-up, not a blocker for implement) |
| Calendar granularity | **Superseded by `003-creative-dayboard`**: hour windows + multi-block/day; MVP day Open/Busy remains until 003 ships |


---

## 13. Deposit & refund copy (MVP defaults)

User-facing deposit screens MUST show amount **before** pay. Refund behavior for MVP:

| Case | Policy (user-visible summary) |
|---|---|
| Studio cancels ≥ 48h before first function date | Full deposit refund flagged for ops within 5–7 business days |
| Studio cancels < 48h before first function date | Deposit retained unless admin overrides with reason |
| Talent no-show / talent cancels after confirm | Studio may receive deposit back (ops refund flag); talent may receive no-show strike |
| Platform force-cancel (admin) | Deposit refund-flagged; both parties notified |

Copy keys live in i18n (`pay.deposit*`, `pay.refund*`). Auto-payout automation is out of scope; admin **refund flag** is the ops action.

---

## 14. Privacy, DPDP & account lifecycle

- **Privacy policy URL**: `https://framewithme.app/privacy` (provisional; publish before Play production track).
- **In-app**: Settings link opens this URL; store listing uses the same URL.
- **Account deletion / export (DPDP-oriented)**: User may request delete or data export from Settings (P1 FR-AUTH-05). MVP plan:
  - Soft-suspend immediately; PII scrub or anonymize within 30 days except records legally retained (payments audit, dispute).
  - Export: JSON of profile, jobs summary, reviews (no other users’ phones).
  - Admin actions that touch user data remain in audit log.

---

## 15. Security requirements (design lock)

| ID | Requirement |
|---|---|
| SEC-RLS-1 | All user-owned tables use Supabase RLS; service role only on edge/admin |
| SEC-PII-1 | Lookbook/search responses MUST NOT include peer `phone_e164` until reveal rules allow (MVP: chat first) |
| SEC-OTP-1 | OTP codes MUST NOT appear in app logs, analytics, or error reports |
| SEC-PAY-1 | Razorpay webhooks MUST verify signature; handlers idempotent |
| SEC-ADM-1 | Admin routes require allowlist/`admin` claim; no ban/refund UI in Android |
| SEC-AUD-1 | Suspend, force-cancel, refund-flag, verify write `AdminAction` audit rows |
| SEC-STO-1 | Storage buckets not publicly listable; signed/thumbnail URLs for media |
| SEC-ENV-1 | Committed env examples use placeholders only — never real keys |

---

## 16. UX acceptance (wireframe-backed)

Design MUST meet or beat `wireframes/index.html`. Pre-implement design review confirms:

| Area | Acceptance |
|---|---|
| Language | First-run language screen before long forms; EN/TE/HI; Noto for te/hi |
| Studio home | “New call sheet” is primary gel CTA |
| Lookbook | Portfolio/work-first cards, not spreadsheet rows |
| Queue | Ordered crew queue with clear priority |
| Offer style | Ranked vs Instant explained in plain language on offer-type screen |
| Deposit | Amount (e.g. ₹3,750) visible before pay |
| Errors | Localized, plain-language keys (no raw stack traces) |
| Calendar | Open vs Busy distinct by color **and** label |
| Offer inbox | Countdown readable; Accept / Pass large primary/secondary |
| Bookings | Deposit status shown simply (pending / paid) |
| Navigation | Always back or next; no dead-end screens in J1–J2 |
| Quality | Cinema-set visual language; fewer taps than WhatsApp group hiring for happy path |

Runtime device QA remains in tasks (customer-perspective passes) but does **not** block `/speckit-implement` once this design lock is checked.
