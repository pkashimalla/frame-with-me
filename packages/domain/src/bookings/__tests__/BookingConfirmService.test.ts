import { confirmDepositPaid, depositAmountInr } from '../BookingConfirmService';
import { buildRankedQueue, startQueue } from '../../offers/OfferQueueService';
import { reduceRanked, type RankedQueueState } from '../../offers/RankedOfferMachine';

describe('BookingConfirmService', () => {
  it('computes 25% deposit', () => {
    expect(depositAmountInr(10000)).toBe(2500);
  });

  it('confirm appends interval booking blocks', () => {
    let queue = startQueue('ranked', buildRankedQueue('job1', ['talent1'])) as RankedQueueState;
    queue = reduceRanked(queue, { type: 'accept', offerId: 'job1-r-1' });
    const result = confirmDepositPaid({
      mode: 'ranked',
      queue,
      availability: [{ talentUserId: 'talent1', date: '2026-11-01', status: 'open', source: 'manual' }],
      talentUserId: 'talent1',
      functionIntervals: [
        {
          date: '2026-11-01',
          startMin: 360,
          endMin: 600,
          role: 'second',
          studioDisplayName: 'Skyframe',
          jobId: 'job1',
        },
      ],
      agreedRateInr: 10000,
    });
    expect(result.queue.jobStatus).toBe('filled');
    expect(result.bookingBlocks).toHaveLength(1);
    expect(result.bookingBlocks[0]?.startMin).toBe(360);
    expect(result.bookingBlocks[0]?.endMin).toBe(600);
    expect(result.bookingBlocks[0]?.status).toBe('confirmed');
    expect(result.depositInr).toBe(2500);
  });
});
