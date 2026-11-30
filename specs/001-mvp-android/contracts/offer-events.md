# Offer & booking events

Domain events for machines, notifications, and tests. Emitted by `packages/domain` services; persisted as offer/booking row updates.

## Ranked machine

| Event | From | To | Side effects |
|---|---|---|---|
| `queue.started` | — | first `offered` | notify talent N; set `expires_at` |
| `offer.accepted` | `offered` | `accepted` → `deposit_pending` | notify studio; create Booking + DepositPayment |
| `offer.declined` | `offered` | `declined` | offer N+1 or job `unfilled` |
| `offer.expired` | `offered` | `expired` | offer N+1 or job `unfilled` |
| `queue.cancelled` | any active | `cancelled` | clear timers |
| `deposit.paid` | `deposit_pending` | `confirmed` | job `filled`; calendar auto-busy; notify both |

**Invariant**: ≤ 1 row with status `offered` per ranked queue.

## Instant machine

| Event | Notes |
|---|---|
| `queue.started` | all queued → parallel `offered` |
| `offer.accepted` | winner → deposit path; others → `expired_lost` |
| `offer.expired` | individual timeout without winner yet |

## Timer worker

Edge function `offer-timer` periodically:

1. Select `offered` where `expires_at < now()`
2. Apply `offer.expired` via domain transition (service role)
3. Idempotent if already transitioned

## Notification mapping

| Event | templateId |
|---|---|
| new offer | `offer.new` |
| accepted | `offer.accepted` |
| declined/expired advance | `offer.advanced` |
| deposit paid | `deposit.paid` |
| chat message | `chat.message` |
