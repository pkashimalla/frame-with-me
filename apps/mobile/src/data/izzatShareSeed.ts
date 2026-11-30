import type { StudioDayProgram } from '@frame-with-me/domain';

/** Demo “today” for izzat Status share happy path (align with home default selected). */
export const IZZAT_DEMO_DATE = '2026-10-30';

/** Chennai program — no ₹ / deposit in title (depositPending stays off share mapping). */
export const IZZAT_DEMO_PROGRAM: StudioDayProgram = {
  id: 'izzat-chennai',
  date: IZZAT_DEMO_DATE,
  title: 'Chennai wedding program',
  functionLabel: 'Full day',
  placeCity: 'Chennai',
  startMin: 540,
  endMin: 1320,
  roleNeeded: 'second',
  acceptStatus: 'accepted',
  depositPending: true,
};

export function withIzzatSharePrograms(
  programs: StudioDayProgram[],
): StudioDayProgram[] {
  if (programs.some((p) => p.id === IZZAT_DEMO_PROGRAM.id)) return programs;
  return [...programs, IZZAT_DEMO_PROGRAM];
}
