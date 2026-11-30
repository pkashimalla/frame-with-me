import type { CursorPage, OfferMode, Page } from '../types';

export type Offer = {
  id: string;
  queueId: string;
  talentUserId: string;
  position: number;
  status: string;
  offeredAt?: string;
  expiresAt?: string;
};

export type OfferQueue = {
  id: string;
  jobId: string;
  mode: OfferMode;
  offers: Offer[];
};

export interface OfferRepository {
  enqueue(jobId: string, talentIdsInOrder: string[], mode: OfferMode): Promise<OfferQueue>;
  respond(offerId: string, action: 'accept' | 'pass', reason?: string): Promise<Offer>;
  getActiveForTalent(talentId: string, page: CursorPage): Promise<Page<Offer>>;
}
