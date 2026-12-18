import Link from 'next/link';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { formatPrice } from '@/lib/utils';
import { CartItemControls } from '@/components/CartItemControls';

type CartProduct = {
  id: string;
  name: string;
  slug: string;
  price: number;
  image_url: string | null;
  stock: number;
};

type CartLine = {
  id: string;
  quantity: number;
  product: CartProduct;
};

export default async function CartPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login?next=/cart');

  const { data: cart } = await supabase
    .from('carts')
    .select('id')
    .eq('user_id', user.id)
    .maybeSingle();

  let items: CartLine[] = [];

  if (cart) {
    const { data: rows } = await supabase
      .from('cart_items')
      .select('id, quantity, product_id')
      .eq('cart_id', cart.id);

    const cartRows = rows ?? [];
    const productIds = cartRows.map((r) => r.product_id as string).filter(Boolean);

    let productMap = new Map<string, CartProduct>();
    if (productIds.length > 0) {
      const { data: products } = await supabase
        .from('products')
        .select('id, name, slug, price, image_url, stock')
        .in('id', productIds);

      for (const p of products ?? []) {
        productMap.set(p.id as string, {
          id: p.id as string,
          name: p.name as string,
          slug: p.slug as string,
          price: Number(p.price),
          image_url: (p.image_url as string | null) ?? null,
          stock: Number(p.stock),
        });
      }
    }

    items = cartRows
      .map((row) => {
        const product = productMap.get(row.product_id as string);
        if (!product) return null;
        return {
          id: row.id as string,
          quantity: Number(row.quantity),
          product,
        };
      })
      .filter((x): x is CartLine => x !== null);
  }

  const total = items.reduce(
    (sum, i) => sum + Number(i.product.price) * i.quantity,
    0
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold text-white">Your cart</h1>

      {items.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-void-400">Your cart is empty.</p>
          <Link href="/shop" className="btn-primary mt-6 inline-flex">
            Continue shopping
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-8 divide-y divide-void-800">
            {items.map((item) => (
              <li key={item.id} className="flex gap-4 py-6">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-void-900 border border-void-800">
                  {item.product.image_url && (
                    <Image
                      src={item.product.image_url}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col">
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="font-medium text-white hover:text-horizon-300"
                  >
                    {item.product.name}
                  </Link>
                  <p className="mt-1 text-sm text-horizon-300">
                    {formatPrice(Number(item.product.price))}
                  </p>
                  <div className="mt-auto pt-2">
                    <CartItemControls itemId={item.id} quantity={item.quantity} />
                  </div>
                </div>
                <p className="text-sm font-medium text-white">
                  {formatPrice(Number(item.product.price) * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-void-800 pt-6">
            <div className="flex justify-between text-base font-medium text-white">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>
            <p className="mt-1 text-sm text-void-500">Shipping calculated at checkout.</p>
            <Link href="/checkout" className="btn-primary mt-6 w-full">
              Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
