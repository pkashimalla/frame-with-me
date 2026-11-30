# Product spikes — literacy & word-of-mouth (India craft)

**Feature folder**: `010-unified-crew-network` · **Audience lens**: busy Hyderabad / India wedding photo-video crews; often 12th / diploma; WhatsApp-first; recommend by *izzat* and ease, not by feature lists.

**Rule**: Ship **unified network + calendar Hire help / Find work** first (010 P1–P2). Spikes below are **follow-on / demo-able slices**, not blockers for unification.

---

## Cultural constraint (hard) — no money on Status

Indian craft users **do not** like putting money talk on WhatsApp Status (₹ amounts, “deposit locked”, “got paid”, day rate). That framing kills share intent.

**Izzat share MUST be about the program / shoot life**, the way they already brag to friends:
- **Going** — “Chennai jaa raha hoon program ke liye”
- **On set / in progress** — quick clip or still from the function, shared mid-day
- **Wrap / completed** — “Program complete” / shoot done pride

**Never on share surfaces**: rupees, deposit, UPI, “booked for ₹…”, payment success copy.

Deposit and pay stay private inside the hire flow (trust + clarity for the parties) — just not the viral moment.

---

## Effort vs word-of-mouth (vs current shell)

| Rank | Idea | Effort | WoM impact | Literacy fit | Fits today’s shell |
|---:|---|---|---|---|---|
| **1** | **Izzat share** (go / on-set clip / wrap) | Low–Med | **Very high** | High (Status = craft life) | Calendar job day + dayboard / booking active states |
| **2** | **Bol ke bharo** (voice → Hire help draft) | High (Med stub) | High | **Very high** | Hire help entry already on home |
| 3 | Reel lookbook (swipe face + clip) | Med | High | High | Find crew tab; AI auto-cut later |
| 4 | Kal ka set (picture dayboard) | Med–High | Med | High | dayboard exists; overlaps with on-set share |
| 5 | Set buddy (always-on agent) | High | Med | Very high | Overlay everywhere — after 1–2 prove value |

**Top 2 for next spike work**: **Izzat share** + **Bol ke bharo**.

---

## Spike A — Izzat share: program moments (P0 among follow-ons)

### One-liner
One-tap share for **going to the program**, **clip while it’s on**, and **program complete** — Status-ready craft pride, never money.

### Share moments (product)

| Moment | When | What they share | Example plain line (en / te/hi via `t()`) |
|---|---|---|---|
| **Going** | Booking day is today/soon; user on way | Card or short clip + place/city | “Going to Chennai for a program” |
| **In progress** | Shoot day active / dayboard open | User-taken **clip or still** + light brand frame | “On set · Haldi” (no ₹) |
| **Complete** | User marks wrap / shoot done | Pride card + optional best still | “Program complete” |

Deep link to app OK; optional short AI voice line in te/hi/en **about the day/place**, never about pay.

### Happy path (demo)
1. Open an **active** booking (or seed “today’s program”).
2. Big actions: **Going** / **Share clip** / **Program complete** (labels via i18n; craft-plain).
3. **Going** → status card (city/program type from job; **strip any rate/deposit fields**).
4. **Share clip** → camera/gallery → light frame → OS share → WhatsApp.
5. **Program complete** → wrap card (no money) → share.
6. Fallback: share still works offline with local template; gen polish optional via adapter.

### Non-goals (spike)
- Full referral rewards ledger
- In-app public feed / social wall
- Requiring share to finish the shoot
- Auto-posting without user confirm
- Any money, deposit, or rate on card/clip overlay

### Ports
- Share via OS share (no peer phone scrape)
- Camera/gallery via normal device APIs; gen image/voice behind **adapter**
- Card payload: place, date, role/craft vibe, user-chosen media — **MUST exclude** amounts and payment state

### Success sniff test
Customer Perspective: “Would I put this on Status next to my usual ‘Chennai program’ story?” → yes.  
Fail if card shows ₹ / deposit / “got paid”. Cold user finds Share in &lt;3s on shoot day.

---

## Spike B — Bol ke bharo (P1 among follow-ons)

### One-liner
Hire help starts with a **mic**: speak the need; agent fills a draft; user confirms with one big tap (typing path always remains).

### Happy path (demo)
1. From calendar home → Hire help → prominent **Bol ke bharo** / mic.
2. User speaks Hinglish / TE / HI (e.g. “Saturday Haldi, two second shooters, 3k, LB Nagar”).
3. UI shows draft chips: date, role, rate, place (whatever parsed); agent may **read back** short confirmation.
4. User edits chips if wrong → **Confirm** → existing Favorites / Find crew / queue / offer flow.
5. Offline or STT fail → fall back to current form fields; no dead end.

Note: Rate may appear in the **private hire draft** (needed to hire). It must **not** flow into Izzat share cards.

### Non-goals (spike)
- Fully autonomous offering without confirm
- Replacing Find work offers with voice-only
- Perfect NLU for every dialect on day one (stub: fixed parse or server mock is OK for spike)

### Ports
- Speech / NLU / TTS only via **ports/adapters** (constitution)
- Job draft still goes through domain hire validation (conflicts, self-hire, deposit = hirer)

### Success sniff test
Customer Perspective: “Can I hire without feeling like filling a bank form?” → yes. Confirm draft before money/offers.

---

## Parking lot (do not start until A+B prove)

- **Reel lookbook** — vertical Find crew cards; gen AI reel-from-gallery later.
- **Kal ka set** — photo + voice dayboard briefing for crew (may merge with in-progress share later).
- **Set buddy** — thin coach on empty states only after voice + share exist.

---

## Suggested next feature folder

**Promoted**: [specs/012-izzat-status-share/](../012-izzat-status-share/spec.md) — in-app camera + WhatsApp Status; Going / On set / Program complete; **money-off-Status** hard FR. Voice hire (“Bol ke bharo”) remains a later feature.
