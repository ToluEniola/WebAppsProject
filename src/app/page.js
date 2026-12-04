import { getRedis } from '@/lib/redis';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let text = {};
  let error = '';

  try {
    const redis = await getRedis();
    text = await redis.hGetAll('home');
  } catch (e) {
    error = 'Could not load homepage text from Redis.';
  }

  return (
    <main style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!error && !text.title && (
        <p style={{ color: 'orange' }}>Redis is connected but empty. Run the seed script.</p>
      )}
      <h1>{text.title}</h1>
      <p>{text.intro}</p>
      <p>{text.features}</p>
      <footer style={{ marginTop: '32px', color: '#666' }}>{text.footer}</footer>
    </main>
  );
}