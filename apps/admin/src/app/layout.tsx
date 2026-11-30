import type { ReactNode } from 'react';

export const metadata = {
  title: 'Frame With Me Admin',
  description: 'Platform ops — ban, cancel, refund flag, verify, audit',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui', background: '#0e0e10', color: '#efece4' }}>
        {children}
      </body>
    </html>
  );
}
