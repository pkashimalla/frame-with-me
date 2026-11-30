import {
  aggregateDayMarks,
  aggregateStudioDayMarks,
  markFromKinds,
  blocksForDate,
} from '../dayStatus';

describe('dayStatus', () => {
  it('prefers booked over busy', () => {
    expect(markFromKinds(['busy', 'booked'])).toBe('booked');
  });

  it('marks mixed when free and busy', () => {
    expect(markFromKinds(['free', 'busy'])).toBe('mixed');
  });

  it('aggregates by date', () => {
    const marks = aggregateDayMarks([
      {
        id: '1',
        date: '2026-10-30',
        startMin: 360,
        endMin: 600,
        label: 'Haldi',
        kind: 'booked',
      },
      {
        id: '2',
        date: '2026-10-31',
        startMin: 600,
        endMin: 900,
        label: 'Busy',
        kind: 'busy',
      },
    ]);
    expect(marks['2026-10-30']).toBe('booked');
    expect(marks['2026-10-31']).toBe('busy');
  });

  it('studio accepted wins over shoot', () => {
    const marks = aggregateStudioDayMarks([
      {
        id: 'a',
        date: '2026-10-30',
        title: 'Wedding',
        startMin: 600,
        endMin: 1200,
        roleNeeded: 'second',
        acceptStatus: 'waiting',
      },
      {
        id: 'b',
        date: '2026-10-30',
        title: 'Wedding',
        functionLabel: 'Reception',
        startMin: 1020,
        endMin: 1320,
        roleNeeded: 'cine',
        acceptStatus: 'accepted',
      },
    ]);
    expect(marks['2026-10-30']).toBe('accepted');
  });

  it('filters blocks for date', () => {
    const list = blocksForDate(
      [
        {
          id: '1',
          date: '2026-10-30',
          startMin: 100,
          endMin: 200,
          label: 'A',
          kind: 'free',
        },
        {
          id: '2',
          date: '2026-10-31',
          startMin: 100,
          endMin: 200,
          label: 'B',
          kind: 'free',
        },
      ],
      '2026-10-30',
    );
    expect(list).toHaveLength(1);
    expect(list[0]?.label).toBe('A');
  });
});
