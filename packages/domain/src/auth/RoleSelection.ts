import type { PrimaryMode } from '../types';

const MODES: readonly PrimaryMode[] = ['studio', 'talent', 'both'] as const;

export function isValidPrimaryMode(value: string): value is PrimaryMode {
  return (MODES as readonly string[]).includes(value);
}

export function parsePrimaryMode(value: string): PrimaryMode {
  if (!isValidPrimaryMode(value)) {
    throw new Error('invalid_primary_mode');
  }
  return value;
}

/** E.164-ish: + and 10–15 digits */
export function isValidPhoneE164(phone: string): boolean {
  return /^\+[1-9]\d{9,14}$/.test(phone.trim());
}

export function assertPhoneE164(phone: string): string {
  const trimmed = phone.trim();
  if (!isValidPhoneE164(trimmed)) {
    throw new Error('invalid_phone');
  }
  return trimmed;
}
