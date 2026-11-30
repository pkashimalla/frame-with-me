'use client';

import { useMemo, useState } from 'react';
import { suspendUser } from '@frame-with-me/domain';

type Row = { id: string; name: string; phoneMasked: string; suspended: boolean };

const SEED: Row[] = [
  { id: 'u1', name: 'Ravi K', phoneMasked: '******3210', suspended: false },
  { id: 'u2', name: 'Studio Hyd', phoneMasked: '******9988', suspended: false },
];

export default function UsersPage() {
  const [q, setQ] = useState('');
  const [rows, setRows] = useState(SEED);
  const filtered = useMemo(
    () => rows.filter((r) => r.name.toLowerCase().includes(q.toLowerCase())).slice(0, 20),
    [rows, q],
  );

  const suspend = (id: string) => {
    const reason = window.prompt('Reason (required)') ?? '';
    const result = suspendUser({
      user: { id, suspendedAt: null, suspendedReason: null },
      reason,
      openOffers: [{ id: 'o1', status: 'offered' }],
      nowIso: new Date().toISOString(),
    });
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, suspended: !!result.user.suspendedAt } : r)),
    );
  };

  return (
    <main style={{ padding: 32 }}>
      <h1>Users</h1>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search name"
        style={{ padding: 8, width: 280 }}
      />
      <ul>
        {filtered.map((r) => (
          <li key={r.id} style={{ marginTop: 12 }}>
            {r.name} · {r.phoneMasked} {r.suspended ? '(suspended)' : ''}
            <button type="button" onClick={() => suspend(r.id)} style={{ marginLeft: 8 }}>
              Suspend
            </button>
            <button
              type="button"
              style={{ marginLeft: 8 }}
              onClick={() => alert('Verify badge toggled (dev)')}
            >
              Verify
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
