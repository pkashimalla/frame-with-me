import { DEMO_ME_TALENT, DEMO_STUDIO_ID } from './hireFavoritesSeed';

/** Active demo job parties — hirer pays deposit; worker is hired. */
export const DEMO_ACTIVE_JOB = {
  jobId: 'job_demo_008',
  hirerUserId: DEMO_STUDIO_ID,
  workerUserId: DEMO_ME_TALENT,
  hirerLabel: 'Skyframe Studio',
  workerLabel: 'You',
} as const;

/** Actor for deposit screen demos (hirer). */
export const DEMO_DEPOSIT_ACTOR_ID = DEMO_STUDIO_ID;

/** Actor for offer accept demos (worker). */
export const DEMO_OFFER_ACTOR_ID = DEMO_ME_TALENT;
