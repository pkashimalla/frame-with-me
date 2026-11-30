# Data Model — 002 Production Mobile UI (navigation & UI state)

This feature does **not** redefine product entities from `001` (`User`, `Job`, `Offer`, …).  
It defines **UI navigation and presentation** models used to implement FR-001–FR-015.

Product entities: see `specs/001-mvp-android/data-model.md`.

---

## AppShell

| Field | Notes |
|---|---|
| roleRoot | `studio` \| `talent` (from primary mode) |
| locale | `en` \| `te` \| `hi` |
| activeTab | optional tab key on home |

---

## RouteNode

Logical screens in the mobile tree:

| id | Role | Root? | Primary CTA |
|---|---|---|---|
| language | both | onboarding | Continue |
| auth | both | onboarding | Verify |
| role | both | onboarding | Select mode |
| studio-home | studio | yes | New call sheet |
| talent-home | talent | yes | Shape calendar / Offers |
| hire | studio | no | Open lookbook |
| lookbook | studio | no | Add to queue |
| roster | studio | no | Hire from favorites |
| queue | studio | no | Choose offer style |
| offer-type | studio | no | Start ranked/instant |
| offer-status | studio | no | Wait / chat |
| deposit | studio | no | Pay (amount visible) |
| studio-profile | studio | no | Save |
| calendar | talent | no | Toggle Open/Busy |
| offers | talent | no | Accept / Pass |
| booking | talent | no | Open chat |
| talent-profile | talent | no | Save |
| portfolio | talent | no | Add media |
| chat | both | no | Send |
| review | both | no | Submit |
| settings-lang | both | no | Apply language |

**Rule**: Every node with `Root? = no` MUST render Back (FR-002).

---

## UiListPage\<T\>

| Field | Notes |
|---|---|
| items | current page |
| nextCursor | opaque or null |
| status | `idle` \| `loading` \| `success` \| `empty` \| `error` |
| errorKey | i18n key when error |

Default `limit = 20`.

---

## LookbookCardView

Presentation DTO (no phone):

| Field | Notes |
|---|---|
| userId | |
| displayName | |
| thumbUrl | thumbnail only |
| roles | |
| dayRateInr | |
| ratingAvg | |
| verified | |

---

## OfferInboxItemView

| Field | Notes |
|---|---|
| offerId | |
| jobName | |
| expiresAt | for countdown |
| status | offered / … |

---

## CalendarDayView

| Field | Notes |
|---|---|
| date | YYYY-MM-DD |
| status | open \| busy \| blocked |
| labelKey | i18n for Open/Busy |

Must show **color + label** (FR-008).

---

## Relationships

```text
AppShell 1──* RouteNode (stack)
RouteNode 1──0..1 UiListPage
LookbookCardView ∈ lookbook list
OfferInboxItemView ∈ offers list
CalendarDayView ∈ calendar
```
