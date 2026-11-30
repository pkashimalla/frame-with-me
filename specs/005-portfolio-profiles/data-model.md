# Data Model: Portfolio Profiles

**Feature**: `005-portfolio-profiles` · **Date**: 2026-10-28  
Refs: [spec.md](./spec.md), [research.md](./research.md)

## Entities

### StudioPortfolio (display)

| Field | Type | Notes |
|---|---|---|
| userId | string | Studio owner |
| name | string | Required for showcase |
| city | string | Required |
| about | string? | Dummy blurb OK |
| workItems | PortfolioWorkItem[] | Seeded placeholders |

### TalentPortfolio (display + editable subset)

| Field | Type | Notes |
|---|---|---|
| userId | string | Talent |
| displayName | string | Public |
| city | string | Public |
| bio | string? | Optional |
| gear | GearInventory | Editable by owner |
| instagramUrl | string? | Canonical https after normalize |
| youtubeUrl | string? | Canonical https after normalize |
| workItems | PortfolioWorkItem[] | Seeded placeholders this release |

### GearInventory

| Field | Type | Validation |
|---|---|---|
| bodies | string[] | Trim; drop empty; ≤ 20 items; item ≤ 64 chars |
| lenses | string[] | Same |
| lights | string[] | Same |
| hasDrone | boolean | Default false |
| other | string[] | Same list rules |

Empty categories allowed; UI shows empty gear state.

### SocialProfileLink

Logical pair: `{ kind: 'instagram' \| 'youtube', url: string }` where `url` is allowlisted https. Stored on TalentPortfolio as `instagramUrl` / `youtubeUrl`.

### PortfolioWorkItem (placeholder)

| Field | Type | Notes |
|---|---|---|
| id | string | Stable seed id |
| thumbUrl | string | Placeholder CDN / local URI |
| title | string? | Optional caption |

**Not in this release**: owner upload, mime type, duration, Storage path, moderation state.

## Relationships

```text
Studio (user) 1 — 1 StudioPortfolio
Talent (user) 1 — 1 TalentPortfolio
TalentPortfolio 1 — 1 GearInventory
TalentPortfolio 0..1 Instagram link
TalentPortfolio 0..1 YouTube link
*Portfolio 1 — * PortfolioWorkItem (paged for UI)
```

## Pagination

`pageWorkItems(all, page, pageSize)` → `{ items, page, pageSize, hasMore }`  
Default `pageSize = 12`, hard max `20`.

## Persistence (this feature)

| Data | Where |
|---|---|
| Dummy work items | Code seed module |
| Gear + social URLs | AsyncStorage JSON by userId (PortfolioStore) |
| Studio showcase identity | Seed / screen defaults |

Future: map PortfolioStore to Supabase profile columns + Storage for real media.

## State / transitions

| Action | From | To |
|---|---|---|
| Save gear | Draft fields | Validated GearInventory persisted |
| Clear social | URL set | `undefined` / omitted; public actions hide |
| Reject social | Invalid input | Error; previous saved value unchanged |
| Open social | URL present | External app or browser (no local state change) |

No workflow states for media upload (out of scope).
