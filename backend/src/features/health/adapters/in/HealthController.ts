import { Request, Response } from 'express';
import { HealthServicePort } from '../../ports/HealthServicePort';

export class HealthController {
  constructor(private readonly healthService: HealthServicePort) {}

  async getHealth(req: Request, res: Response): Promise<void> {
    const health = await this.healthService.getHealth();
    res.json(health);
  }
}
