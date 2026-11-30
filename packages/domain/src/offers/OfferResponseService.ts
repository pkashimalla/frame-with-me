import { reduceInstant, type InstantQueueState } from './InstantOfferMachine';
import { reduceRanked, type RankedQueueState } from './RankedOfferMachine';

export type OfferAction = 'accept' | 'pass';

export function applyTalentResponse(
  mode: 'ranked' | 'instant',
  state: RankedQueueState | InstantQueueState,
  offerId: string,
  action: OfferAction,
): RankedQueueState | InstantQueueState {
  const event =
    action === 'accept'
      ? ({ type: 'accept' as const, offerId })
      : ({ type: 'decline' as const, offerId });

  if (mode === 'ranked') {
    return reduceRanked(state as RankedQueueState, event);
  }
  return reduceInstant(state as InstantQueueState, event);
}
