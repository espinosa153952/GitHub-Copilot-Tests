import { Application } from 'express';
import { statusRouter } from './status.route.ts';
import { authRouter } from '../../../../auth/interfaces/http/routes.ts';

export function registerRoutes(app: Application) {
  app.use('/api', statusRouter);
  app.use('/api/auth', authRouter);
} 
