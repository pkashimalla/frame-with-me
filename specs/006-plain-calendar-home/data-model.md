# Data Model: Plain-Language Calendar Home

**Feature**: `006-plain-calendar-home` · **Date**: 2026-10-28  
Refs: [spec.md](./spec.md), [research.md](./research.md)

## Entities

### MonthCell

| Field | Type | Notes |
|---|---|---|
| date | `YYYY-MM-DD` \| null | null = padding outside month |
| inMonth | boolean | |
| mark | DayMark | Aggregated for paint |

### DayMark (talent / shared grid)

| Value | Meaning | Visual |
|---|---|---|
| `free` | Has free window and no busy/booked | Blue/available tone |
| `busy` | Self busy or no free (blocked personal) | Mute / strike |
| `booked` | Confirmed shoot | **Green** |
| `empty` | No data | Neutral |
| `mixed` | Free + busy/booked same day | Prefer booked > busy > free for cell |

### DayBlockDetail

| Field | Type | Notes |
|---|---|---|
| id | string | |
| date | `YYYY-MM-DD` | |
| startMin | number | 0–1440 |
| endMin | number | > startMin |
| label | string | Function name or “Busy” / “Free” |
| kind | `free` \| `busy` \| `booked` | |

Validation: `endMin > startMin`; refuse overlap with existing self-serve per 003 rules when adding.

### StudioDayProgram

| Field | Type | Notes |
|---|---|---|
| id | string | |
| date | `YYYY-MM-DD` | |
| title | string | Job / program name (plain) |
| functionLabel | string? | Haldi, Reception, … |
| startMin | number | |
| endMin | number | |
| roleNeeded | string | assistant / second / … |
| acceptStatus | ProgramAcceptStatus | |
| depositPending | boolean? | Secondary note only |

### ProgramAcceptStatus

| Value | UI |
|---|---|
| `accepted` | **Green** + “Accepted” |
| `waiting` | Non-green “Waiting” |
| `open` | Non-green “Open” |

### CalendarFirstHireDraft

| Field | Type | Notes |
|---|---|---|
| functions | `{ label?, date, startMin, endMin }[]` | From hire-calendar |
| jobName | string? | Filled on details step |
| role | string? | |
| dayRateInr | number? | |

### PlainLabelSet

Logical map of i18n keys → visible strings (en/te/hi). Not a runtime DB entity.

### HomeMonthView

| Field | Type | Notes |
|---|---|---|
| year | number | |
| month | number | 1–12 |
| cells | MonthCell[] | |
| selectedDate | `YYYY-MM-DD` \| null | |
| roleMode | `studio` \| `talent` | Selects panel type |

## Relationships

```text
HomeMonthView 1 — * MonthCell
MonthCell.date — * DayBlockDetail          (talent / hire inspect)
MonthCell.date — * StudioDayProgram        (studio home)
CalendarFirstHireDraft.functions → hire details → lookbook
```

## State transitions

| Action | Effect |
|---|---|
| Talent add free/busy | Append DayBlockDetail; refresh mark |
| Studio hire calendar select | Mutate draft.functions |
| Offer accepted (seed/demo) | ProgramAcceptStatus → accepted (green) |
| Back from hire details | Preserve draft.functions |

## Persistence (this feature)

| Data | Where |
|---|---|
| Demo marks/blocks/programs | `homeCalendarSeed.ts` |
| Hire draft | Nav params / in-memory |
| Future | Map to availability + jobs tables |
