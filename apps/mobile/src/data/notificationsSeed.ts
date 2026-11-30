/** Demo notifications — titles/bodies via i18n keys. No peer phones. */
export type NotificationSeed = {
  id: string;
  titleKey: string;
  bodyKey: string;
  unread: boolean;
};

export const NOTIFICATIONS_SEED: NotificationSeed[] = [
  {
    id: 'n1',
    titleKey: 'shell.notif.checkTitle',
    bodyKey: 'shell.notif.checkBody',
    unread: true,
  },
  {
    id: 'n2',
    titleKey: 'shell.notif.offerTitle',
    bodyKey: 'shell.notif.offerBody',
    unread: true,
  },
  {
    id: 'n3',
    titleKey: 'shell.notif.favTitle',
    bodyKey: 'shell.notif.favBody',
    unread: false,
  },
];

export const NOTIFICATIONS_UNREAD_COUNT = NOTIFICATIONS_SEED.filter((n) => n.unread).length;
