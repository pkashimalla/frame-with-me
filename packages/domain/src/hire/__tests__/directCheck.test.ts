import {
  canTalkAfterDirectCheck,
  createDirectCheck,
  isDirectCheckHireConfirmed,
  reduceDirectCheck,
} from '../directCheck';

describe('directCheck', () => {
  const base = createDirectCheck({
    id: 'dc1',
    jobId: 'job1',
    studioUserId: 's1',
    talentUserId: 't1',
    date: '2026-11-15',
    roleLabel: 'second',
  });

  it('accept enables talk but not hire confirm', () => {
    const next = reduceDirectCheck(base, { type: 'accept' });
    expect(next.status).toBe('accepted');
    expect(canTalkAfterDirectCheck(next)).toBe(true);
    expect(isDirectCheckHireConfirmed(next)).toBe(false);
  });

  it('pass is terminal', () => {
    const next = reduceDirectCheck(base, { type: 'pass' });
    expect(next.status).toBe('passed');
    expect(reduceDirectCheck(next, { type: 'accept' }).status).toBe('passed');
  });
});
