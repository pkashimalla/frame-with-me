# Data Model: Unified Crew Network

**Feature**: `010-unified-crew-network` · **Spec**: [spec.md](./spec.md)

## Entities

### CrewMember (User profile view)

| Field | Type | Notes |
|---|---|---|
| userId | id | Auth subject |
| displayName | string | Existing profile |
| city | string | Existing |
| profileFlavor | `studio_brand` \| `solo` \| `unset` | Optional; never gates capabilities |
| legacyPrimaryMode | `studio` \| `talent` \| `both` \| null | Compat / migration only |
| canHire | always true | Capability flag (demo may hardcode true) |
| canWork | always true | Capability flag |

**Validation**: Flavor optional. Legacy mode if present MUST map to unified home without stripping hire/work.

### ProfileFlavor

| Value | Display intent |
|---|---|
| `studio_brand` | Operates under a studio/brand name |
| `solo` | Individual / freelancer flavor |
| `unset` | No badge |

### ShootNeed (Job)

| Field | Type | Notes |
|---|---|---|
| id | id | |
| hirerUserId | id | **Required** — poster / deposit payer |
| roleNeeded | string | Existing |
| dates / functions | … | Existing call-sheet shape |
| status | open \| offering \| filled \| cancelled | Existing-ish |

**Validation**: `hirerUserId` required before offers start. Poster cannot be worker on same need.

### JobPartyRole (per booking / acceptance)

| Field | Type | Notes |
|---|---|---|
| jobId | id | |
| hirerUserId | id | Copy from job |
| workerUserId | id | Accepter |
| depositPayerUserId | id | MUST equal hirerUserId |

**Validation**:
- `workerUserId !== hirerUserId`
- Deposit checkout allowed only when actor === hirerUserId

### Availability / Booking (rules)

| Event | Hirer calendar | Worker calendar |
|---|---|---|
| Job posted | No forced busy | — |
| Offer accepted / deposit pending | No forced busy from this job | Soft hold optional (existing) |
| Booking confirmed | No forced busy from this job as hirer | **Busy** for booked window |
| Job cancelled pre-accept | No change | No change |

## Relationships

```text
CrewMember 1──* ShootNeed (as hirer)
CrewMember 1──* JobPartyRole (as worker)
ShootNeed 1──1 hirer CrewMember
ShootNeed 1──0..* JobPartyRole / Booking
```

## State transitions (party-relevant)

```text
[ShootNeed created by hirer]
        → offering (favorites / ranked / direct / interest paths)
        → worker accepts (assertNotSelfAccept)
        → deposit_pending (payer = hirer)
        → confirmed (worker busy)
```

## Legacy mapping

| legacyPrimaryMode | profileFlavor default | landing route |
|---|---|---|
| studio | studio_brand | `/home` |
| talent | solo | `/home` |
| both | unset | `/home` |
| null / new | unset | `/home` |

## Domain helpers (pure)

- `mapLegacyPrimaryMode(mode) → { flavor, route: '/home' }`
- `resolveJobParties(job, booking) → { hirerUserId, workerUserId, depositPayerUserId }`
- `assertNotSelfAccept(hirerUserId, actorUserId)`
- `assertDepositPayer(hirerUserId, actorUserId)`
