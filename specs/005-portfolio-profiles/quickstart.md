# Quickstart validation — 005 Portfolio Profiles

Prove dummy portfolios, gear edit, and Instagram/YouTube handoff.  
Refs: [spec.md](./spec.md), [contracts/](./contracts/), [data-model.md](./data-model.md).

## Prerequisites

```bash
npm install
cd apps/mobile
npx expo start --clear
```

Emulator → `a`. Dev OTP: `123456`.

Domain tests:

```bash
npm test --workspace=@frame-with-me/domain
```

Expect new `GearInventory` / `SocialLinks` suites green.

**Note**: On some Expo Go / emulator builds, Instagram/YouTube may not be installed — Scenario D still passes via **browser fallback** (SC-004). Prefer a device with apps installed to prove SC-003.

---

## Scenario A — Studio dummy portfolio (SC-001)

1. Login as Studio.  
2. Open Studio profile → Studio portfolio / showcase.  

**Expect**: Name, city, about, and a non-empty thumbnail grid within ~30s; not an empty state.

---

## Scenario B — Talent dummy portfolio (SC-001)

1. Login as Talent.  
2. Open Portfolio.  

**Expect**: Non-empty paged work grid; scrolling loads more only as needed (page capped).

---

## Scenario C — Gear edit (SC-002)

1. As Talent, open Talent profile.  
2. Add at least three gear items across bodies/lenses/lights (and optional drone).  
3. Save. Reopen profile and Portfolio / public view.  
4. As Studio, open that talent from Lookbook → public portfolio.  

**Expect**: Gear visible read-only for studio; talent can edit again; empty categories don’t crash.

---

## Scenario D — Social handoff (SC-003 / SC-004)

1. As Talent, set Instagram and YouTube (handle or full URL). Save.  
2. Open public portfolio as viewer.  
3. Tap Instagram, then YouTube.  

**Expect**:

- Apps installed → respective app opens (or OS routes https into app).  
- Apps missing → browser opens correct public profile.  
- Clear a link → that button disappears.  
- Paste `https://evil.example` → save rejected with clear error; no open.

---

## Scenario E — Lookbook path + i18n (FR-014, SC-005)

1. Studio Lookbook → open a talent card into public portfolio.  
2. Switch language te / hi / en.  

**Expect**: No peer phone; all new labels translated; Back works under status bar.

---

## Scenario F — No upload (SC-007)

1. On portfolio screens, look for media upload / camera / gallery pickers.  

**Expect**: Absent or a single “coming soon” line — no working in-app video/edit upload.

---

## Gates after UX

- Customer Perspective Agent on studio showcase, talent portfolio, gear edit.  
- Post-change security-memory checklist on any code commit for this feature.
