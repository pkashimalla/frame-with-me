import { validateReview } from '../ReviewService';

describe('ReviewService', () => {
  it('allows one review after completed', () => {
    expect(() =>
      validateReview({
        jobId: 'j1',
        fromUserId: 'a',
        toUserId: 'b',
        rating: 5,
        jobStatus: 'completed',
        existingReviews: [],
      }),
    ).not.toThrow();
  });

  it('blocks incomplete jobs and duplicates', () => {
    expect(() =>
      validateReview({
        jobId: 'j1',
        fromUserId: 'a',
        toUserId: 'b',
        rating: 5,
        jobStatus: 'filled',
        existingReviews: [],
      }),
    ).toThrow('job_not_completed');

    expect(() =>
      validateReview({
        jobId: 'j1',
        fromUserId: 'a',
        toUserId: 'b',
        rating: 4,
        jobStatus: 'completed',
        existingReviews: [{ jobId: 'j1', fromUserId: 'a' }],
      }),
    ).toThrow('already_reviewed');
  });
});
