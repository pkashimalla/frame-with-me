import type { PaymentPort } from './PaymentPort';

/** React Native / Expo-safe stub — no Node crypto. */
export class DevPaymentAdapter implements PaymentPort {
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
        amount: input.amountInr * 100,
        currency: 'INR',
        order_id: providerOrderId,
        notes: { bookingId: input.bookingId, jobId: input.jobId },
      },
    };
  }

  async handleWebhook(): Promise<{ bookingId: string; status: 'paid' | 'ignored' }> {
    throw new Error('webhook_server_only');
  }
}
