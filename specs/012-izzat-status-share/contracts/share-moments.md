# Contract: Share moments

## Moments

| Moment | Route / action | Primary media | Caption vibe (via `t()`) |
|---|---|---|---|
| **Going** | `/izzat-share?moment=going&…` | Optional photo or template card + caption | “Going to {city} for a program” |
| **On set** | `/izzat-share?moment=on_set&…` | **Camera still** (gallery OK) | “On set · {function}” |
| **Program complete** | `/izzat-share?moment=program_complete&…` | Still or wrap card | “Program complete” |

## Home entry (discoverability)

When selected day has ≥1 shareable program:

- Show **dominant** actions (≥44dp): Going · Click & share (On set) · Program complete  
- Labels: i18n keys only (`share.going`, `share.onSet`, `share.complete`, `share.clickShare`, …)
- Tapping opens `/izzat-share` with safe context params (ids / place / function / date — **no** rate/deposit)

When no program that day:

- Soft empty / hint only — do not invent money stories

## Non-requirements

- Completing a moment does not mark booking complete in domain (Complete is **share intent**; optional later wire to wrap state)
- Deep link into app on the card is optional polish
