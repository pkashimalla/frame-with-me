import { buildMonthCells, shiftMonth } from '../monthGrid';

describe('monthGrid', () => {
  it('builds 42 cells for a month', () => {
    const cells = buildMonthCells(2026, 10);
    expect(cells).toHaveLength(42);
    const inMonth = cells.filter((c) => c.inMonth);
    expect(inMonth).toHaveLength(31);
    expect(inMonth[0]?.date).toBe('2026-10-01');
    expect(inMonth[30]?.date).toBe('2026-10-31');
  });

  it('pads leading days for Monday-first grid', () => {
    // 2026-10-01 is Thursday → 3 leading pads (Mon Tue Wed)
    const cells = buildMonthCells(2026, 10);
    expect(cells[0]?.inMonth).toBe(false);
    expect(cells[3]?.date).toBe('2026-10-01');
  });

  it('shifts month across year', () => {
    expect(shiftMonth(2026, 12, 1)).toEqual({ year: 2027, month: 1 });
    expect(shiftMonth(2026, 1, -1)).toEqual({ year: 2025, month: 12 });
  });

  it('rejects invalid month', () => {
    expect(() => buildMonthCells(2026, 0)).toThrow('invalid_month');
  });
});
