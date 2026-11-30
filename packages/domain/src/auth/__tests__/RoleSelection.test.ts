import { assertPhoneE164, isValidPhoneE164, parsePrimaryMode } from '../RoleSelection';

describe('RoleSelection', () => {
  it('parses studio/talent/both', () => {
    expect(parsePrimaryMode('studio')).toBe('studio');
    expect(parsePrimaryMode('talent')).toBe('talent');
    expect(parsePrimaryMode('both')).toBe('both');
  });

  it('rejects invalid mode', () => {
    expect(() => parsePrimaryMode('admin')).toThrow('invalid_primary_mode');
  });

  it('validates E.164 phones', () => {
    expect(isValidPhoneE164('+919876543210')).toBe(true);
    expect(isValidPhoneE164('9876543210')).toBe(false);
    expect(assertPhoneE164('+919876543210')).toBe('+919876543210');
    expect(() => assertPhoneE164('bad')).toThrow('invalid_phone');
  });
});
