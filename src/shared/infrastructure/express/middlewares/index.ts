import { Application } from 'express';
import { requestLogger } from './requestLogger.ts';
import { errorHandler } from './errorHandler.ts';

export function registerGlobalMiddlewares(app: Application) {
  app.use(requestLogger);
  app.use(errorHandler);
}
