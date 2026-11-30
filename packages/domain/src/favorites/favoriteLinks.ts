export type FavoriteOwnerRole = 'studio' | 'talent';

export type FavoriteLink = {
  id: string;
  ownerUserId: string;
  ownerRole: FavoriteOwnerRole;
  targetUserId: string;
  createdAt: string;
};

export const FAVORITES_PAGE_SIZE = 20;

export function addFavorite(
  links: FavoriteLink[],
  input: Omit<FavoriteLink, 'id' | 'createdAt'> & { id?: string; createdAt?: string },
): FavoriteLink[] {
  if (links.some((l) => l.ownerUserId === input.ownerUserId && l.targetUserId === input.targetUserId)) {
    return links;
  }
  return [
    ...links,
    {
      id: input.id ?? `fav_${input.ownerUserId}_${input.targetUserId}`,
      ownerUserId: input.ownerUserId,
      ownerRole: input.ownerRole,
      targetUserId: input.targetUserId,
      createdAt: input.createdAt ?? new Date().toISOString(),
    },
  ];
}

export function removeFavorite(
  links: FavoriteLink[],
  ownerUserId: string,
  targetUserId: string,
): FavoriteLink[] {
  return links.filter(
    (l) => !(l.ownerUserId === ownerUserId && l.targetUserId === targetUserId),
  );
}

export function listFavoritesByOwner(
  links: FavoriteLink[],
  ownerUserId: string,
  page = 0,
  pageSize = FAVORITES_PAGE_SIZE,
): { items: FavoriteLink[]; hasMore: boolean } {
  const size = Math.min(Math.max(pageSize, 1), 50);
  const owned = links.filter((l) => l.ownerUserId === ownerUserId);
  const start = page * size;
  const items = owned.slice(start, start + size);
  return { items, hasMore: start + size < owned.length };
}

export function isFavorite(
  links: FavoriteLink[],
  ownerUserId: string,
  targetUserId: string,
): boolean {
  return links.some((l) => l.ownerUserId === ownerUserId && l.targetUserId === targetUserId);
}
