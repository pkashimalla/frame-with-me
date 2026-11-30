import { mapLegacyPrimaryMode } from '../mapLegacyPrimaryMode';

describe('mapLegacyPrimaryMode', () => {
  it('maps studio/talent/both to home', () => {
    expect(mapLegacyPrimaryMode('studio')).toEqual({ flavor: 'studio_brand', route: '/home' });
    expect(mapLegacyPrimaryMode('talent')).toEqual({ flavor: 'solo', route: '/home' });
    expect(mapLegacyPrimaryMode('both')).toEqual({ flavor: 'unset', route: '/home' });
    expect(mapLegacyPrimaryMode(null)).toEqual({ flavor: 'unset', route: '/home' });
  });
});
