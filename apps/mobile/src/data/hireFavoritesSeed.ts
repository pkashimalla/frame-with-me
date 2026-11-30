import type { DirectCheck, FavoriteLink, InterestRoundState } from '@frame-with-me/domain';
import { createInterestRound, addInterest } from '@frame-with-me/domain';

export const DEMO_JOB_ID = 'job_demo_008';
export const DEMO_STUDIO_ID = 'studio_sky';
export const DEMO_ME_TALENT = 'me';

export const CREW_NAMES: Record<string, string> = {
  t1: 'Ravi K',
  t2: 'Ananya',
  t3: 'Suresh',
  me: 'You',
};

export const STUDIO_NAMES: Record<string, string> = {
  studio_sky: 'Skyframe Studio',
};

/** Seed day marks per talent for Favorites strip hints. */
export const TALENT_DAY_MARKS: Record<string, Record<string, 'free' | 'busy' | 'booked' | 'empty'>> = {
  t1: { '2026-10-28': 'free', '2026-11-15': 'free' },
  t2: { '2026-10-28': 'busy', '2026-11-15': 'busy' },
  t3: { '2026-10-28': 'booked', '2026-11-15': 'free' },
};

export const SEED_FAVORITES: FavoriteLink[] = [
  {
    id: 'fav_s_t1',
    ownerUserId: DEMO_STUDIO_ID,
    ownerRole: 'studio',
    targetUserId: 't1',
    createdAt: '2026-10-01T00:00:00.000Z',
  },
  {
    id: 'fav_tal_stu',
    ownerUserId: DEMO_ME_TALENT,
    ownerRole: 'talent',
    targetUserId: DEMO_STUDIO_ID,
    createdAt: '2026-10-01T00:00:00.000Z',
  },
];

export function seedInterestRound(): InterestRoundState {
  let s = createInterestRound(DEMO_JOB_ID, 1);
  s = addInterest(s, 't1', CREW_NAMES.t1);
  s = addInterest(s, 't2', CREW_NAMES.t2);
  return s;
}

export const SEED_DIRECT_CHECKS: DirectCheck[] = [];
