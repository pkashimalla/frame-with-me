export type MonthCell = {
  date: string | null;
  inMonth: boolean;
  /** Day of month 1–31 when inMonth */
  day?: number;
};

/** Monday-first week; `month` is 1–12. Dates as YYYY-MM-DD. */
export function buildMonthCells(year: number, month: number): MonthCell[] {
  if (!Number.isInteger(year) || month < 1 || month > 12) {
    throw new Error('invalid_month');
  }
  const first = new Date(Date.UTC(year, month - 1, 1));
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  // JS: 0=Sun…6=Sat → Monday-first index 0=Mon
  const jsDow = first.getUTCDay();
  const mondayIndex = (jsDow + 6) % 7;

  const cells: MonthCell[] = [];
  for (let i = 0; i < mondayIndex; i++) {
    cells.push({ date: null, inMonth: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const mm = String(month).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    cells.push({ date: `${year}-${mm}-${dd}`, inMonth: true, day: d });
  }
  while (cells.length % 7 !== 0) {
    cells.push({ date: null, inMonth: false });
  }
  while (cells.length < 42) {
    cells.push({ date: null, inMonth: false });
  }
  return cells.slice(0, 42);
}

export function shiftMonth(
  year: number,
  month: number,
  delta: number,
): { year: number; month: number } {
  const idx = year * 12 + (month - 1) + delta;
  return { year: Math.floor(idx / 12), month: (idx % 12) + 1 };
}
