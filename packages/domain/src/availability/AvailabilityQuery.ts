import { normalizePageLimit, type CursorPage } from '../types';
import type { AvailabilityDay } from './AvailabilityService';

/** Filter open talent days — pagination helper for search indexes. */
export function pageOpenDays(
  days: AvailabilityDay[],
  date: string,
  page: CursorPage,
): { items: AvailabilityDay[]; nextCursor: string | null } {
  const limit = normalizePageLimit(page.limit);
  const open = days
    .filter((d) => d.date === date && d.status === 'open')
    .sort((a, b) => a.talentUserId.localeCompare(b.talentUserId));

  let start = 0;
  if (page.cursor) {
    const idx = open.findIndex((d) => d.talentUserId === page.cursor);
    start = idx >= 0 ? idx + 1 : 0;
  }
  const slice = open.slice(start, start + limit);
  const nextCursor =
    start + limit < open.length ? (slice[slice.length - 1]?.talentUserId ?? null) : null;
  return { items: slice, nextCursor };
}
