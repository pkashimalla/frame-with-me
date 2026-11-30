import type { GearInventory, PortfolioWorkItem } from '@frame-with-me/domain';

const thumb = (n: number) =>
  `https://placehold.co/400x400/1c1c21/efece4?text=${encodeURIComponent(String(n))}`;

function makeWork(prefix: string, count: number): PortfolioWorkItem[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix}-${i + 1}`,
    thumbUrl: thumb(i + 1),
    title: `${prefix} ${i + 1}`,
  }));
}

export type StudioPortfolioSeed = {
  userId: string;
  name: string;
  city: string;
  about: string;
  workItems: PortfolioWorkItem[];
};

export type TalentPortfolioSeed = {
  userId: string;
  displayName: string;
  city: string;
  bio: string;
  workItems: PortfolioWorkItem[];
  defaultGear: GearInventory;
  defaultInstagram?: string;
  defaultYoutube?: string;
};

export const STUDIO_PORTFOLIO: StudioPortfolioSeed = {
  userId: 's1',
  name: 'Skyframe Studio',
  city: 'Hyderabad',
  about: 'Wedding & event photo-video crew desk. Dummy showcase until native media lands.',
  workItems: makeWork('studio', 24),
};

export const TALENT_PORTFOLIOS: Record<string, TalentPortfolioSeed> = {
  t1: {
    userId: 't1',
    displayName: 'Ravi K',
    city: 'Hyderabad',
    bio: 'Second shooter · Hyderabad weddings',
    workItems: makeWork('ravi', 24),
    defaultGear: {
      bodies: ['Sony A7IV'],
      lenses: ['24-70 GM', '85mm 1.4'],
      lights: ['Godox AD200'],
      hasDrone: false,
      other: ['Spare batteries'],
    },
    defaultInstagram: 'https://www.instagram.com/ravi.shoots/',
    defaultYoutube: 'https://www.youtube.com/@RaviShootsHyd',
  },
  t2: {
    userId: 't2',
    displayName: 'Ananya',
    city: 'Hyderabad',
    bio: 'Cinematographer',
    workItems: makeWork('ananya', 18),
    defaultGear: {
      bodies: ['FX3'],
      lenses: ['24-70'],
      lights: [],
      hasDrone: false,
      other: ['Gimbal'],
    },
  },
  t3: {
    userId: 't3',
    displayName: 'Suresh',
    city: 'Secunderabad',
    bio: 'Drone specialist',
    workItems: makeWork('suresh', 16),
    defaultGear: {
      bodies: [],
      lenses: [],
      lights: [],
      hasDrone: true,
      other: ['ND filters'],
    },
    defaultYoutube: 'https://www.youtube.com/@SureshAerial',
  },
};

/** Demo owner id when signed in as talent in local builds. */
export const DEMO_TALENT_USER_ID = 't1';
