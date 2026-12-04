import { createClient } from 'redis';

const client = createClient({ url: process.env.REDIS_URL });
await client.connect();

await client.hSet('home', {
  title: 'Laptop Store LIVE',
  intro: 'Welcome to the Laptop Store! Browse, add, update and delete laptops.',
  features: 'View all laptops, add new ones, edit details, and see stock charts on the admin page.',
  footer: 'Built with Next.js, PocketBase and Redis.',
});

console.log(await client.hGetAll('home'));
await client.quit();