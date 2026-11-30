# Quickstart validation — 004 Calendar-First Creative UX

Prove month calendar, exact times, calendar-first hire, and role switch.  
Refs: [spec.md](./spec.md), [contracts/](./contracts/).

## Prerequisites

```bash
npm install
cd apps/mobile
npx expo start --clear
```

Emulator → `a`. Dev OTP: `123456`.

---

## Scenario A — Talent month + exact free/busy (US1 / SC-001)

1. Role Talent → Days / Dayboard.  
2. Change month; select a Saturday.  
3. Add free 06:00–12:00 and busy 14:00–18:00 with start/end fields.  

**Expect**: Month grid primary; both blocks labeled; ≤ 2 minutes.

---

## Scenario B — Studio calendar-first hire (US2 / SC-002)

1. Role Studio → New call sheet.  
2. **First screen is calendar** (not name/role form).  
3. Add Haldi morning + Reception evening → Continue → fill short details → dayboard/lookbook.  

**Expect**: Times preserved; Back works; ≤ 5 minutes to two functions.

---

## Scenario C — Role switch (US3 / SC-003)

1. Enter as Studio.  
2. Switch role → Talent (home/settings).  
3. Open Dayboard; switch back to Studio.  

**Expect**: No re-OTP; unfinished hire abandoned if mid-flow.

---

## Scenario D — Creative homes + attraction (US3/US4)

1. Cold studio home: New call sheet dominant; calendar cue visible; ≤ 1 attraction strip.  
2. Cold talent home: Dayboard CTA obvious.  
3. Customer-perspective Pass (no XP wall / empty shell).

---

## Scenario E — Empty Dayboard CTA

1. Select empty day.  
2. Empty state invites blocking Saturday / add free.  

**Expect**: Not a blank void.

---

## Post-change gate

`.specify/checklists/post-change-security-memory.md`  
Customer-perspective on Dayboard + hire-calendar + homes.
