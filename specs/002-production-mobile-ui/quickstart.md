# Quickstart validation — 002 Production Mobile UI

Prove wireframe-parity UX and reachable MVP flows.  
Refs: [spec.md](./spec.md), [contracts/](./contracts/), `wireframes/index.html`.

## Prerequisites

```bash
npm install
cd apps/mobile
npx expo start --clear
```

Emulator or Pixel running → press `a`.  
Dev login: phone `+919876543210`, OTP `123456` (stub auth).

Open wireframes beside the app for visual compare.

---

## Scenario A — Navigation chrome

1. Login as Studio.  
2. Open Hire → Lookbook → Deposit (or as far as stack goes).  
3. On each nested screen, tap **Back** in header.

**Expect**: Back present on 100% of non-root screens; locale unchanged; no dead ends.

---

## Scenario B — Studio hire (P1)

1. Studio home: primary CTA = New call sheet.  
2. Call sheet: add **two** function dates.  
3. Lookbook: card/thumbnail layout + skeleton if loading; no phone numbers.  
4. Offer type: Ranked vs Instant explained.  
5. Deposit: amount visible before pay CTA.

**Expect**: ≤ 5 minutes; te/hi still OK after language switch in settings.

---

## Scenario C — Freelancer (P1)

1. Role Talent.  
2. Calendar: toggle Open/Busy — both color and label.  
3. Offers: Accept/Pass large; countdown if offered.  
4. Booking: deposit status plain language.

**Expect**: Customer-perspective Pass for clarity.

---

## Scenario D — Reachability checklist

Confirm entry points exist for: studio profile, roster, queue, offer status, chat, review, talent profile, portfolio, settings language.  
Confirm **no** ban/refund admin UI in the app.

---

## Scenario E — Customer-perspective gate

Run `.cursor/agents/customer-perspective.md` for Studio (home/lookbook/deposit) and Freelancer (calendar/offers).  

**Expect**: PASS on scorecard items 1–7 for those screens.

---

## Post-change gate

After UI code changes: `.specify/checklists/post-change-security-memory.md`  
(Security: no PII in lookbook; Memory: list recycling / no leaky listeners.)
