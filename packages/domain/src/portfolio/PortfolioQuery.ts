export type PortfolioWorkItem = {
  id: string;
  thumbUrl: string;
  title?: string;
};

export type WorkPage<T> = {
  items: T[];
  page: number;
  pageSize: number;
  hasMore: boolean;
};

export const DEFAULT_WORK_PAGE_SIZE = 12;
export const MAX_WORK_PAGE_SIZE = 20;

export function normalizeWorkPageSize(pageSize?: number): number {
  const n = pageSize ?? DEFAULT_WORK_PAGE_SIZE;
  if (!Number.isFinite(n) || n < 1) return DEFAULT_WORK_PAGE_SIZE;
  return Math.min(Math.floor(n), MAX_WORK_PAGE_SIZE);
}

/** Zero-based page of work items; pageSize capped at 20. */
export function pageWorkItems<T>(
  all: readonly T[],
  page: number,
  pageSize?: number,
): WorkPage<T> {
  const size = normalizeWorkPageSize(pageSize);
  const p = Number.isFinite(page) ? Math.max(0, Math.floor(page)) : 0;
  const start = p * size;
  const items = all.slice(start, start + size);
  return {
    items,
    page: p,
    pageSize: size,
    hasMore: start + size < all.length,
  };
}
