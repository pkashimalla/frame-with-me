export default function AuditPage() {
  const rows = [
    { at: '2026-10-26T10:00:00Z', action: 'suspend', target: 'u1', reason: 'no-show pattern' },
  ];
  return (
    <main style={{ padding: 32 }}>
      <h1>Audit log</h1>
      <table cellPadding={8}>
        <thead>
          <tr>
            <th>When</th>
            <th>Action</th>
            <th>Target</th>
            <th>Reason</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.at + r.action}>
              <td>{r.at}</td>
              <td>{r.action}</td>
              <td>{r.target}</td>
              <td>{r.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
