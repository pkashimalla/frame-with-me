import { createHmac, timingSafeEqual } from 'crypto';
import type { PaymentPort } from './PaymentPort';

/**
 * Razorpay adapter. Webhook verification uses HMAC SHA256.
 * Never log full payment payloads.
 */
export class RazorpayPaymentAdapter implements PaymentPort {
  constructor(
    private readonly keyId: string,
    private readonly webhookSecret: string,
  ) {}

  async createDeposit(input: {
    bookingId: string;
    jobId: string;
    amountInr: number;
  }): Promise<{ providerOrderId: string; checkoutPayload: unknown }> {
    if (input.amountInr <= 0) throw new Error('invalid_amount');
    const providerOrderId = `order_dev_${input.bookingId}`;
    return {
      providerOrderId,
      checkoutPayload: {
        key: this.keyId,
        amount: input.amountInr * 100,
        currency: 'INR',
        order_id: providerOrderId,
        notes: { bookingId: input.bookingId, jobId: input.jobId },
      },
    };
  }

  async handleWebhook(
    rawBody: string,
    signatureHeader: string,
  ): Promise<{ bookingId: string; status: 'paid' | 'ignored' }> {
    const expected = createHmac('sha256', this.webhookSecret).update(rawBody).digest('hex');
    const a = Buffer.from(expected);
    const b = Buffer.from(signatureHeader || '');
    if (a.length !== b.length || !timingSafeEqual(a, b)) {
      throw new Error('invalid_webhook_signature');
    }
    const parsed = JSON.parse(rawBody) as {
      event?: string;
      payload?: { payment?: { entity?: { notes?: { bookingId?: string } } } };
    };
    const bookingId = parsed.payload?.payment?.entity?.notes?.bookingId;
    if (parsed.event === 'payment.captured' && bookingId) {
      return { bookingId, status: 'paid' };
    }
    return { bookingId: bookingId ?? '', status: 'ignored' };
  }
}
