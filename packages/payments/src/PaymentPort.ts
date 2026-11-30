export interface PaymentPort {
  createDeposit(input: {
    bookingId: string;
    jobId: string;
    amountInr: number;
  }): Promise<{ providerOrderId: string; checkoutPayload: unknown }>;

  handleWebhook(
    rawBody: string,
    signatureHeader: string,
  ): Promise<{ bookingId: string; status: 'paid' | 'ignored' }>;
}
