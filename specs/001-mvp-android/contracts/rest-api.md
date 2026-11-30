# REST / resource contracts

Supabase PostgREST + Edge Functions. All list endpoints **must** paginate (`limit` default 20).

## Auth

| Op | Shape | Notes |
|---|---|---|
| OTP send/verify | Supabase Auth phone | Mobile only |
| Session | JWT in client | RLS uses `auth.uid()` |

## Profiles

| Op | Method / RPC | Auth |
|---|---|---|
| Get/update own studio profile | `PATCH studios` | owner |
| Get/update own talent profile | `PATCH talents` | owner |
| Public talent card | `GET talents?id=eq…` select safe columns | authenticated studio |
| Portfolio page | `GET portfolio_items?…&limit&cursor` | public thumbs only |

**Must not select**: other users’ `phone_e164` until reveal rules allow (MVP: chat first).

## Lookbook search

`RPC lookbook_search(filters)` → page of:

```json
{
  "items": [
    {
      "userId": "uuid",
      "displayName": "string",
      "city": "string",
      "roles": ["second"],
      "dayRateInr": 5000,
      "ratingAvg": 4.8,
      "thumbUrl": "https://…/thumb",
      "distanceKm": 12,
      "verified": false
    }
  ],
  "nextCursor": "opaque-or-null"
}
```

Filters: role, date (must be `open`), city/radius, max rate, min rating, min experience, favorites only.

## Jobs

| Op | Notes |
|---|---|
| Create job + function dates | studio owner |
| List studio jobs | paginated summaries |
| Start offer queue | body: `{ talentIds[], mode, acceptWindowSec }` |

## Offers (talent)

| Op | Notes |
|---|---|
| List inbox | status `offered`, paginated |
| Accept / Pass | RPC enforcing timer + machine |

## Deposit

| Op | Notes |
|---|---|
| `POST /functions/v1/create-deposit` | returns Razorpay checkout payload |
| `POST /functions/v1/razorpay-webhook` | signature required; idempotent |

## Chat

| Op | Notes |
|---|---|
| List messages | paginated by job |
| Send message | insert + notify |
| Realtime | channel `job:{jobId}` — unsubscribe on leave |

## Reviews

| Op | Notes |
|---|---|
| Create review | after job completed; one per direction |
