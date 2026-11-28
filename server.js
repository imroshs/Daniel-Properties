import { createServer } from 'vite';

async function start() {
  const server = await createServer();
  await server.listen();
  server.printUrls();
}

start();
