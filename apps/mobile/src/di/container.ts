import type { AuthPort } from '@frame-with-me/domain';
import { FcmPushAdapter, WaMeNotificationAdapter } from '@frame-with-me/notification';
import { DevPaymentAdapter, type PaymentPort } from '@frame-with-me/payments';
import { DevAuthAdapter } from '../data/DevAuthAdapter';

/**
 * Composition root — UI imports this, never Supabase/Razorpay SDKs directly.
 * Razorpay HMAC webhook adapter stays server/edge-only (Node crypto).
 */
export type AppContainer = {
  auth: AuthPort;
  notifications: {
    fcm: FcmPushAdapter;
    waMe: WaMeNotificationAdapter;
  };
  payments: PaymentPort;
};

let singleton: AppContainer | null = null;

export function getContainer(): AppContainer {
  if (singleton) return singleton;
  singleton = {
    auth: new DevAuthAdapter(),
    notifications: {
      fcm: new FcmPushAdapter(),
      waMe: new WaMeNotificationAdapter(),
    },
    payments: new DevPaymentAdapter(),
  };
  return singleton;
}
