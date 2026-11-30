export type DayMark = 'free' | 'busy' | 'booked' | 'empty' | 'mixed';

export type DayBlockKind = 'free' | 'busy' | 'booked';

export type DayBlockDetail = {
  id: string;
  date: string;
  startMin: number;
  endMin: number;
  label: string;
  kind: DayBlockKind;
};

export type ProgramAcceptStatus = 'accepted' | 'waiting' | 'open';

export type StudioDayProgram = {
  id: string;
  date: string;
  title: string;
  functionLabel?: string;
  /** Share-safe city/place for Going Status — never a rate or deposit field. */
  placeCity?: string;
  startMin: number;
  endMin: number;
  roleNeeded: string;
  acceptStatus: ProgramAcceptStatus;
  depositPending?: boolean;
};

/** Prefer booked > busy > free for single cell paint; mixed if free+busy/booked. */
export function markFromKinds(kinds: DayBlockKind[]): DayMark {
  if (kinds.length === 0) return 'empty';
  const set = new Set(kinds);
  const hasFree = set.has('free');
  const hasBusy = set.has('busy');
  const hasBooked = set.has('booked');
  if (hasFree && (hasBusy || hasBooked)) return 'mixed';
  if (hasBooked) return 'booked';
  if (hasBusy) return 'busy';
  if (hasFree) return 'free';
  return 'empty';
}

export function aggregateDayMarks(
  blocks: DayBlockDetail[],
): Record<string, DayMark> {
  const byDate = new Map<string, DayBlockKind[]>();
  for (const b of blocks) {
    const list = byDate.get(b.date) ?? [];
    list.push(b.kind);
    byDate.set(b.date, list);
  }
  const out: Record<string, DayMark> = {};
  for (const [date, kinds] of byDate) {
    out[date] = markFromKinds(kinds);
  }
  return out;
}

/** Studio: empty | shoot (has program) | accepted (any accepted that day). */
export type StudioDayMark = 'empty' | 'shoot' | 'accepted';

export function aggregateStudioDayMarks(
  programs: StudioDayProgram[],
): Record<string, StudioDayMark> {
  const out: Record<string, StudioDayMark> = {};
  for (const p of programs) {
    const cur = out[p.date] ?? 'empty';
    if (p.acceptStatus === 'accepted') out[p.date] = 'accepted';
    else if (cur !== 'accepted') out[p.date] = 'shoot';
  }
  return out;
}

export function blocksForDate(blocks: DayBlockDetail[], date: string): DayBlockDetail[] {
  return blocks.filter((b) => b.date === date).sort((a, b) => a.startMin - b.startMin);
}

export function programsForDate(
  programs: StudioDayProgram[],
  date: string,
): StudioDayProgram[] {
  return programs.filter((p) => p.date === date).sort((a, b) => a.startMin - b.startMin);
}
