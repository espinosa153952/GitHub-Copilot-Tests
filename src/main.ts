import { ExpressServer } from './shared/infrastructure/express/ExpressServer.ts';

const port = Number(process.env.PORT ?? 3000);
const server = new ExpressServer();

server.start(port).catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});
