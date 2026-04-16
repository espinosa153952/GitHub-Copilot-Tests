import express, { Application } from 'express';
import { registerGlobalMiddlewares } from './middlewares/index.ts';
import { registerRoutes } from './routes/index.ts';
import { HttpServer } from '../../application/ports/HttpServer.ts';

export class ExpressServer implements HttpServer {
  private readonly app: Application;

  constructor() {
    this.app = express();
    this.app.use(express.json());
    registerGlobalMiddlewares(this.app);
    registerRoutes(this.app);
  }

  async start(port: number): Promise<void> {
    await new Promise<void>((resolve) => {
      this.app.listen(port, () => {
        console.log(`Express server started on http://localhost:${port}`);
        resolve();
      });
    });
  }

  getApp(): Application {
    return this.app;
  }
}
