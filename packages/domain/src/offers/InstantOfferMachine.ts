import type { InstantOfferStatus } from '../types';

export type InstantOffer = {
  id: string;
  talentUserId: string;
  position: number;
  status: InstantOfferStatus;
};

export type InstantQueueState = {
  jobId: string;
  offers: InstantOffer[];
  jobStatus: 'offering' | 'filled' | 'unfilled' | 'cancelled';
};

export type InstantEvent =
  | { type: 'start' }
  | { type: 'accept'; offerId: string }
  | { type: 'decline'; offerId: string }
  | { type: 'expire'; offerId: string }
  | { type: 'cancel' }
  | { type: 'deposit_paid' };

/** Instant: parallel offered; first accept wins; others expired_lost. */
export function reduceInstant(state: InstantQueueState, event: InstantEvent): InstantQueueState {
  if (state.jobStatus === 'cancelled' || state.jobStatus === 'filled') {
    return state;
  }

  switch (event.type) {
    case 'start': {
      return {
        ...state,
        jobStatus: 'offering',
        offers: state.offers.map((o) =>
          o.status === 'queued' ? { ...o, status: 'offered' as const } : o,
        ),
      };
    }
    case 'accept': {
      const target = state.offers.find((o) => o.id === event.offerId);
      if (!target || target.status !== 'offered') return state;
      const offers = state.offers.map((o) => {
        if (o.id === event.offerId) return { ...o, status: 'deposit_pending' as const };
        if (o.status === 'offered' || o.status === 'queued') {
          return { ...o, status: 'expired_lost' as const };
        }
        return o;
      });
      return { ...state, offers, jobStatus: 'offering' };
    }
    case 'decline':
    case 'expire': {
      const terminal: InstantOfferStatus = event.type === 'decline' ? 'declined' : 'expired';
      const offers = state.offers.map((o) =>
        o.id === event.offerId && o.status === 'offered' ? { ...o, status: terminal } : o,
      );
      const stillOpen = offers.some((o) => o.status === 'offered');
      if (!stillOpen && !offers.some((o) => o.status === 'deposit_pending' || o.status === 'confirmed')) {
        return { ...state, offers, jobStatus: 'unfilled' };
      }
      return { ...state, offers };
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
      return { ...state, offers, jobStatus: 'filled' };
    }
    default:
      return state;
  }
}
