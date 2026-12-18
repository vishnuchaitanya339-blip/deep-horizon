import { Suspense } from 'react';

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<p className="p-16 text-center text-void-500">Loading…</p>}>{children}</Suspense>;
}
