import { normalizePageLimit, type CursorPage, type Page } from '../types';

export type LookbookCard = {
  userId: string;
  displayName: string;
  city: string;
  roles: string[];
  dayRateInr: number;
  ratingAvg: number;
  thumbUrl: string;
  verified: boolean;
};

/** Lookbook returns thumbnails only — never phone. */
export function pageLookbook(cards: LookbookCard[], page: CursorPage): Page<LookbookCard> {
  const limit = normalizePageLimit(page.limit);
  const sorted = [...cards].sort((a, b) => a.userId.localeCompare(b.userId));
  let start = 0;
  if (page.cursor) {
    const idx = sorted.findIndex((c) => c.userId === page.cursor);
    start = idx >= 0 ? idx + 1 : 0;
  }
  const items = sorted.slice(start, start + limit).map(({ ...card }) => card);
  const nextCursor =
    start + limit < sorted.length ? (items[items.length - 1]?.userId ?? null) : null;
  return { items, nextCursor };
}
