import type { BookingBlock } from '@frame-with-me/domain';
import type { AvailabilityWindow } from '@frame-with-me/domain';

/** Week of 2026-11-15 (Sun) … demo only — one week, no history dump. */
export const DAYBOARD_WEEK = [
  '2026-11-15',
  '2026-11-16',
  '2026-11-17',
  '2026-11-18',
  '2026-11-19',
  '2026-11-20',
  '2026-11-21',
];

export const SEED_WINDOWS: AvailabilityWindow[] = [
  {
    id: 'w1',
    talentUserId: 'me',
    date: '2026-11-15',
    startMin: 360,
    endMin: 1320,
    source: 'manual',
  },
];

export const SEED_BLOCKS: BookingBlock[] = [
  {
    id: 'b1',
    jobId: 'job_haldi',
    talentUserId: 'me',
    date: '2026-11-15',
    startMin: 360,
    endMin: 600,
    role: 'second',
    status: 'confirmed',
    studioDisplayName: 'Skyframe Studio',
  },
  {
    id: 'b2',
    jobId: 'job_reception',
    talentUserId: 'me',
    date: '2026-11-15',
    startMin: 840,
    endMin: 1080,
    role: 'second',
    status: 'confirmed',
    studioDisplayName: 'Lens & Light',
  },
];

/** Demo offer times used by Accept conflict checks. */
export const DEMO_OFFER_TIGHT = { date: '2026-11-15', startMin: 630, endMin: 780 }; // 10:30–13:00
export const DEMO_OFFER_OK = { date: '2026-11-15', startMin: 720, endMin: 840 }; // would still buffer-fail vs 14:00 block; use evening free
