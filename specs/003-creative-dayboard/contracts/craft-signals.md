# Contract: Craft signals (presentation)

**Goal**: Trust cues for creatives without toy gamification or PII.

## LookCard / roster

Allowed optional props (examples):

| Prop | Meaning |
|---|---|
| slateBand | `good` \| `strong` \| `elite` |
| streakWeeks | number (show only if ≥ 1) |
| portfolioFresh | boolean or days |
| workedWith | boolean |

**Forbidden**: phone, email, UPI, raw user ids as primary label, XP integers as hero UI, badge grids on studio home.

## Visual hierarchy

1. Portfolio thumb (dominant)  
2. Name + roles + rate  
3. Craft marks as secondary mute/gel text or small chips — must not outrank thumb or primary hire CTA elsewhere  

## Studio home

- Primary CTA remains New call sheet (002).  
- No achievement wall, streak banner, or leaderboard above that CTA.

## Customer-perspective fail conditions

- Tester cannot find next tap in 3s because of craft chrome  
- Feels like a game rather than a crew marketplace  
- Any phone-like identifier on card  

## Score computation

Only via `@frame-with-me/domain` craft helpers using weights in [research.md](../research.md) R6. UI does not invent formulas.
