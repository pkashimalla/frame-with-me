# Quickstart: Izzat Status Share

**Prereq**: Expo Android running (`apps/mobile`); prefer a **device** with camera + WhatsApp for full Status path (emulator can stop at share sheet).

```bash
npm run start -w @frame-with-me/mobile -- --clear
```

Domain tests:

```bash
npm test -w @frame-with-me/domain -- --testPathPattern="share"
```

---

## Scenario A — Click & share (On set)

1. Open app → home calendar  
2. Select the seeded **program day** (see seed / default selected date in build)  
3. Tap **Click & share** / **On set** (visible within ~3s)  
4. Allow camera if prompted → capture → preview  
5. Confirm caption has **no** ₹ / deposit  
6. Tap Share → system sheet appears (WhatsApp Status if installed)  
7. Cancel sheet → booking/home still usable  

**Expect**: SC-001 path works; FR-001–003.

## Scenario B — Going

1. Same program day → **Going**  
2. Preview/card or photo path shows place vibe (e.g. Chennai)  
3. Share sheet opens; no money text  

## Scenario C — Program complete

1. **Program complete** → wrap caption / still  
2. Share optional; dismiss without breaking hire/deposit  

## Scenario D — Gallery + permission deny

1. Deny camera once (or use gallery entry)  
2. Pick gallery image → preview → share  
3. No crash; no money on preview  

## Scenario E — Deposit guard

1. Open deposit / pay stub screen  
2. Confirm **no** Status / izzat share CTA about money locked/received  

## Scenario F — i18n

1. Settings → te or hi  
2. Share moment labels readable; customer-perspective chrome OK  

---

## Pass criteria

- [ ] A–C share paths money-clean  
- [ ] D recovery works  
- [ ] E deposit has no money Status CTA  
- [ ] Domain share tests green  
- [ ] Customer-perspective: find CTA &lt;3s; would Status it  
