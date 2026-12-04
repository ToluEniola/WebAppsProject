import Link from 'next/link';

export default function Nav() {
  return (
    <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', padding: '16px', borderBottom: '1px solid #ccc' }}>
      <Link href="/">Home</Link>
      <Link href="/products">Products</Link>
      <Link href="/products/add">Add Product</Link>
      <Link href="/admin">Admin</Link>
    </nav>
  );
}