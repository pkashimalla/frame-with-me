import type { AvailabilityStatus } from '../types';
import type { AvailabilityWindow } from './AvailabilityWindow';

/** Legacy open → 06:00–22:00; busy/blocked → no free windows. */
export function migrateLegacyDay(input: {
  talentUserId: string;
  date: string;
  status: AvailabilityStatus;
}): Omit<AvailabilityWindow, 'id'>[] {
  if (input.status === 'open') {
    return [
      {
        talentUserId: input.talentUserId,
        date: input.date,
        startMin: 360,
        endMin: 1320,
        source: 'migrated',
      },
    ];
  }
  return [];
}
