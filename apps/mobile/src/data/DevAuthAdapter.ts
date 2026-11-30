import { assertPhoneE164, type AuthPort } from '@frame-with-me/domain';

/**
 * Local/dev OTP adapter. Does not log OTP codes.
 * Replace with Supabase Auth adapter when env is configured.
 */
export class DevAuthAdapter implements AuthPort {
  private session: { userId: string } | null = null;
  private readonly codes = new Map<string, string>();

  async sendOtp(phoneE164: string): Promise<void> {
    const phone = assertPhoneE164(phoneE164);
    this.codes.set(phone, '123456');
  }

  async verifyOtp(phoneE164: string, code: string): Promise<{ userId: string }> {
    const phone = assertPhoneE164(phoneE164);
    const expected = this.codes.get(phone);
    if (!expected || code !== expected) {
      throw new Error('invalid_otp');
    }
    this.codes.delete(phone);
    this.session = { userId: `user_${phone.replace(/\D/g, '').slice(-10)}` };
    return this.session;
  }

  async getSession(): Promise<{ userId: string } | null> {
    return this.session;
  }

  async signOut(): Promise<void> {
    this.session = null;
  }
}
