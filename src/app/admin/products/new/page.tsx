'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function NewProductPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    compare_at_price: '',
    image_url: '',
    category: '',
    stock: '0',
    featured: false,
    is_active: true,
  });

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.from('products').insert({
      name: form.name,
      slug: slugify(form.name),
      description: form.description || null,
      price: parseFloat(form.price),
      compare_at_price: form.compare_at_price
        ? parseFloat(form.compare_at_price)
        : null,
      image_url: form.image_url || null,
      category: form.category || null,
      stock: parseInt(form.stock, 10) || 0,
      featured: form.featured,
      is_active: form.is_active,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
    router.push('/admin');
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6">
      <Link href="/admin" className="text-sm text-void-400 hover:text-white">
        ← Admin
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-white">New product</h1>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <Field label="Name">
          <input
            required
            className="input"
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
          />
        </Field>
        <Field label="Description">
          <textarea
            className="input min-h-[100px]"
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
          />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Price">
            <input
              required
              type="number"
              step="0.01"
              min="0"
              className="input"
              value={form.price}
              onChange={(e) => set('price', e.target.value)}
            />
          </Field>
          <Field label="Compare at">
            <input
              type="number"
              step="0.01"
              min="0"
              className="input"
              value={form.compare_at_price}
              onChange={(e) => set('compare_at_price', e.target.value)}
            />
          </Field>
        </div>
        <Field label="Image URL">
          <input
            className="input"
            value={form.image_url}
            onChange={(e) => set('image_url', e.target.value)}
          />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Category">
            <input
              className="input"
              value={form.category}
              onChange={(e) => set('category', e.target.value)}
            />
          </Field>
          <Field label="Stock">
            <input
              type="number"
              min="0"
              className="input"
              value={form.stock}
              onChange={(e) => set('stock', e.target.value)}
            />
          </Field>
        </div>
        <label className="flex items-center gap-2 text-sm text-void-300">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => set('featured', e.target.checked)}
          />
          Featured
        </label>
        <label className="flex items-center gap-2 text-sm text-void-300">
          <input
            type="checkbox"
            checked={form.is_active}
            onChange={(e) => set('is_active', e.target.checked)}
          />
          Active
        </label>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Saving…' : 'Create product'}
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-void-300">{label}</label>
      {children}
    </div>
  );
}
