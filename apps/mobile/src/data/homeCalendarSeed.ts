import type { DayBlockDetail, StudioDayProgram } from '@frame-with-me/domain';
import { withIzzatSharePrograms } from './izzatShareSeed';

/** Demo blocks for talent / hire inspect (Oct–Nov 2026). */
export const TALENT_DAY_BLOCKS: DayBlockDetail[] = [
  {
    id: 'tb1',
    date: '2026-10-30',
    startMin: 660,
    endMin: 1380,
    label: 'Wedding — Lead',
    kind: 'booked',
  },
  {
    id: 'tb2',
    date: '2026-11-12',
    startMin: 360,
    endMin: 600,
    label: 'Haldi',
    kind: 'booked',
  },
  {
    id: 'tb3',
    date: '2026-11-12',
    startMin: 1020,
    endMin: 1320,
    label: 'Reception',
    kind: 'booked',
  },
  {
    id: 'tb4',
    date: '2026-11-08',
    startMin: 540,
    endMin: 720,
    label: 'Busy',
    kind: 'busy',
  },
  {
    id: 'tb5',
    date: '2026-11-15',
    startMin: 360,
    endMin: 720,
    label: 'Free morning',
    kind: 'free',
  },
];

const BASE_STUDIO_PROGRAMS: StudioDayProgram[] = [
  {
    id: 'sp1',
    date: '2026-10-30',
    title: 'Saturday wedding',
    functionLabel: 'Full day',
    placeCity: 'Hyderabad',
    startMin: 660,
    endMin: 1380,
    roleNeeded: 'second',
    acceptStatus: 'accepted',
    depositPending: true,
  },
  {
    id: 'sp2',
    date: '2026-11-12',
    title: 'Sharma wedding',
    functionLabel: 'Haldi',
    placeCity: 'Hyderabad',
    startMin: 360,
    endMin: 600,
    roleNeeded: 'assistant',
    acceptStatus: 'waiting',
  },
  {
    id: 'sp3',
    date: '2026-11-12',
    title: 'Sharma wedding',
    functionLabel: 'Reception',
    placeCity: 'Hyderabad',
    startMin: 1020,
    endMin: 1320,
    roleNeeded: 'cine',
    acceptStatus: 'accepted',
  },
  {
    id: 'sp4',
    date: '2026-11-20',
    title: 'Corporate event',
    functionLabel: 'Main',
    placeCity: 'Hyderabad',
    startMin: 600,
    endMin: 1080,
    roleNeeded: 'second',
    acceptStatus: 'open',
  },
];

/** Includes izzat demo Chennai program for Status share happy path. */
export const STUDIO_PROGRAMS: StudioDayProgram[] =
  withIzzatSharePrograms(BASE_STUDIO_PROGRAMS);

/** Blocks visible when studio inspects a day on hire calendar (their own schedule). */
export const STUDIO_OWN_BLOCKS: DayBlockDetail[] = [
  {
    id: 'sb1',
    date: '2026-10-30',
    startMin: 660,
    endMin: 1380,
    label: 'Saturday wedding',
    kind: 'booked',
  },
  {
    id: 'sb2',
    date: '2026-11-12',
    startMin: 360,
    endMin: 600,
    label: 'Haldi',
    kind: 'booked',
  },
  {
    id: 'sb3',
    date: '2026-11-12',
    startMin: 1020,
    endMin: 1320,
    label: 'Reception',
    kind: 'booked',
  },
];
