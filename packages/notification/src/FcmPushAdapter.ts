import type { NotificationPort } from './NotificationPort';

/** Stub FCM adapter — wire Expo Notifications in mobile registerForPush. */
export class FcmPushAdapter implements NotificationPort {
  async send(input: Parameters<NotificationPort['send']>[0]): Promise<void> {
    if (!input.toUserId) return;
    // Dev stub: no network. Real impl uses device tokens via NotificationPort only.
  }
}
