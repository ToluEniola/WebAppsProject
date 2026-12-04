'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function SingleProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`/api/products/${id}`).then((r) => r.json()).then(setProduct);
  }, [id]);

  if (!product) return <p style={{ padding: '24px' }}>Loading...</p>;

  return (
    <main style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>{product.brand} {product.model}</h1>
      <p>Price: €{product.price}</p>
      <p>In stock: {product.quantity}</p>
      <p>{product.description}</p>
      <Link href={`/products/${id}/edit`}>Edit</Link> | <Link href="/products">Back</Link>
    </main>
  );
}