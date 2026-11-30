# Quickstart validation — 001 MVP Android

Runnable checks that prove J1–J3 after implementation.  
Details: [data-model.md](./data-model.md), [contracts/](./contracts/), [spec.md](./spec.md).

---

## Prerequisites

- Node 20+, npm or pnpm  
- Android emulator **or** USB Pixel with debugging  
- Supabase project (local CLI or cloud) with env from `apps/mobile/.env.example`  
- Razorpay test keys (dev client build — not Expo Go for deposit)  
- Optional: FCM credentials for push

---

## Setup (once monorepo exists)

```bash
# from repo root
pnpm install   # or npm install
cp apps/mobile/.env.example apps/mobile/.env
cp apps/admin/.env.example apps/admin/.env
# apply supabase/migrations
pnpm --filter mobile start
pnpm --filter domain test
```

Admin:

```bash
pnpm --filter admin dev
```

---

## Scenario A — Domain machines (no device)

```bash
pnpm --filter domain test
```

**Expect**: Ranked advance on decline/expire; instant first-accept wins; deposit confirm → auto-busy; moderation suspend cascade unit tests green.

---

## Scenario B — J1 studio happy path (seeded talent)

1. Launch mobile (`expo start` → Android).  
2. Pick language **te** or **hi**, complete OTP (test number).  
3. Choose **Studio**.  
4. Create call sheet with multi-function dates.  
5. Lookbook → add to queue → **Ranked** offer.  
6. (Seed or second device) Accept offer.  
7. Pay test UPI deposit — amount visible **before** pay.  
8. Land on Confirmed; open chat.

**Expect**: ≤ 5 minutes; all chrome localized; no crash; lists paginated.

---

## Scenario C — J2 freelancer calendar & offer

1. Register as **Talent**; set rates/gear.  
2. Mark tomorrow **Open** on calendar.  
3. Receive offer (push and/or wa.me).  
4. Accept within timer.  
5. After deposit confirm, calendar day is **Busy**.

**Expect**: Accept/Pass obvious in chosen language; timer visible.

---

## Scenario D — J3 admin suspend

1. Open admin web; sign in as allowlisted admin.  
2. Search user by phone/name.  
3. Suspend with reason.  
4. Verify: mobile cannot use session; user absent from lookbook; open offers cancelled; audit row exists.

**Expect**: No equivalent controls in Android app (grep `apps/mobile` for suspend/refund admin UI → none).

---

## Scenario E — Memory / security smoke

- Open job chat → leave screen → confirm Realtime unsubscribe (no lingering channel in logs).  
- Confirm `.env` secrets not committed.  
- Confirm lookbook payload has `thumbUrl` only (no full-res, no peer phone).

Run `.specify/checklists/post-change-security-memory.md` after code changes.

---

## Customer-perspective gate

Before calling a vertical slice done, run `.cursor/agents/customer-perspective.md`:

- Hyd studio hire without training?  
- Freelancer calendar/offers clear?  
- te/hi first-class?  
- Feels simpler than WhatsApp groups?
