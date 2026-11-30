export type Favorite = { studioUserId: string; talentUserId: string };

export function addFavorite(list: Favorite[], studioUserId: string, talentUserId: string): Favorite[] {
  if (list.some((f) => f.studioUserId === studioUserId && f.talentUserId === talentUserId)) {
    return list;
  }
  return [...list, { studioUserId, talentUserId }];
}

export function removeFavorite(
  list: Favorite[],
  studioUserId: string,
  talentUserId: string,
): Favorite[] {
  return list.filter(
    (f) => !(f.studioUserId === studioUserId && f.talentUserId === talentUserId),
  );
}
