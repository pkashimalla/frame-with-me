# Port contracts

TypeScript-shaped interfaces. UI and use-cases depend only on these — not on Supabase/Razorpay SDKs.

## AuthPort

```ts
interface AuthPort {
  sendOtp(phoneE164: string): Promise<void>;
  verifyOtp(phoneE164: string, code: string): Promise<{ userId: string }>;
  getSession(): Promise<{ userId: string } | null>;
  signOut(): Promise<void>;
}
```

**Rules**: Never log OTP codes. Suspended users must fail `getSession` / API access after moderation cascade.

## NotificationPort

```ts
type Locale = 'en' | 'te' | 'hi';

interface NotificationPort {
  send(input: {
    templateId: string; // e.g. 'offer.new' | 'offer.accepted' | 'deposit.paid' | 'chat.message'
    locale: Locale;
    toUserId: string;
    payload: Record<string, string | number>;
    channels?: Array<'fcm' | 'wa_me'>;
  }): Promise<void>;
}
```

Templates are data files per locale — not hardcoded provider API calls in UI.

## PaymentPort

```ts
interface PaymentPort {
  createDeposit(input: {
    bookingId: string;
    jobId: string;
    amountInr: number;
  }): Promise<{ providerOrderId: string; checkoutPayload: unknown }>;

  /** Edge-only: verify provider signature + idempotent mark paid */
  handleWebhook(rawBody: string, signatureHeader: string): Promise<{ bookingId: string; status: 'paid' | 'ignored' }>;
}
```

**Rules**: Show `amountInr` to studio before checkout. Do not log full payment payloads.

## Repositories (summary)

```ts
interface UserRepository {
  getById(id: string): Promise<User | null>;
  setPrimaryMode(id: string, mode: 'studio' | 'talent' | 'both'): Promise<void>;
}

interface JobRepository {
  create(job: NewJob): Promise<Job>;
  listByStudio(studioId: string, page: CursorPage): Promise<Page<JobSummary>>;
  getDetail(jobId: string): Promise<JobDetail | null>;
}

interface OfferRepository {
  enqueue(jobId: string, talentIdsInOrder: string[], mode: 'ranked' | 'instant'): Promise<OfferQueue>;
  respond(offerId: string, action: 'accept' | 'pass', reason?: string): Promise<Offer>;
  getActiveForTalent(talentId: string, page: CursorPage): Promise<Page<Offer>>;
}

type CursorPage = { limit?: number; cursor?: string }; // default limit 20, max 50
```
