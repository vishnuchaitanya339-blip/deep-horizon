import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/lib/types';

export default async function HomePage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .eq('featured', true)
    .order('created_at', { ascending: false })
    .limit(4);

  const featured = (data ?? []) as Product[];

  return (
    <>
      <section className="relative overflow-hidden border-b border-void-800">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-horizon-950/40 via-void-950 to-void-950" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="text-sm font-medium uppercase tracking-widest text-horizon-400">
            DeepHorizen
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Look past the edge of the sky
          </h1>
          <p className="mt-4 max-w-xl text-void-300">
            Telescopes, celestial art, and gear for explorers of the night. Built for
            clarity, durability, and wonder.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="btn-primary">
              Shop the collection
            </Link>
            <Link href="/shop?featured=1" className="btn-secondary">
              Featured picks
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-white">Featured</h2>
            <p className="mt-1 text-sm text-void-400">Hand-picked for the season</p>
          </div>
          <Link href="/shop" className="text-sm text-horizon-400 hover:text-horizon-300">
            View all →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        {featured.length === 0 && (
          <p className="mt-8 text-center text-void-500">No featured products yet.</p>
        )}
      </section>
    </>
  );
}
