import { hasConflict, lockBusyForBooking, setManualStatus } from '../AvailabilityService';

describe('AvailabilityService', () => {
  it('detects busy conflict', () => {
    const days = setManualStatus([], 't1', '2026-11-01', 'busy');
    expect(hasConflict(days, 't1', ['2026-11-01'])).toBe(true);
    expect(hasConflict(days, 't1', ['2026-11-02'])).toBe(false);
  });

  it('auto-busy from booking overrides open', () => {
    let days = setManualStatus([], 't1', '2026-11-01', 'open');
    days = lockBusyForBooking(days, 't1', ['2026-11-01']);
    expect(days[0]?.status).toBe('busy');
    expect(days[0]?.source).toBe('booking');
  });
});
