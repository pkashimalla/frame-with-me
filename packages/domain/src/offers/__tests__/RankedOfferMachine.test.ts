import {
  assertRankedInvariant,
  reduceRanked,
  type RankedQueueState,
} from '../RankedOfferMachine';
import { buildRankedQueue, startQueue } from '../OfferQueueService';

function base(): RankedQueueState {
  return buildRankedQueue('job1', ['t1', 't2', 't3']);
}

describe('RankedOfferMachine', () => {
  it('offers only first talent on start', () => {
    const started = startQueue('ranked', base()) as RankedQueueState;
    assertRankedInvariant(started);
    expect(started.offers[0]?.status).toBe('offered');
    expect(started.offers[1]?.status).toBe('queued');
  });

  it('advances on decline', () => {
    let s = startQueue('ranked', base()) as RankedQueueState;
    s = reduceRanked(s, { type: 'decline', offerId: 'job1-r-1' });
    assertRankedInvariant(s);
    expect(s.offers[0]?.status).toBe('declined');
    expect(s.offers[1]?.status).toBe('offered');
  });

  it('advances on expire and unfills when empty', () => {
    let s = startQueue('ranked', buildRankedQueue('job1', ['t1'])) as RankedQueueState;
    s = reduceRanked(s, { type: 'expire', offerId: 'job1-r-1' });
    expect(s.jobStatus).toBe('unfilled');
  });

  it('accept → deposit_pending → confirmed fills job', () => {
    let s = startQueue('ranked', base()) as RankedQueueState;
    s = reduceRanked(s, { type: 'accept', offerId: 'job1-r-1' });
    expect(s.offers[0]?.status).toBe('deposit_pending');
    s = reduceRanked(s, { type: 'deposit_paid' });
    expect(s.offers[0]?.status).toBe('confirmed');
    expect(s.jobStatus).toBe('filled');
  });
});
