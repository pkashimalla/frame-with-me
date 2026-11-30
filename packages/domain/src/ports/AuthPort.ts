export interface AuthPort {
  sendOtp(phoneE164: string): Promise<void>;
  verifyOtp(phoneE164: string, code: string): Promise<{ userId: string }>;
  getSession(): Promise<{ userId: string } | null>;
  signOut(): Promise<void>;
}
