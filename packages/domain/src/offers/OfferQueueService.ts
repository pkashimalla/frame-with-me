import { reduceInstant, type InstantOffer, type InstantQueueState } from './InstantOfferMachine';
import { assertRankedInvariant, reduceRanked, type RankedOffer, type RankedQueueState } from './RankedOfferMachine';

export function buildRankedQueue(
  jobId: string,
  talentIdsInOrder: string[],
): RankedQueueState {
  const offers: RankedOffer[] = talentIdsInOrder.map((talentUserId, i) => ({
    id: `${jobId}-r-${i + 1}`,
    talentUserId,
    position: i + 1,
    status: 'queued',
  }));
  return { jobId, offers, jobStatus: 'offering' };
}

export function buildInstantQueue(
  jobId: string,
  talentIdsInOrder: string[],
): InstantQueueState {
  const offers: InstantOffer[] = talentIdsInOrder.map((talentUserId, i) => ({
    id: `${jobId}-i-${i + 1}`,
    talentUserId,
    position: i + 1,
    status: 'queued',
  }));
  return { jobId, offers, jobStatus: 'offering' };
}

export function startQueue(
  mode: 'ranked' | 'instant',
  state: RankedQueueState | InstantQueueState,
): RankedQueueState | InstantQueueState {
  if (mode === 'ranked') {
    const next = reduceRanked(state as RankedQueueState, { type: 'start' });
    assertRankedInvariant(next);
    return next;
  }
  return reduceInstant(state as InstantQueueState, { type: 'start' });
}
