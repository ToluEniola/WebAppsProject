'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({ brand: '', model: '', price: '', quantity: '', description: '' });
  const [error, setError] = useState('');

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, price: Number(form.price), quantity: Number(form.quantity) }),
    });
    if (res.ok) {
      router.push('/products');
    } else {
      const data = await res.json();
      setError(data.error || 'Something went wrong');
    }
  }

  return (
    <main style={{ padding: '24px', maxWidth: '500px', margin: '0 auto' }}>
      <h1>Add Product</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input name="brand" placeholder="Brand" value={form.brand} onChange={handleChange} required />
        <input name="model" placeholder="Model" value={form.model} onChange={handleChange} required />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
        <input name="quantity" type="number" placeholder="Quantity in stock" value={form.quantity} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <button type="submit">Add Laptop</button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </form>
    </main>
  );
}