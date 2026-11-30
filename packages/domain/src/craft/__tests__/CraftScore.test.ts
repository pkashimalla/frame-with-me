import { buildCraftProfile, computeSlateScore, slateBandFromScore } from '../CraftScore';

describe('CraftScore', () => {
  it('scores completed + rating highly', () => {
    const score = computeSlateScore({
      completedJobs: 20,
      onTimeAcceptRate: 1,
      ratingAvg: 5,
      noShowCount: 0,
      streakWeeks: 3,
      portfolioFreshDays: 7,
    });
    expect(score).toBe(90);
    expect(slateBandFromScore(score)).toBe('elite');
  });

  it('penalizes no-shows', () => {
    const score = computeSlateScore({
      completedJobs: 10,
      onTimeAcceptRate: 1,
      ratingAvg: 5,
      noShowCount: 2,
      streakWeeks: 1,
      portfolioFreshDays: 30,
    });
    expect(score).toBeLessThan(80);
  });

  it('builds profile DTO', () => {
    const p = buildCraftProfile({
      completedJobs: 5,
      onTimeAcceptRate: 0.8,
      ratingAvg: 4.5,
      noShowCount: 0,
      streakWeeks: 2,
      portfolioFreshDays: 14,
      workedWith: true,
    });
    expect(p.workedWith).toBe(true);
    expect(p.streakWeeks).toBe(2);
    expect(['good', 'strong', 'elite']).toContain(p.slateBand);
  });
});
