import { applyTalentResponse } from '../OfferResponseService';
import { buildRankedQueue, startQueue } from '../OfferQueueService';
import type { RankedQueueState } from '../RankedOfferMachine';

describe('OfferResponseService', () => {
  it('maps pass to decline', () => {
    const started = startQueue('ranked', buildRankedQueue('j', ['t1', 't2'])) as RankedQueueState;
    const next = applyTalentResponse('ranked', started, 'j-r-1', 'pass') as RankedQueueState;
    expect(next.offers[0]?.status).toBe('declined');
    expect(next.offers[1]?.status).toBe('offered');
  });
});
