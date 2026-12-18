import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { formatPrice } from '@/lib/utils';
import type { Product, Order } from '@/lib/types';

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login?next=/admin');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profile?.role !== 'admin') {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="text-xl font-semibold text-white">Access denied</h1>
        <p className="mt-2 text-sm text-void-400">
          Your account is not an admin. Set <code className="text-horizon-300">role = admin</code> in
          the profiles table in Supabase.
        </p>
        <Link href="/" className="btn-secondary mt-6 inline-flex">
          Back home
        </Link>
      </div>
    );
  }

  const { data: products } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  const { data: orders } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold text-white">Admin</h1>
        <Link href="/admin/products/new" className="btn-primary text-sm">
          Add product
        </Link>
      </div>

      <h2 className="mt-10 text-lg font-medium text-white">Products</h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-void-800">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-void-800 bg-void-900/80 text-void-400">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Stock</th>
              <th className="px-4 py-3 font-medium">Active</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-void-800">
            {(products as Product[] | null)?.map((p) => (
              <tr key={p.id} className="text-void-200">
                <td className="px-4 py-3 font-medium text-white">{p.name}</td>
                <td className="px-4 py-3">{formatPrice(Number(p.price))}</td>
                <td className="px-4 py-3">{p.stock}</td>
                <td className="px-4 py-3">{p.is_active ? 'Yes' : 'No'}</td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/products/${p.id}`}
                    className="text-horizon-400 hover:underline"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-12 text-lg font-medium text-white">Recent orders</h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-void-800">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-void-800 bg-void-900/80 text-void-400">
            <tr>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-void-800">
            {(orders as Order[] | null)?.map((o) => (
              <tr key={o.id} className="text-void-200">
                <td className="px-4 py-3 font-mono text-xs">{o.id.slice(0, 8)}</td>
                <td className="px-4 py-3">{o.email}</td>
                <td className="px-4 py-3">{formatPrice(Number(o.total))}</td>
                <td className="px-4 py-3 capitalize">{o.status}</td>
                <td className="px-4 py-3 text-void-500">
                  {new Date(o.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
            {!orders?.length && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-void-500">
                  No orders yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
