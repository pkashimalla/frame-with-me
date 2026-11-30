# Contract: ConflictCheck (domain)

**Consumers**: Offer Accept UI, studio assignment (if any), unit tests  
**Package**: `@frame-with-me/domain`

## API (conceptual)

```ts
type Interval = { date: string; startMin: number; endMin: number };

type ConflictStatus = 'ok' | 'overlap' | 'buffer_violation';

type ConflictResult = {
  status: ConflictStatus;
  reasonKey: 'conflict.ok' | 'conflict.overlap' | 'conflict.buffer';
};

function checkConflict(input: {
  candidate: Interval;
  existing: Interval[]; // held|confirmed only
  bufferMinutes?: number; // default 90
}): ConflictResult;

function fitsAvailabilityWindow(
  candidate: Interval,
  windows: Array<{ date: string; startMin: number; endMin: number }>,
): boolean;

function migrateLegacyDay(day: {
  date: string;
  status: 'open' | 'busy' | 'blocked';
}): Array<{ date: string; startMin: number; endMin: number }>;
```

## Rules

1. Overlap if `candidate` and any `existing` share `date` and ranges intersect (`start < other.end && end > other.start`).
2. Buffer violation if same date, no overlap, but gap between blocks `< bufferMinutes` (gap = distance between intervals on the timeline).
3. Different dates never conflict in v1.
4. `fitsAvailabilityWindow`: some window on that date with `window.startMin <= candidate.startMin && window.endMin >= candidate.endMin`.
5. Migration: `open` → `[{ startMin: 360, endMin: 1320 }]`; `busy`/`blocked` → `[]`.

## Acceptance tests (must exist)

- Overlap same hours → `overlap`
- 06:00–10:00 then 10:30–13:00 with buffer 90 → `buffer_violation`
- 06:00–10:00 then 12:00–16:00 with buffer 90 → `ok` (gap 120 ≥ 90)
- Window 06:00–12:00 covers 07:00–11:00 → true; evening function → false
- Legacy open migrates to 06:00–22:00
