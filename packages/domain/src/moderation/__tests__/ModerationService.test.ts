import { forceCancelJob, suspendUser } from '../ModerationService';

describe('ModerationService', () => {
  it('requires reason and cancels open offers', () => {
    expect(() =>
      suspendUser({
        user: { id: 'u1', suspendedAt: null, suspendedReason: null },
        reason: '  ',
        openOffers: [],
        nowIso: '2026-10-26T00:00:00Z',
      }),
    ).toThrow('reason_required');

    const result = suspendUser({
      user: { id: 'u1', suspendedAt: null, suspendedReason: null },
      reason: 'no-show pattern',
      openOffers: [
        { id: 'o1', status: 'offered' },
        { id: 'o2', status: 'confirmed' },
      ],
      nowIso: '2026-10-26T00:00:00Z',
    });
    expect(result.user.suspendedAt).toBeTruthy();
    expect(result.cancelledOffers[0]?.status).toBe('cancelled');
    expect(result.cancelledOffers[1]?.status).toBe('confirmed');
    expect(result.audit.action).toBe('suspend');
  });

  it('force-cancels with audit', () => {
    const r = forceCancelJob({
      jobId: 'j1',
      reason: 'safety',
      nowIso: '2026-10-26T00:00:00Z',
    });
    expect(r.jobStatus).toBe('cancelled');
    expect(r.audit.targetId).toBe('j1');
  });
});
