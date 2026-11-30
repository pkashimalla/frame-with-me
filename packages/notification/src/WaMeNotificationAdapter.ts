import type { NotificationPort } from './NotificationPort';
import { enTemplates } from './templates/en';
import { teTemplates } from './templates/te';
import { hiTemplates } from './templates/hi';

const templates = { en: enTemplates, te: teTemplates, hi: hiTemplates };

/**
 * MVP WhatsApp via wa.me deep link — no Cloud API.
 * Does not log PII payloads.
 */
export class WaMeNotificationAdapter implements NotificationPort {
  async send(input: Parameters<NotificationPort['send']>[0]): Promise<void> {
    const dict = templates[input.locale] ?? templates.en;
    const render = dict[input.templateId];
    if (!render) return;
    // Intentional no-op transport in unit/dev; app opens Linking when user taps share.
    void render(input.payload);
  }

  buildWaMeUrl(phoneE164Digits: string, text: string): string {
    const phone = phoneE164Digits.replace(/[^\d]/g, '');
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  }
}
