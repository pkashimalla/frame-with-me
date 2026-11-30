export type Locale = 'en' | 'te' | 'hi';
export type PrimaryMode = 'studio' | 'talent' | 'both';

/** Display-only profile flavor — never gates hire/work. */
export type ProfileFlavor = 'studio_brand' | 'solo' | 'unset';

export type JobPartyRole = 'hirer' | 'worker';

export type JobParties = {
  hirerUserId: string;
  workerUserId: string;
  depositPayerUserId: string;
};

export type CursorPage = { limit?: number; cursor?: string };

export type Page<T> = {
  items: T[];
  nextCursor: string | null;
};

export const DEFAULT_PAGE_LIMIT = 20;
export const MAX_PAGE_LIMIT = 50;

export function normalizePageLimit(limit?: number): number {
  const n = limit ?? DEFAULT_PAGE_LIMIT;
  if (!Number.isFinite(n) || n < 1) return DEFAULT_PAGE_LIMIT;
  return Math.min(Math.floor(n), MAX_PAGE_LIMIT);
}

export type User = {
  id: string;
  phoneE164: string;
  primaryMode: PrimaryMode | null;
  locale: Locale;
  suspendedAt: string | null;
};

export type OfferMode = 'ranked' | 'instant';

export type RankedOfferStatus =
  | 'queued'
  | 'offered'
  | 'accepted'
  | 'deposit_pending'
  | 'confirmed'
  | 'declined'
  | 'expired'
  | 'cancelled';

export type InstantOfferStatus =
  | 'queued'
  | 'offered'
  | 'accepted'
  | 'deposit_pending'
  | 'confirmed'
  | 'declined'
  | 'expired'
  | 'expired_lost'
  | 'cancelled';

export type AvailabilityStatus = 'open' | 'busy' | 'blocked';
