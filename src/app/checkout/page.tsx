'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';

type Line = {
  id: string;
  quantity: number;
  product: { id: string; name: string; price: number };
};

export default function CheckoutPage() {
  const router = useRouter();
  const supabase = createClient();
  const [items, setItems] = useState<Line[]>([]);
  const [cartId, setCartId] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push('/login?next=/checkout');
        return;
      }
      setEmail(user.email ?? '');
      const { data: cart } = await supabase
        .from('carts')
        .select('id')
        .eq('user_id', user.id)
        .maybeSingle();
      if (!cart) return;
      setCartId(cart.id);

      const { data: rows } = await supabase
        .from('cart_items')
        .select('id, quantity, product_id')
        .eq('cart_id', cart.id);

      const cartRows = rows ?? [];
      const productIds = cartRows
        .map((r) => r.product_id as string)
        .filter(Boolean);

      const productMap = new Map<string, Line['product']>();
      if (productIds.length > 0) {
        const { data: products } = await supabase
          .from('products')
          .select('id, name, price')
          .in('id', productIds);

        for (const p of products ?? []) {
          productMap.set(p.id as string, {
            id: p.id as string,
            name: p.name as string,
            price: Number(p.price),
          });
        }
      }

      const lines: Line[] = [];
      for (const row of cartRows) {
        const product = productMap.get(row.product_id as string);
        if (!product) continue;
        lines.push({
          id: row.id as string,
          quantity: Number(row.quantity),
          product,
        });
      }
      setItems(lines);
    })();
  }, [router, supabase]);

  const total = items.reduce(
    (s, i) => s + Number(i.product.price) * i.quantity,
    0
  );

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!cartId || items.length === 0) return;
    setLoading(true);
    setError(null);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { data: order, error: orderErr } = await supabase
      .from('orders')
      .insert({
        user_id: user?.id,
        email,
        status: 'pending',
        total,
        shipping_address: { name, address, city },
      })
      .select('id')
      .single();

    if (orderErr || !order) {
      setError(orderErr?.message ?? 'Failed to create order');
      setLoading(false);
      return;
    }

    const orderItems = items.map((i) => ({
      order_id: order.id,
      product_id: i.product.id,
      product_name: i.product.name,
      product_price: i.product.price,
      quantity: i.quantity,
    }));

    await supabase.from('order_items').insert(orderItems);
    await supabase.from('cart_items').delete().eq('cart_id', cartId);

    router.push(`/account?ordered=${order.id}`);
  }

  if (items.length === 0 && !loading) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <p className="text-void-400">Nothing to checkout.</p>
        <Link href="/shop" className="btn-primary mt-6 inline-flex">
          Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold text-white">Checkout</h1>
      <p className="mt-1 text-sm text-void-400">Total: {formatPrice(total)}</p>

      <form onSubmit={placeOrder} className="mt-8 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm text-void-300">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-void-300">Full name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="input"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-void-300">Address</label>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="input"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm text-void-300">City</label>
          <input
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="input"
          />
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Placing order…' : `Place order · ${formatPrice(total)}`}
        </button>
        <p className="text-xs text-void-500 text-center">
          Demo checkout — no real payment is processed.
        </p>
      </form>
    </div>
  );
}
