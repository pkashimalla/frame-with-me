export type CraftScoreInput = {
  completedJobs: number;
  onTimeAcceptRate: number; // 0–1
  ratingAvg: number; // 1–5
  noShowCount: number;
  streakWeeks: number;
  portfolioFreshDays: number | null;
  workedWith?: boolean;
};

export type SlateBand = 'good' | 'strong' | 'elite';

export type CraftProfile = {
  slateScore: number;
  slateBand: SlateBand;
  streakWeeks: number;
  portfolioFreshDays: number | null;
  workedWith: boolean;
};

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

/** Weights locked in research.md R6. */
export function computeSlateScore(input: CraftScoreInput): number {
  const completed = clamp(input.completedJobs, 0, 20) * 2; // max 40
  const onTime = clamp(input.onTimeAcceptRate, 0, 1) * 25;
  const rating = clamp((input.ratingAvg - 1) / 4, 0, 1) * 25;
  const noShowPenalty = input.noShowCount * 15;
  return Math.round(clamp(completed + onTime + rating - noShowPenalty, 0, 100));
}

export function slateBandFromScore(score: number): SlateBand {
  if (score >= 80) return 'elite';
  if (score >= 55) return 'strong';
  return 'good';
}

export function buildCraftProfile(input: CraftScoreInput): CraftProfile {
  const slateScore = computeSlateScore(input);
  return {
    slateScore,
    slateBand: slateBandFromScore(slateScore),
    streakWeeks: Math.max(0, input.streakWeeks),
    portfolioFreshDays: input.portfolioFreshDays,
    workedWith: Boolean(input.workedWith),
  };
}
