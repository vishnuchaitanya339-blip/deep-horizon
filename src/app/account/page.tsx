import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { formatPrice } from '@/lib/utils';

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ ordered?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login?next=/account');

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  const { data: orders } = await supabase
    .from('orders')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      {params.ordered && (
        <div className="mb-6 rounded-lg border border-horizon-800 bg-horizon-950/50 px-4 py-3 text-sm text-horizon-200">
          Order placed successfully. Thank you!
        </div>
      )}

      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-white">Account</h1>
          <p className="mt-1 text-sm text-void-400">{user.email}</p>
          {profile?.full_name && (
            <p className="text-sm text-void-300">{profile.full_name}</p>
          )}
          {profile?.role === 'admin' && (
            <Link href="/admin" className="mt-2 inline-block text-sm text-horizon-400 hover:underline">
              Open admin dashboard →
            </Link>
          )}
        </div>
        <form action="/auth/signout" method="post">
          <button type="submit" className="btn-secondary text-sm">
            Sign out
          </button>
        </form>
      </div>

      <h2 className="mt-12 text-lg font-medium text-white">Order history</h2>
      {!orders?.length ? (
        <p className="mt-4 text-sm text-void-500">No orders yet.</p>
      ) : (
        <ul className="mt-4 divide-y divide-void-800">
          {orders.map((o) => (
            <li key={o.id} className="flex items-center justify-between py-4 text-sm">
              <div>
                <p className="font-medium text-white">
                  {formatPrice(Number(o.total))}
                </p>
                <p className="text-void-500">
                  {new Date(o.created_at).toLocaleDateString()} · {o.status}
                </p>
              </div>
              <span className="font-mono text-xs text-void-600">{o.id.slice(0, 8)}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
