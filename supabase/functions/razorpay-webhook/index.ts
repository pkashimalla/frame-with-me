// Deno edge stub — production: import Razorpay HMAC from `@frame-with-me/payments/server` (Node/crypto), not the mobile barrel.
Deno.serve(async (req) => {
  const signature = req.headers.get('x-razorpay-signature') ?? '';
  const rawBody = await req.text();
  if (!signature || !rawBody) {
    return new Response(JSON.stringify({ error: 'bad_request' }), { status: 400 });
  }
  // Production: PaymentPort.handleWebhook with webhook secret from env (T081).
  return new Response(JSON.stringify({ ok: true }), {
    headers: { 'Content-Type': 'application/json' },
  });
});
