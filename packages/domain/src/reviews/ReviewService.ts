export type ReviewInput = {
  jobId: string;
  fromUserId: string;
  toUserId: string;
  rating: number;
  body?: string;
  noShowReport?: boolean;
  jobStatus: string;
  existingReviews: Array<{ jobId: string; fromUserId: string }>;
};

export function validateReview(input: ReviewInput): void {
  if (input.jobStatus !== 'completed') throw new Error('job_not_completed');
  if (input.rating < 1 || input.rating > 5) throw new Error('invalid_rating');
  if (input.fromUserId === input.toUserId) throw new Error('cannot_self_review');
  const dup = input.existingReviews.some(
    (r) => r.jobId === input.jobId && r.fromUserId === input.fromUserId,
  );
  if (dup) throw new Error('already_reviewed');
}
