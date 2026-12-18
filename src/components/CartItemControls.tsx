'use client';

import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { useState } from 'react';

export function CartItemControls({
  itemId,
  quantity,
}: {
  itemId: string;
  quantity: number;
}) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);

  async function updateQty(next: number) {
    setLoading(true);
    if (next < 1) {
      await supabase.from('cart_items').delete().eq('id', itemId);
    } else {
      await supabase.from('cart_items').update({ quantity: next }).eq('id', itemId);
    }
    router.refresh();
    setLoading(false);
  }

  return (
    <div className="flex items-center gap-2">
      <button
        disabled={loading}
        onClick={() => updateQty(quantity - 1)}
        className="h-7 w-7 rounded border border-void-700 text-void-300 hover:bg-void-800"
      >
        −
      </button>
      <span className="w-6 text-center text-sm">{quantity}</span>
      <button
        disabled={loading}
        onClick={() => updateQty(quantity + 1)}
        className="h-7 w-7 rounded border border-void-700 text-void-300 hover:bg-void-800"
      >
        +
      </button>
      <button
        disabled={loading}
        onClick={() => updateQty(0)}
        className="ml-2 text-xs text-void-500 hover:text-red-400"
      >
        Remove
      </button>
    </div>
  );
}
