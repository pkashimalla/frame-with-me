import { endMinFromDuration, validateCallSheet } from '../CallSheetService';

const base = {
  studioUserId: 's1',
  name: 'Wedding',
  eventTypes: ['wedding'],
  venueArea: 'Hyderabad',
  roleNeeded: 'second',
  rateOfferedInr: 5000,
  offerMode: 'ranked' as const,
  acceptWindowSec: 3600,
};

describe('CallSheetService timed functions', () => {
  it('accepts start/end minutes', () => {
    const job = validateCallSheet({
      ...base,
      functionDates: [{ label: 'Haldi', date: '2026-11-15', startMin: 360, endMin: 600 }],
    });
    expect(job.functionDates[0]?.endMin).toBe(600);
  });

  it('rejects end before start', () => {
    expect(() =>
      validateCallSheet({
        ...base,
        functionDates: [{ label: 'Bad', date: '2026-11-15', startMin: 600, endMin: 360 }],
      }),
    ).toThrow('end_before_start');
  });

  it('endMinFromDuration', () => {
    expect(endMinFromDuration(360, 240)).toBe(600);
  });
});
