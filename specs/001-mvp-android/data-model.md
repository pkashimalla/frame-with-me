# Data Model — 001 MVP Android

**Source**: `spec.md`, `specs/04-roles-profiles-jobs.md`, constitution data principles  
**Storage**: Supabase Postgres; media in Supabase Storage

---

## Entity relationship (overview)

```text
User 1──1 Profile (studio and/or talent fields)
User 1──* AvailabilityDay
User 1──* PortfolioItem (talent)
Studio 1──* Favorite (→ Talent)
Studio 1──* Job
Job 1──* JobFunctionDate
Job 1──1 OfferQueue
OfferQueue 1──* Offer (ordered)
Job 1──0..1 Booking (after ACCEPTED)
Booking 1──0..1 DepositPayment
Job 1──* ChatMessage
Job 1──* Review (two-way after complete)
AdminAction *──→ User|Job (audit)
```

Soft-delete / `suspended_at` preferred over hard-delete for users and jobs with history.

---

## User

| Field | Type | Notes |
|---|---|---|
| id | uuid (PK) | = auth.users id |
| phone_e164 | text | PII; unique |
| primary_mode | enum | `studio` \| `talent` \| `both` |
| locale | enum | `en` \| `te` \| `hi` |
| suspended_at | timestamptz? | blocks login + search |
| suspended_reason | text? | required when suspending |
| created_at / updated_at | timestamptz | |

**Validation**: phone E.164; mode required after OTP onboarding.

---

## StudioProfile

| Field | Type | Notes |
|---|---|---|
| user_id | uuid (PK/FK) | |
| name | text | required |
| city | text | Hyd first |
| logo_path | text? | storage path |
| about | text? | |
| typical_events | text[] | |

---

## TalentProfile

| Field | Type | Notes |
|---|---|---|
| user_id | uuid (PK/FK) | |
| display_name | text | |
| city | text | |
| photo_path | text? | |
| bio | text? | |
| roles | text[] | assistant, second, lead, cine, drone, reel, editor |
| style_tags | text[] | |
| experience_years | int ≥ 0 | |
| gear | jsonb | bodies, lenses, lights, drone, other |
| day_rate_inr | int ≥ 0 | per primary role MVP; extend to per-role later |
| half_day_rate_inr | int? | |
| radius_km | int > 0 | |
| languages | text[] | |
| rating_avg | numeric | denormalized |
| jobs_completed | int | |
| response_rate | numeric? | |
| no_show_count | int | |
| verified | bool | admin badge |
| phone_verified | bool | |

**Validation**: at least one role; day_rate_inr required for search eligibility.

---

## AvailabilityDay

| Field | Type | Notes |
|---|---|---|
| id | uuid | |
| talent_user_id | uuid | |
| date | date | |
| status | enum | `open` \| `busy` \| `blocked` |
| source | enum | `manual` \| `booking` |

**Rules**: Confirmed booking forces `busy` + `source=booking`. Unique (talent_user_id, date).  
**Index**: `(city via join, date, role)` — implement via talent city + availability date + GIN roles or materialized search view.

---

## PortfolioItem

| Field | Type | Notes |
|---|---|---|
| id | uuid | |
| talent_user_id | uuid | |
| storage_path | text | full-res |
| thumb_path | text | list only returns this |
| sort_order | int | |
| created_at | timestamptz | |

**Lists**: cursor-paginated; never return full-res in lookbook cards.

---

## Favorite (Roster)

| Field | Type | Notes |
|---|---|---|
| studio_user_id | uuid | |
| talent_user_id | uuid | |
| created_at | timestamptz | |
| PK | (studio, talent) | |

---

## Job

| Field | Type | Notes |
|---|---|---|
| id | uuid | |
| studio_user_id | uuid | |
| name | text | |
| event_types | text[] | |
| venue_area | text | |
| role_needed | text | |
| rate_offered_inr | int | |
| notes | text? | |
| offer_mode | enum | `ranked` (default) \| `instant` |
| accept_window_sec | int | e.g. 15m/1h/4h/24h |
| status | enum | `draft` \| `offering` \| `filled` \| `completed` \| `cancelled` \| `unfilled` |
| created_at / updated_at | timestamptz | |

---

## JobFunctionDate

| Field | Type | Notes |
|---|---|---|
| id | uuid | |
| job_id | uuid | |
| label | text | Haldi / Wedding / Reception |
| date | date | |
| call_time | time? | P1 |

Multi-function dates allowed on one job.

---

## OfferQueue

| Field | Type | Notes |
|---|---|---|
| id | uuid | |
| job_id | uuid (unique) | |
| started_at | timestamptz? | |

## Offer

| Field | Type | Notes |
|---|---|---|
| id | uuid | |
| queue_id | uuid | |
| talent_user_id | uuid | |
| position | int | 1..n order |
| status | enum | see state machines |
| offered_at | timestamptz? | |
| expires_at | timestamptz? | |
| responded_at | timestamptz? | |
| decline_reason | text? | |

### Ranked statuses

`queued` → `offered` → `accepted` → `deposit_pending` → `confirmed`  
or `declined` / `expired` → advance next; `cancelled`; queue empty → job `unfilled`.

**Invariant**: at most one `offered` per ranked queue.

### Instant statuses

Parallel `offered`; first `accepted` wins; others `expired_lost` → winner `deposit_pending` → `confirmed`.

---

## Booking

| Field | Type | Notes |
|---|---|---|
| id | uuid | |
| job_id | uuid (unique) | |
| studio_user_id | uuid | |
| talent_user_id | uuid | |
| agreed_rate_inr | int | |
| status | enum | `deposit_pending` \| `confirmed` \| `completed` \| `cancelled` |
| confirmed_at | timestamptz? | |

On confirm: set AvailabilityDay busy for all JobFunctionDate dates.

---

## DepositPayment

| Field | Type | Notes |
|---|---|---|
| id | uuid | |
| booking_id | uuid | |
| amount_inr | int | default 25% of agreed_rate |
| provider | text | `razorpay` |
| provider_order_id | text | |
| provider_payment_id | text? | |
| status | enum | `created` \| `paid` \| `failed` \| `refund_flagged` |
| raw_webhook_id | text? | for idempotency |

**PII**: do not log full payment payloads.

---

## ChatMessage

| Field | Type | Notes |
|---|---|---|
| id | uuid | |
| job_id | uuid | |
| sender_user_id | uuid | |
| body | text | sanitized |
| created_at | timestamptz | |

Realtime channel per `job_id`. Subscribe only while screen mounted.

---

## Review

| Field | Type | Notes |
|---|---|---|
| id | uuid | |
| job_id | uuid | |
| from_user_id | uuid | |
| to_user_id | uuid | |
| rating | int 1–5 | |
| body | text? | |
| no_show_report | bool | |
| created_at | timestamptz | |

**Rules**: only after job `completed`; one review per direction per job.

---

## AdminAction (audit)

| Field | Type | Notes |
|---|---|---|
| id | uuid | |
| admin_user_id | uuid | |
| action | enum | `suspend` \| `unsuspend` \| `force_cancel` \| `refund_flag` \| `verify` \| `unverify` |
| target_type | enum | `user` \| `job` \| `payment` |
| target_id | uuid | |
| reason | text | required for suspend / force_cancel |
| created_at | timestamptz | |
| meta | jsonb? | non-PII summary |

---

## State transitions (job + offer)

See `spec.md` §8. Domain services own transitions; DB CHECK / RPC enforce invariants where practical.

---

## Pagination defaults

All list queries: `limit` default **20**, max **50**, opaque `cursor` (created_at,id).
