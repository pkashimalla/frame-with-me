import Link from 'next/link';

export default function AdminHome() {
  return (
    <main style={{ padding: 32, maxWidth: 720 }}>
      <h1>Frame With Me — Admin</h1>
      <p>Web-only trust tools. Not available in the Android app.</p>
      <ul>
        <li>
          <Link href="/users">Users</Link>
        </li>
        <li>
          <Link href="/jobs">Jobs</Link>
        </li>
        <li>
          <Link href="/refunds">Refunds</Link>
        </li>
        <li>
          <Link href="/audit">Audit log</Link>
        </li>
      </ul>
    </main>
  );
}
