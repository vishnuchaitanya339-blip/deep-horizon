import { notFound } from 'next/navigation';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/server';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/lib/types';
import { AddToCartButton } from '@/components/AddToCartButton';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single();

  if (!data) notFound();
  const product = data as Product;
  const onSale =
    product.compare_at_price != null && product.compare_at_price > product.price;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-void-900 border border-void-800">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-void-600">No image</div>
          )}
        </div>

        <div>
          {product.category && (
            <p className="text-xs uppercase tracking-wide text-void-500">{product.category}</p>
          )}
          <h1 className="mt-2 text-3xl font-semibold text-white">{product.name}</h1>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-semibold text-horizon-300">
              {formatPrice(Number(product.price))}
            </span>
            {onSale && (
              <span className="text-void-500 line-through">
                {formatPrice(Number(product.compare_at_price))}
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-void-400">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
          {product.description && (
            <p className="mt-6 text-void-300 leading-relaxed">{product.description}</p>
          )}
          <div className="mt-8">
            <AddToCartButton productId={product.id} disabled={product.stock < 1} />
          </div>
        </div>
      </div>
    </div>
  );
}
