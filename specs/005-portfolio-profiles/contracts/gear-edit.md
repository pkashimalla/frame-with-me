# Contract: Gear Edit

**Feature**: `005-portfolio-profiles` · Story US2  
Domain: `GearInventory` (+ validate) — see [data-model.md](../data-model.md)

## Owner edit API (logical)

```ts
saveGear(userId: string, draft: Partial<GearInventory>): GearInventory
// throws: gear_item_too_long | gear_too_many | …
getGear(userId: string): GearInventory
```

## UI rules

| Role | Behavior |
|---|---|
| Talent owner | Add/remove strings per category; toggle `hasDrone`; Save persists |
| Studio / public | `GearChips` read-only; no save affordance |

## Categories (required schema)

`bodies` · `lenses` · `lights` · `hasDrone` · `other`

## Empty state

Public view with all lists empty and `hasDrone === false` shows localized empty copy (`gear.empty`) — layout intact.

## Caps

| Rule | Value |
|---|---|
| Max items / category | 20 |
| Max chars / item | 64 |
| Trim + drop blanks | Always on save |

## Acceptance hooks

- SC-002  
- FR-004, FR-005  
