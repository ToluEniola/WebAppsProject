import { createClient } from 'redis';

const client = createClient({ url: process.env.REDIS_URL });
client.on('error', (err) => console.error('Redis error:', err));

let connecting = null;

export async function getRedis() {
  if (!client.isOpen) {
    connecting = connecting || client.connect().catch((e) => { connecting = null; throw e; });
    await connecting;
  }
  return client;
}