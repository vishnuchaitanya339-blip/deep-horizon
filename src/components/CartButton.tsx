'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

export function CartButton() {
  return (
    <Link href="/cart" className="btn-ghost relative p-2" aria-label="Cart">
      <ShoppingBag className="h-5 w-5" />
    </Link>
  );
}
