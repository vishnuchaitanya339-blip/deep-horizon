import { createClient } from '@/lib/supabase/server';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/lib/types';
import Link from 'next/link';

const CATEGORIES = ['Optics', 'Art', 'Lighting', 'Accessories', 'Gear', 'Stationery', 'Apparel'];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; featured?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (params.category) {
    query = query.eq('category', params.category);
  }
  if (params.featured === '1') {
    query = query.eq('featured', true);
  }
  if (params.q) {
    query = query.or(`name.ilike.%${params.q}%,description.ilike.%${params.q}%`);
  }

  const { data } = await query;
  const products = (data ?? []) as Product[];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-white">Shop</h1>
          <p className="mt-1 text-sm text-void-400">
            {products.length} product{products.length === 1 ? '' : 's'}
          </p>
        </div>
        <form className="flex gap-2">
          <input
            name="q"
            defaultValue={params.q}
            placeholder="Search products…"
            className="input max-w-xs"
          />
          <button type="submit" className="btn-secondary">
            Search
          </button>
        </form>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link
          href="/shop"
          className={`rounded-full px-3 py-1 text-xs font-medium border ${
            !params.category && !params.featured
              ? 'border-horizon-500 bg-horizon-950 text-horizon-300'
              : 'border-void-700 text-void-400 hover:border-void-500'
          }`}
        >
          All
        </Link>
        <Link
          href="/shop?featured=1"
          className={`rounded-full px-3 py-1 text-xs font-medium border ${
            params.featured === '1'
              ? 'border-horizon-500 bg-horizon-950 text-horizon-300'
              : 'border-void-700 text-void-400 hover:border-void-500'
          }`}
        >
          Featured
        </Link>
        {CATEGORIES.map((c) => (
          <Link
            key={c}
            href={`/shop?category=${encodeURIComponent(c)}`}
            className={`rounded-full px-3 py-1 text-xs font-medium border ${
              params.category === c
                ? 'border-horizon-500 bg-horizon-950 text-horizon-300'
                : 'border-void-700 text-void-400 hover:border-void-500'
            }`}
          >
            {c}
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {products.length === 0 && (
        <p className="mt-16 text-center text-void-500">No products match your filters.</p>
      )}
    </div>
  );
}
