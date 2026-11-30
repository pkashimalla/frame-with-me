import type { AvailabilityStatus } from '../types';

export type AvailabilityDay = {
  talentUserId: string;
  date: string; // YYYY-MM-DD
  status: AvailabilityStatus;
  source: 'manual' | 'booking';
};

export function setManualStatus(
  days: AvailabilityDay[],
  talentUserId: string,
  date: string,
  status: AvailabilityStatus,
): AvailabilityDay[] {
  const others = days.filter((d) => !(d.talentUserId === talentUserId && d.date === date));
  return [...others, { talentUserId, date, status, source: 'manual' }];
}

export function hasConflict(
  days: AvailabilityDay[],
  talentUserId: string,
  dates: string[],
): boolean {
  return dates.some((date) => {
    const day = days.find((d) => d.talentUserId === talentUserId && d.date === date);
    return day?.status === 'busy' || day?.status === 'blocked';
  });
}

/** Confirmed booking forces Busy with source=booking for all function dates. */
export function lockBusyForBooking(
  days: AvailabilityDay[],
  talentUserId: string,
  dates: string[],
): AvailabilityDay[] {
  let next = [...days];
  for (const date of dates) {
    next = next.filter((d) => !(d.talentUserId === talentUserId && d.date === date));
    next.push({ talentUserId, date, status: 'busy', source: 'booking' });
  }
  return next;
}
