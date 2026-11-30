# Quickstart validation — 003 Creative Dayboard

Prove timed Dayboard, multi-booking conflicts, timed call sheets, and craft marks.  
Refs: [spec.md](./spec.md), [contracts/](./contracts/), [data-model.md](./data-model.md).

## Prerequisites

```bash
npm install
cd apps/mobile
npx expo start --clear
```

Emulator → `a`. Dev OTP: `123456`.  
Run domain tests:

```bash
# from repo root (workspace jest for domain)
npm test --workspace=@frame-with-me/domain
```

Expect ConflictCheck / migrate / timed validate suites green.

---

## Scenario A — Talent Dayboard (SC-001)

1. Login as Talent.  
2. Open Days / Dayboard.  
3. Seed or add two Saturday blocks: 06:00–10:00 and 14:00–18:00.  

**Expect**: Week strip + agenda shows both with times, roles, studio names; ≤ 2 minutes on happy path.

---

## Scenario B — Conflict refuse (SC-002)

1. With 06:00–10:00 confirmed, open Offers.  
2. Accept an offer 10:30–13:00 (buffer 90).  

**Expect**: Accept blocked; localized conflict/buffer message; calendar unchanged.

3. Accept an offer 12:00–16:00 (gap ≥ 90 from 10:00).  

**Expect**: Allowed (if free window covers it).

---

## Scenario C — Free windows (FR-002)

1. Set free window 06:00–12:00 only.  
2. Evening function offer should not be treatable as available / Accept outside window fails with clear copy.

---

## Scenario D — Studio timed call sheet (SC-003)

1. Login as Studio → New call sheet.  
2. Add Haldi + Reception same date with distinct start/end.  
3. Open job / dayboard view.  

**Expect**: Both timed functions visible. Back works; deposit still shows amount before pay.

---

## Scenario E — Craft + anti-clutter (SC-004, SC-005)

1. Lookbook: portfolio thumb leads; craft marks secondary; **no phone**.  
2. Studio home: New call sheet still dominant; no XP wall.  
3. Run customer-perspective agent on Dayboard + lookbook → PASS.

---

## Scenario F — Soft max warn (FR-011)

1. Three held/confirmed blocks same day.  
2. Accept a fourth non-conflicting block.  

**Expect**: Warning copy; Accept still possible if ConflictCheck ok.

---

## Post-change gate

After code: `.specify/checklists/post-change-security-memory.md`  
(PII on cards; week-bounded lists; timer/listener cleanup.)
