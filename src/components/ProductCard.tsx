import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

export function ProductCard({ product }: { product: Product }) {
  const onSale =
    product.compare_at_price != null && product.compare_at_price > product.price;

  return (
    <Link href={`/product/${product.slug}`} className="card group block">
      <div className="relative aspect-square overflow-hidden bg-void-900">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover transition duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-void-600 text-sm">
            No image
          </div>
        )}
        {onSale && (
          <span className="absolute left-2 top-2 rounded bg-horizon-600 px-2 py-0.5 text-xs font-medium text-white">
            Sale
          </span>
        )}
      </div>
      <div className="p-4">
        {product.category && (
          <p className="text-xs uppercase tracking-wide text-void-500">{product.category}</p>
        )}
        <h3 className="mt-1 text-sm font-medium text-white group-hover:text-horizon-300 transition">
          {product.name}
        </h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-sm font-semibold text-horizon-300">
            {formatPrice(Number(product.price))}
          </span>
          {onSale && (
            <span className="text-xs text-void-500 line-through">
              {formatPrice(Number(product.compare_at_price))}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
