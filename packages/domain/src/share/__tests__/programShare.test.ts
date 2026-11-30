import {
  assertShareTextHasNoMoney,
  buildShareCaption,
  isShareableProgramDay,
  toProgramDayContext,
} from '../programShare';
import type { StudioDayProgram } from '../../calendar/dayStatus';

const base: StudioDayProgram = {
  id: 'sp1',
  date: '2026-10-30',
  title: 'Saturday wedding',
  functionLabel: 'Haldi',
  placeCity: 'Chennai',
  startMin: 660,
  endMin: 1380,
  roleNeeded: 'second',
  acceptStatus: 'accepted',
  depositPending: true,
};

describe('programShare', () => {
  it('maps to safe context and omits deposit', () => {
    const ctx = toProgramDayContext(base);
    expect(ctx).toEqual({
      programId: 'sp1',
      date: '2026-10-30',
      placeCity: 'Chennai',
      functionLabel: 'Haldi',
      title: 'Saturday wedding',
      acceptStatus: 'accepted',
    });
    expect(ctx).not.toHaveProperty('depositPending');
    expect(ctx).not.toHaveProperty('roleNeeded');
  });

  it('builds money-safe captions', () => {
    const ctx = toProgramDayContext(base);
    expect(buildShareCaption('going', ctx)).toBe('Going to Chennai for a program');
    expect(buildShareCaption('on_set', ctx)).toBe('On set · Haldi');
    expect(buildShareCaption('program_complete', ctx)).toBe('Program complete');
  });

  it('rejects money in share text', () => {
    expect(() => assertShareTextHasNoMoney('Deposit locked ₹500')).toThrow(
      'share_text_contains_money',
    );
    expect(() => assertShareTextHasNoMoney('Got paid via UPI')).toThrow(
      'share_text_contains_money',
    );
    expect(() => assertShareTextHasNoMoney('Day rate 3k')).toThrow(
      'share_text_contains_money',
    );
    expect(() => assertShareTextHasNoMoney('Going to Chennai for a program')).not.toThrow();
  });

  it('rejects money in program title when mapping', () => {
    expect(() =>
      toProgramDayContext({ ...base, title: 'Job for ₹3000' }),
    ).toThrow('share_text_contains_money');
  });

  it('detects shareable program days', () => {
    expect(isShareableProgramDay([base], '2026-10-30')).toBe(true);
    expect(isShareableProgramDay([base], '2026-11-01')).toBe(false);
  });
});
