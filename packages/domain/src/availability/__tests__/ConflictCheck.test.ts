import { checkConflict, fitsAvailabilityWindow } from '../ConflictCheck';
import { migrateLegacyDay } from '../migrateLegacyDay';

describe('ConflictCheck', () => {
  it('detects overlap', () => {
    const r = checkConflict({
      candidate: { date: '2026-11-15', startMin: 600, endMin: 720 },
      existing: [{ date: '2026-11-15', startMin: 660, endMin: 780 }],
    });
    expect(r.status).toBe('overlap');
    expect(r.reasonKey).toBe('conflict.overlap');
  });

  it('detects buffer violation (90m default)', () => {
    const r = checkConflict({
      candidate: { date: '2026-11-15', startMin: 630, endMin: 780 }, // 10:30–13:00
      existing: [{ date: '2026-11-15', startMin: 360, endMin: 600 }], // 06:00–10:00
    });
    expect(r.status).toBe('buffer_violation');
    expect(r.reasonKey).toBe('conflict.buffer');
  });

  it('allows gap ≥ 90 minutes', () => {
    const r = checkConflict({
      candidate: { date: '2026-11-15', startMin: 720, endMin: 960 }, // 12:00–16:00
      existing: [{ date: '2026-11-15', startMin: 360, endMin: 600 }], // 06:00–10:00
    });
    expect(r.status).toBe('ok');
  });

  it('fitsAvailabilityWindow covers candidate', () => {
    expect(
      fitsAvailabilityWindow(
        { date: '2026-11-15', startMin: 420, endMin: 660 },
        [{ date: '2026-11-15', startMin: 360, endMin: 720 }],
      ),
    ).toBe(true);
    expect(
      fitsAvailabilityWindow(
        { date: '2026-11-15', startMin: 1020, endMin: 1320 },
        [{ date: '2026-11-15', startMin: 360, endMin: 720 }],
      ),
    ).toBe(false);
  });
});

describe('migrateLegacyDay', () => {
  it('maps open to 06:00–22:00', () => {
    const w = migrateLegacyDay({ talentUserId: 't1', date: '2026-11-15', status: 'open' });
    expect(w).toEqual([
      {
        talentUserId: 't1',
        date: '2026-11-15',
        startMin: 360,
        endMin: 1320,
        source: 'migrated',
      },
    ]);
  });

  it('maps busy to empty', () => {
    expect(migrateLegacyDay({ talentUserId: 't1', date: '2026-11-15', status: 'busy' })).toEqual(
      [],
    );
  });
});
