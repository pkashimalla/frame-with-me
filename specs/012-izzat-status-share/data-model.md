# Data Model: Izzat Status Share

**Feature**: `012-izzat-status-share`

## Entities

### ProgramShareMoment

| Field | Type | Notes |
|---|---|---|
| kind | `'going' \| 'on_set' \| 'program_complete'` | Three Status moments |

No persistence — UI/route param only.

### ProgramDayContext (share-safe)

Minimal fields allowed into captions / frames:

| Field | Type | Required | Notes |
|---|---|---|---|
| programId | string | yes | Seed / booking id |
| date | `YYYY-MM-DD` | yes | Program day |
| placeCity | string \| null | no | e.g. Chennai — for Going |
| functionLabel | string \| null | no | Haldi / Reception / Full day |
| title | string \| null | no | Must not contain money tokens; validated |
| acceptStatus | `'accepted' \| 'waiting' \| 'open'` \| null | no | Optional vibe only — not shown as pay state |

**MUST NOT appear on this type** (and MUST NOT be copied into share text):

- day rate / amount / currency
- depositPending / deposit paid
- UPI / payment ids
- peer phone / client phone

### StatusShareDraft

| Field | Type | Notes |
|---|---|---|
| moment | ProgramShareMoment | |
| context | ProgramDayContext | Safe fields only |
| imageUri | string | Local file URI from camera or gallery |
| caption | string | From `buildShareCaption`; passes money assert |
| source | `'camera' \| 'gallery'` | |

Ephemeral — lives for one preview/share session; not required to persist.

### Mapping from existing `StudioDayProgram`

| StudioDayProgram | → ProgramDayContext |
|---|---|
| id | programId |
| date | date |
| title | title (then money-assert) |
| functionLabel | functionLabel |
| *(new optional)* placeCity | placeCity |
| acceptStatus | acceptStatus |
| depositPending | **omit** |
| roleNeeded | **omit** (unless needed later as non-money craft label — default omit) |

## Domain helpers (pure)

| Helper | Behavior |
|---|---|
| `toProgramDayContext(program, extras?)` | Map + drop money fields |
| `buildShareCaption(moment, ctx)` | Plain strings; Going uses place; Complete uses wrap; On set short “On set · …” |
| `assertShareTextHasNoMoney(text)` | Throws or returns error if ₹ / Rs / INR / deposit / UPI / paid patterns |
| `isShareableProgramDay(programs, date)` | Whether home should show dominant share CTAs |

## Validation rules

1. Caption empty is allowed (share photo only).
2. Non-empty caption MUST pass `assertShareTextHasNoMoney`.
3. `imageUri` required before Share action.
4. Share cancel does not mutate booking/deposit state.

## State (UI session)

```
idle → moment_chosen → capturing|picking → preview → share_sheet → idle
                         ↘ permission_denied → gallery_or_cancel
```

No domain booking state change on share success/fail.
