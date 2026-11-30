# Contract: Creative homes, role switch, attraction

**Surfaces**: `studio.tsx`, `talent.tsx`, settings / switch-role entry, `AttractionStrip`

## Role switch

| Requirement | Acceptance |
|---|---|
| Entry | Visible from studio home, talent home, and/or settings |
| Options | Studio / Talent / Both |
| Persist | Mode saved locally; survives app restart |
| Navigate | `replace` to matching home; no re-OTP |
| Hire draft | Abandoned (stack reset) |

## Studio home

| Requirement | Acceptance |
|---|---|
| Primary CTA | New call sheet (gel) dominant |
| Calendar cue | Copy or control inviting date-first hire (links to hire-calendar) |
| Attraction | ≤ 1 AttractionStrip above fold, never covering CTA |
| Role switch | Reachable |

## Talent home

| Requirement | Acceptance |
|---|---|
| Primary CTA | Shape calendar / open Dayboard dominant |
| Offers | Secondary clear path |
| Attraction | ≤ 1 strip |
| Role switch | Reachable |

## AttractionStrip

| Requirement | Acceptance |
|---|---|
| Content | Plain-language next shoot / open Saturday / freshness |
| Forbidden | XP, badges wall, phone/PII |
| Action | Optional navigate to calendar or hire-calendar |

## Customer-perspective fail

- Cannot find New call sheet / Dayboard in 3s  
- Feels empty or toy-gamified  
- Stuck in wrong role with no switch  
