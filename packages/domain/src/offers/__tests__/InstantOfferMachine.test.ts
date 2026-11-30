import { reduceInstant, type InstantQueueState } from '../InstantOfferMachine';
import { buildInstantQueue, startQueue } from '../OfferQueueService';

describe('InstantOfferMachine', () => {
  it('offers all in parallel on start', () => {
    const s = startQueue('instant', buildInstantQueue('job1', ['a', 'b'])) as InstantQueueState;
    expect(s.offers.every((o) => o.status === 'offered')).toBe(true);
  });

  it('first accept wins; others expired_lost', () => {
    let s = startQueue('instant', buildInstantQueue('job1', ['a', 'b'])) as InstantQueueState;
    s = reduceInstant(s, { type: 'accept', offerId: 'job1-i-1' });
    expect(s.offers[0]?.status).toBe('deposit_pending');
    expect(s.offers[1]?.status).toBe('expired_lost');
  });

  it('unfills when all expire', () => {
    let s = startQueue('instant', buildInstantQueue('job1', ['a'])) as InstantQueueState;
    s = reduceInstant(s, { type: 'expire', offerId: 'job1-i-1' });
    expect(s.jobStatus).toBe('unfilled');
  });
});
