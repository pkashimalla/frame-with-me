import { normalizePageLimit, type CursorPage, type Page } from '../types';
import type { JobSummary } from '../ports/JobRepository';

export function pageJobSummaries(all: JobSummary[], page: CursorPage): Page<JobSummary> {
  const limit = normalizePageLimit(page.limit);
  const sorted = [...all].sort((a, b) => a.id.localeCompare(b.id));
  let start = 0;
  if (page.cursor) {
    const idx = sorted.findIndex((j) => j.id === page.cursor);
    start = idx >= 0 ? idx + 1 : 0;
  }
  const items = sorted.slice(start, start + limit);
  const nextCursor =
    start + limit < sorted.length ? (items[items.length - 1]?.id ?? null) : null;
  return { items, nextCursor };
}
