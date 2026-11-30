import {
  addFavorite,
  isFavorite,
  listFavoritesByOwner,
  removeFavorite,
} from '../favoriteLinks';

describe('favoriteLinks', () => {
  it('adds and lists by owner with pagination', () => {
    let links = addFavorite([], {
      ownerUserId: 's1',
      ownerRole: 'studio',
      targetUserId: 't1',
    });
    links = addFavorite(links, {
      ownerUserId: 's1',
      ownerRole: 'studio',
      targetUserId: 't2',
    });
    expect(isFavorite(links, 's1', 't1')).toBe(true);
    const page = listFavoritesByOwner(links, 's1', 0, 1);
    expect(page.items).toHaveLength(1);
    expect(page.hasMore).toBe(true);
  });

  it('removes favorite and skips duplicate add', () => {
    let links = addFavorite([], {
      ownerUserId: 'tal1',
      ownerRole: 'talent',
      targetUserId: 'stu1',
    });
    const same = addFavorite(links, {
      ownerUserId: 'tal1',
      ownerRole: 'talent',
      targetUserId: 'stu1',
    });
    expect(same).toHaveLength(1);
    links = removeFavorite(links, 'tal1', 'stu1');
    expect(isFavorite(links, 'tal1', 'stu1')).toBe(false);
  });
});
