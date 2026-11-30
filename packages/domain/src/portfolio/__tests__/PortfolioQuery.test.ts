import { pageWorkItems, normalizeWorkPageSize } from '../PortfolioQuery';

describe('PortfolioQuery', () => {
  const all = Array.from({ length: 25 }, (_, i) => ({ id: `w${i}` }));

  it('pages with default size 12', () => {
    const p0 = pageWorkItems(all, 0);
    expect(p0.items).toHaveLength(12);
    expect(p0.page).toBe(0);
    expect(p0.pageSize).toBe(12);
    expect(p0.hasMore).toBe(true);
  });

  it('returns last page without overflow', () => {
    const p2 = pageWorkItems(all, 2);
    expect(p2.items).toHaveLength(1);
    expect(p2.hasMore).toBe(false);
  });

  it('caps pageSize at 20', () => {
    expect(normalizeWorkPageSize(50)).toBe(20);
    const p = pageWorkItems(all, 0, 50);
    expect(p.pageSize).toBe(20);
    expect(p.items).toHaveLength(20);
  });

  it('treats negative page as 0', () => {
    expect(pageWorkItems(all, -3).page).toBe(0);
  });
});
