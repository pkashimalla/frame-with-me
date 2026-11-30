import type { DayMark } from '../calendar/dayStatus';

export type AvailabilityHintMark = 'free' | 'busy' | 'booked' | 'unknown';

/** Map month day marks to a plain strip hint for one date. */
export function dateAvailabilityHint(
  marks: Record<string, DayMark | undefined>,
  date: string,
): AvailabilityHintMark {
  const m = marks[date];
  if (!m || m === 'empty') return 'unknown';
  if (m === 'free' || m === 'mixed') return 'free';
  if (m === 'busy') return 'busy';
  if (m === 'booked' || m === 'accepted') return 'booked';
  return 'unknown';
}
