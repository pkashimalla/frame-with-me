import { lockBusyForBooking, type AvailabilityDay } from '../availability/AvailabilityService';
import { reduceInstant, type InstantQueueState } from '../offers/InstantOfferMachine';
import { reduceRanked, type RankedQueueState } from '../offers/RankedOfferMachine';
import { type BookingBlock } from './BookingBlock';

export const DEFAULT_DEPOSIT_PERCENT = 25;

export function depositAmountInr(agreedRateInr: number, percent = DEFAULT_DEPOSIT_PERCENT): number {
  if (agreedRateInr < 0) throw new Error('invalid_rate');
  return Math.round((agreedRateInr * percent) / 100);
}

export type TimedInterval = {
  date: string;
  startMin: number;
  endMin: number;
  role?: string;
  studioDisplayName?: string;
  jobId?: string;
};

export type ConfirmResult = {
  queue: RankedQueueState | InstantQueueState;
  /** Legacy day rows kept for older callers; prefer bookingBlocks for conflict. */
  availability: AvailabilityDay[];
  bookingBlocks: BookingBlock[];
  depositInr: number;
};

/**
 * Confirm deposit: append interval BookingBlocks (FR-006).
 * Optionally still marks legacy AvailabilityDay busy for adapters that read days.
 */
export function confirmDepositPaid(input: {
  mode: 'ranked' | 'instant';
  queue: RankedQueueState | InstantQueueState;
  availability: AvailabilityDay[];
  talentUserId: string;
  /** @deprecated prefer functionIntervals — dates only still lock whole day for legacy */
  functionDates?: string[];
  functionIntervals?: TimedInterval[];
  existingBlocks?: BookingBlock[];
  agreedRateInr: number;
}): ConfirmResult {
  const queue =
    input.mode === 'ranked'
      ? reduceRanked(input.queue as RankedQueueState, { type: 'deposit_paid' })
      : reduceInstant(input.queue as InstantQueueState, { type: 'deposit_paid' });

  const intervals =
    input.functionIntervals ??
    (input.functionDates ?? []).map((date) => ({
      date,
      startMin: 360,
      endMin: 1320,
      role: 'crew',
      studioDisplayName: 'Studio',
      jobId: 'job',
    }));

  const prior = input.existingBlocks ?? [];
  const bookingBlocks: BookingBlock[] = [
    ...prior,
    ...intervals.map((iv, i) => ({
      id: `bb-${input.talentUserId}-${iv.date}-${i}`,
      jobId: iv.jobId ?? 'job',
      talentUserId: input.talentUserId,
      date: iv.date,
      startMin: iv.startMin,
      endMin: iv.endMin,
      role: iv.role ?? 'crew',
      status: 'confirmed' as const,
      studioDisplayName: iv.studioDisplayName ?? 'Studio',
    })),
  ];

  const dates = intervals.map((iv) => iv.date);
  const availability = lockBusyForBooking(input.availability, input.talentUserId, dates);

  return {
    queue,
    availability,
    bookingBlocks,
    depositInr: depositAmountInr(input.agreedRateInr),
  };
}
