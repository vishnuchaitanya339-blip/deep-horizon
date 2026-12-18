import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { CartButton } from './CartButton';

export async function Header() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let isAdmin = false;
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();
    isAdmin = profile?.role === 'admin';
  }

  return (
    <header className="sticky top-0 z-40 border-b border-void-800/80 bg-void-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="h-7 w-7 rounded-full bg-gradient-to-br from-horizon-400 to-horizon-700" />
          <span className="text-lg">DeepHorizen</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-void-300 md:flex">
          <Link href="/shop" className="hover:text-white transition">
            Shop
          </Link>
          <Link href="/shop?category=Optics" className="hover:text-white transition">
            Optics
          </Link>
          <Link href="/shop?category=Art" className="hover:text-white transition">
            Art
          </Link>
          <Link href="/shop?category=Apparel" className="hover:text-white transition">
            Apparel
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <CartButton />
          {user ? (
            <>
              {isAdmin && (
                <Link href="/admin" className="btn-ghost text-xs hidden sm:inline-flex">
                  Admin
                </Link>
              )}
              <Link href="/account" className="btn-ghost text-sm">
                Account
              </Link>
            </>
          ) : (
            <Link href="/login" className="btn-secondary text-sm">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
