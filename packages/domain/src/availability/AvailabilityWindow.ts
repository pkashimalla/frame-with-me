export type AvailabilityWindow = {
  id: string;
  talentUserId: string;
  date: string; // YYYY-MM-DD
  startMin: number; // 0–1439
  endMin: number; // 1–1440, > startMin
  source: 'manual' | 'migrated';
};

export function assertValidWindow(w: Pick<AvailabilityWindow, 'startMin' | 'endMin'>): void {
  if (!Number.isFinite(w.startMin) || !Number.isFinite(w.endMin)) {
    throw new Error('invalid_window');
  }
  if (w.startMin < 0 || w.startMin > 1439) throw new Error('invalid_start');
  if (w.endMin < 1 || w.endMin > 1440) throw new Error('invalid_end');
  if (w.endMin <= w.startMin) throw new Error('end_before_start');
}

export function windowsOverlap(
  a: Pick<AvailabilityWindow, 'date' | 'startMin' | 'endMin'>,
  b: Pick<AvailabilityWindow, 'date' | 'startMin' | 'endMin'>,
): boolean {
  if (a.date !== b.date) return false;
  return a.startMin < b.endMin && a.endMin > b.startMin;
}

export function upsertWindow(
  windows: AvailabilityWindow[],
  next: AvailabilityWindow,
): AvailabilityWindow[] {
  assertValidWindow(next);
  const others = windows.filter((w) => w.id !== next.id);
  for (const w of others) {
    if (w.talentUserId === next.talentUserId && windowsOverlap(w, next)) {
      throw new Error('window_overlap');
    }
  }
  return [...others, next];
}

export function formatClock(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
