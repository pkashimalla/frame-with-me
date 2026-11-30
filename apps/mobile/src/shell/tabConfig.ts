export type ShellIconId =
  | 'home'
  | 'jobs'
  | 'find'
  | 'favorites'
  | 'calendar'
  | 'offers'
  | 'more'
  | 'language'
  | 'portfolio'
  | 'profile';

export type PrimaryTab = {
  key: string;
  labelKey: string;
  icon: ShellIconId;
  route?: string;
  isMore?: boolean;
};

export type MoreAction = {
  key: string;
  labelKey: string;
  icon: ShellIconId;
  route: string;
  params?: Record<string, string>;
};

/** Fixed bottom shell: Home · Calendar · Offers · More */
export const HOME_PRIMARY_TABS: PrimaryTab[] = [
  { key: 'home', labelKey: 'home.title', icon: 'home' },
  { key: 'calendar', labelKey: 'talent.tab.days', icon: 'calendar', route: '/calendar' },
  { key: 'offers', labelKey: 'tab.findWork', icon: 'offers', route: '/offers' },
  { key: 'more', labelKey: 'shell.more', icon: 'more', isMore: true },
];

export const HOME_MORE_ACTIONS: MoreAction[] = [
  {
    key: 'hire',
    labelKey: 'tab.hireHelp',
    icon: 'jobs',
    route: '/hire-calendar',
  },
  {
    key: 'lookbook',
    labelKey: 'tab.findCrew',
    icon: 'find',
    route: '/lookbook',
  },
  {
    key: 'favorites',
    labelKey: 'tab.favorites',
    icon: 'favorites',
    route: '/roster',
  },
  {
    key: 'lang',
    labelKey: 'lang.settingsTitle',
    icon: 'language',
    route: '/settings-lang',
    params: { from: 'home' },
  },
  {
    key: 'portfolio',
    labelKey: 'talent.portfolio',
    icon: 'portfolio',
    route: '/portfolio',
  },
  {
    key: 'studioPortfolio',
    labelKey: 'studio.portfolio',
    icon: 'portfolio',
    route: '/studio-portfolio',
  },
  {
    key: 'profile',
    labelKey: 'todo.profile',
    icon: 'profile',
    route: '/studio-profile',
  },
];

/** @deprecated Use HOME_* — kept for any lingering imports during migrate */
export const STUDIO_PRIMARY_TABS = HOME_PRIMARY_TABS;
export const TALENT_PRIMARY_TABS = HOME_PRIMARY_TABS;
export const STUDIO_MORE_ACTIONS = HOME_MORE_ACTIONS;
export const TALENT_MORE_ACTIONS = HOME_MORE_ACTIONS;
