export const DEFAULT_TRAVEL_BUFFER_MIN = 90;
export const SOFT_MAX_PAID_BLOCKS_PER_DAY = 3;

export type Interval = {
  date: string;
  startMin: number;
  endMin: number;
};

export type ConflictStatus = 'ok' | 'overlap' | 'buffer_violation';

export type ConflictResult = {
  status: ConflictStatus;
  reasonKey: 'conflict.ok' | 'conflict.overlap' | 'conflict.buffer';
};

function rangesIntersect(a: Interval, b: Interval): boolean {
  return a.startMin < b.endMin && a.endMin > b.startMin;
}

/** Minutes between two non-overlapping intervals on the same day (0 if adjacent). */
function gapMinutes(a: Interval, b: Interval): number {
  if (a.endMin <= b.startMin) return b.startMin - a.endMin;
  if (b.endMin <= a.startMin) return a.startMin - b.endMin;
  return 0;
}

export function checkConflict(input: {
  candidate: Interval;
  existing: Interval[];
  bufferMinutes?: number;
}): ConflictResult {
  const buffer = input.bufferMinutes ?? DEFAULT_TRAVEL_BUFFER_MIN;
  const sameDay = input.existing.filter((e) => e.date === input.candidate.date);

  for (const e of sameDay) {
    if (rangesIntersect(input.candidate, e)) {
      return { status: 'overlap', reasonKey: 'conflict.overlap' };
    }
  }
  for (const e of sameDay) {
    if (gapMinutes(input.candidate, e) < buffer) {
      return { status: 'buffer_violation', reasonKey: 'conflict.buffer' };
    }
  }
  return { status: 'ok', reasonKey: 'conflict.ok' };
}

export function fitsAvailabilityWindow(
  candidate: Interval,
  windows: Interval[],
): boolean {
  return windows.some(
    (w) =>
      w.date === candidate.date &&
      w.startMin <= candidate.startMin &&
      w.endMin >= candidate.endMin,
  );
}

export function wouldExceedSoftMax(existingCountOnDay: number): boolean {
  return existingCountOnDay + 1 > SOFT_MAX_PAID_BLOCKS_PER_DAY;
}
