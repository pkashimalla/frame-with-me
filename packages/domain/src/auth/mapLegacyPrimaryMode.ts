import type { PrimaryMode, ProfileFlavor } from '../types';

export type LegacyLanding = {
  flavor: ProfileFlavor;
  route: '/home';
};

/** Map old Studio/Talent/Both to unified network landing. */
export function mapLegacyPrimaryMode(mode: PrimaryMode | null | undefined): LegacyLanding {
  if (mode === 'studio') return { flavor: 'studio_brand', route: '/home' };
  if (mode === 'talent') return { flavor: 'solo', route: '/home' };
  if (mode === 'both') return { flavor: 'unset', route: '/home' };
  return { flavor: 'unset', route: '/home' };
}
