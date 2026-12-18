import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-void-800 bg-void-950">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-semibold text-white">DeepHorizen</p>
            <p className="mt-2 text-sm text-void-400">
              Gear and art for those who look past the edge of the sky.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-void-200">Shop</p>
            <ul className="mt-3 space-y-2 text-sm text-void-400">
              <li>
                <Link href="/shop" className="hover:text-white">
                  All products
                </Link>
              </li>
              <li>
                <Link href="/shop?featured=1" className="hover:text-white">
                  Featured
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium text-void-200">Account</p>
            <ul className="mt-3 space-y-2 text-sm text-void-400">
              <li>
                <Link href="/login" className="hover:text-white">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-white">
                  Orders
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-10 text-center text-xs text-void-500">
          © {new Date().getFullYear()} DeepHorizen. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
