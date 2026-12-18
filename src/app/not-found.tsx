import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold text-white">Page not found</h1>
      <p className="mt-2 text-sm text-void-400">That page does not exist.</p>
      <Link href="/" className="btn-primary mt-8 inline-flex">
        Go home
      </Link>
    </div>
  );
}
