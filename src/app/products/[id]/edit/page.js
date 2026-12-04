'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/products/${id}`).then((r) => r.json()).then(setForm);
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        brand: form.brand,
        model: form.model,
        price: Number(form.price),
        quantity: Number(form.quantity),
        description: form.description,
      }),
    });
    if (res.ok) {
      router.push('/products');
    } else {
      const data = await res.json();
      setError(data.error || 'Something went wrong');
    }
  }

  if (!form) return <p style={{ padding: '24px' }}>Loading...</p>;

  return (
    <main style={{ padding: '24px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Update Product</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input name="brand" value={form.brand} onChange={handleChange} required />
        <input name="model" value={form.model} onChange={handleChange} required />
        <input name="price" type="number" value={form.price} onChange={handleChange} required />
        <input name="quantity" type="number" value={form.quantity} onChange={handleChange} required />
        <textarea name="description" value={form.description} onChange={handleChange} />
        <button type="submit">Save Changes</button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </form>
    </main>
  );
}