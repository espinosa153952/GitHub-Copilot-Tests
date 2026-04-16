import { Router } from 'express';

export const statusRouter = Router();

statusRouter.get('/status', (_, res) => {
  res.status(200).json({ status: 'ok' });
});
