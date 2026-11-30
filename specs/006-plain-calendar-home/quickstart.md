# Quickstart validation — 006 Plain-Language Calendar Home

Prove plain labels, calendar homes, calendar-first hire, and day panels.  
Refs: [spec.md](./spec.md), [contracts/](./contracts/), [data-model.md](./data-model.md).  
UX reference: `shootwithme-ref/` (legend/day clarity; not form-first hire).

## Prerequisites

```bash
npm install
cd apps/mobile
npx expo start --clear
```

Emulator → `a`. Dev OTP: `123456`.

```bash
npm test --workspace=@frame-with-me/domain
```

Expect monthGrid / dayStatus suites green if added.

---

## Scenario A — Plain words (SC-001 / SC-005)

1. Studio home in English.  
2. Switch te / hi.

**Expect**: Primary CTA reads like Hire help / New shoot—not “call sheet.” No “dayboard” on primary paths. Translations present.

---

## Scenario B — Hire opens calendar (SC-002)

1. Studio → tap primary Hire help.  

**Expect**: Month calendar first (not name/role/rate form).  
2. Select a date + times → Continue → short details.  
3. Back → calendar draft still there.  
4. Tap a seeded blocked day → see time + function label.

---

## Scenario C — Talent home day panels (SC-003, SC-007, SC-008)

1. Login Talent → home.  

**Expect**: Current month + Free/Busy/Booked legend.  
2. Tap blocked day → time + function/Busy list.  
3. Tap free/empty day → can add free or busy times (not empty dead form).

---

## Scenario D — Studio home programs + green (SC-004, SC-009)

1. Studio home → month distinct from talent.  
2. Tap a day with programs.  

**Expect**: Program list; Accepted rows green; Waiting/Open not green.  
3. Empty day → No shoots + hire affordance.

---

## Scenario E — Shoot days rename

1. Open job agenda formerly “dayboard.”  

**Expect**: Plain “Shoot days” (or equivalent); timed Haldi/Reception still visible.

---

## Gates

- Customer Perspective on studio home, talent home, hire-calendar.  
- Post-change security-memory: no phones on calendars; green only for accepted/booked.
