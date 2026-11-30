import type { Locale } from '@frame-with-me/domain';

export type NotificationChannel = 'fcm' | 'wa_me';

export interface NotificationPort {
  send(input: {
    templateId: string;
    locale: Locale;
    toUserId: string;
    payload: Record<string, string | number>;
    channels?: NotificationChannel[];
  }): Promise<void>;
}
