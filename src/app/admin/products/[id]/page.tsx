'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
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

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('products').select('*').eq('id', id).single();
      if (data) {
        setForm({
          name: data.name,
          description: data.description ?? '',
          price: String(data.price),
          compare_at_price: data.compare_at_price != null ? String(data.compare_at_price) : '',
          image_url: data.image_url ?? '',
          category: data.category ?? '',
          stock: String(data.stock),
          featured: data.featured,
          is_active: data.is_active,
        });
      }
      setLoading(false);
    })();
  }, [id, supabase]);

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const { error } = await supabase
      .from('products')
      .update({
        name: form.name,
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
      })
      .eq('id', id);

    if (error) {
      setError(error.message);
      setSaving(false);
      return;
    }
    router.push('/admin');
    router.refresh();
  }

  async function handleDelete() {
    if (!confirm('Delete this product?')) return;
    await supabase.from('products').delete().eq('id', id);
    router.push('/admin');
    router.refresh();
  }

  if (loading) {
    return <p className="p-10 text-center text-void-500">Loading…</p>;
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6">
      <Link href="/admin" className="text-sm text-void-400 hover:text-white">
        ← Admin
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-white">Edit product</h1>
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
        <button type="submit" disabled={saving} className="btn-primary w-full">
          {saving ? 'Saving…' : 'Save changes'}
        </button>
        <button
          type="button"
          onClick={handleDelete}
          className="btn-secondary w-full text-red-400"
        >
          Delete product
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
