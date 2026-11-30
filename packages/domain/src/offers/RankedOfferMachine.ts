import type { RankedOfferStatus } from '../types';

export type RankedOffer = {
  id: string;
  talentUserId: string;
  position: number;
  status: RankedOfferStatus;
};

export type RankedQueueState = {
  jobId: string;
  offers: RankedOffer[];
  jobStatus: 'offering' | 'filled' | 'unfilled' | 'cancelled';
};

export type RankedEvent =
  | { type: 'start' }
  | { type: 'accept'; offerId: string }
  | { type: 'decline'; offerId: string }
  | { type: 'expire'; offerId: string }
  | { type: 'cancel' }
  | { type: 'deposit_paid' };

function sorted(offers: RankedOffer[]): RankedOffer[] {
  return [...offers].sort((a, b) => a.position - b.position);
}

function activeOffered(offers: RankedOffer[]): RankedOffer[] {
  return offers.filter((o) => o.status === 'offered');
}

function offerNext(state: RankedQueueState): RankedQueueState {
  const offers = sorted(state.offers).map((o) => ({ ...o }));
  const next = offers.find((o) => o.status === 'queued');
  if (!next) {
    return { ...state, offers, jobStatus: 'unfilled' };
  }
  next.status = 'offered';
  return { ...state, offers, jobStatus: 'offering' };
}

/** Ranked: at most one `offered` at a time. */
export function reduceRanked(state: RankedQueueState, event: RankedEvent): RankedQueueState {
  if (state.jobStatus === 'cancelled' || state.jobStatus === 'filled') {
    return state;
  }

  switch (event.type) {
    case 'start': {
      if (activeOffered(state.offers).length > 0) return state;
      return offerNext({ ...state, jobStatus: 'offering' });
    }
    case 'accept': {
      const offers = state.offers.map((o) => {
        if (o.id === event.offerId && o.status === 'offered') {
          return { ...o, status: 'accepted' as const };
        }
        return { ...o };
      });
      const accepted = offers.find((o) => o.id === event.offerId);
      if (!accepted || accepted.status !== 'accepted') return state;
      const withDeposit = offers.map((o) =>
        o.id === event.offerId ? { ...o, status: 'deposit_pending' as const } : o,
      );
      return { ...state, offers: withDeposit, jobStatus: 'offering' };
    }
    case 'decline':
    case 'expire': {
      const terminal: RankedOfferStatus = event.type === 'decline' ? 'declined' : 'expired';
      const offers = state.offers.map((o) =>
        o.id === event.offerId && o.status === 'offered' ? { ...o, status: terminal } : { ...o },
      );
      const touched = offers.find((o) => o.id === event.offerId);
      if (!touched || (touched.status !== 'declined' && touched.status !== 'expired')) {
        return state;
      }
      return offerNext({ ...state, offers });
    }
    case 'cancel': {
      return {
        ...state,
        jobStatus: 'cancelled',
        offers: state.offers.map((o) =>
          o.status === 'queued' || o.status === 'offered'
            ? { ...o, status: 'cancelled' as const }
            : o,
        ),
      };
    }
    case 'deposit_paid': {
      const offers = state.offers.map((o) =>
        o.status === 'deposit_pending' ? { ...o, status: 'confirmed' as const } : o,
      );
      const confirmed = offers.some((o) => o.status === 'confirmed');
      return { ...state, offers, jobStatus: confirmed ? 'filled' : state.jobStatus };
    }
    default:
      return state;
  }
}

export function assertRankedInvariant(state: RankedQueueState): void {
  const offered = activeOffered(state.offers);
  if (offered.length > 1) {
    throw new Error('ranked_invariant_multiple_offered');
  }
}
