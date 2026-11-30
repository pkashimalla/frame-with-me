import {
  addFavorite,
  addInterest,
  createDirectCheck,
  createInterestRound,
  listFavoritesByOwner,
  pickInterested,
  reduceDirectCheck,
  removeFavorite,
  startNextInterestRound,
  type DirectCheck,
  type FavoriteLink,
  type InterestRoundState,
} from '@frame-with-me/domain';
import {
  DEMO_JOB_ID,
  DEMO_STUDIO_ID,
  SEED_DIRECT_CHECKS,
  SEED_FAVORITES,
  seedInterestRound,
} from '../data/hireFavoritesSeed';
import { getContainer } from '../di/container';

type Listener = () => void;

let favorites: FavoriteLink[] = [...SEED_FAVORITES];
let directChecks: DirectCheck[] = [...SEED_DIRECT_CHECKS];
let interest: InterestRoundState = seedInterestRound();
const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((l) => l());
}

export function subscribeHireFavorites(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getFavorites(): FavoriteLink[] {
  return favorites;
}

export function getFavoritesFor(ownerUserId: string) {
  return listFavoritesByOwner(favorites, ownerUserId, 0, 20);
}

export function toggleFavorite(input: {
  ownerUserId: string;
  ownerRole: 'studio' | 'talent';
  targetUserId: string;
}): void {
  const exists = favorites.some(
    (f) => f.ownerUserId === input.ownerUserId && f.targetUserId === input.targetUserId,
  );
  favorites = exists
    ? removeFavorite(favorites, input.ownerUserId, input.targetUserId)
    : addFavorite(favorites, input);
  emit();
}

export function getDirectChecks(): DirectCheck[] {
  return directChecks;
}

export function sendDirectCheck(input: {
  talentUserId: string;
  date: string;
  roleLabel: string;
}): DirectCheck {
  const check = createDirectCheck({
    id: `dc_${Date.now()}`,
    jobId: DEMO_JOB_ID,
    studioUserId: DEMO_STUDIO_ID,
    talentUserId: input.talentUserId,
    date: input.date,
    roleLabel: input.roleLabel,
  });
  directChecks = [check, ...directChecks];
  void getContainer().notifications.fcm.send({
    templateId: 'direct_check',
    locale: 'en',
    toUserId: input.talentUserId,
    payload: { jobId: DEMO_JOB_ID },
  });
  emit();
  return check;
}

export function respondDirectCheck(id: string, action: 'accept' | 'pass'): DirectCheck | null {
  const idx = directChecks.findIndex((c) => c.id === id);
  if (idx < 0) return null;
  const next = reduceDirectCheck(directChecks[idx], { type: action });
  directChecks = directChecks.map((c, i) => (i === idx ? next : c));
  emit();
  return next;
}

export function getInterest(): InterestRoundState {
  return interest;
}

export function markInterested(talentUserId: string, displayName?: string): void {
  interest = addInterest(interest, talentUserId, displayName);
  void getContainer().notifications.fcm.send({
    templateId: 'interest',
    locale: 'en',
    toUserId: DEMO_STUDIO_ID,
    payload: { jobId: interest.jobId, talentUserId },
  });
  emit();
}

export function pickFromInterest(talentUserId: string): void {
  const before = interest;
  interest = pickInterested(interest, talentUserId);
  interest.signals
    .filter((s) => s.status === 'not_selected')
    .filter((s) => {
      const prev = before.signals.find((p) => p.id === s.id);
      return prev?.status === 'interested';
    })
    .forEach((s) => {
      void getContainer().notifications.fcm.send({
        templateId: 'not_selected',
        locale: 'en',
        toUserId: s.talentUserId,
        payload: { jobId: interest.jobId },
      });
    });
  emit();
}

export function startInterestRoundTwo(): void {
  interest = startNextInterestRound(interest);
  emit();
}

export function openFreshInterest(): void {
  interest = createInterestRound(DEMO_JOB_ID, 1);
  emit();
}
