'use client';

export default function RefundsPage() {
  return (
    <main style={{ padding: 32 }}>
      <h1>Refund flags</h1>
      <p>Ops flag only — no auto-payout in MVP.</p>
      <button type="button" onClick={() => alert('Payment refund_flagged (dev)')}>
        Flag deposit refund
      </button>
    </main>
  );
}
