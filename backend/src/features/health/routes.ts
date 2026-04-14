import { Router } from 'express';
import { HealthController } from './adapters/in/HealthController';
import { HealthService } from './application/HealthService';
import { InMemoryHealthRepository } from './adapters/out/InMemoryHealthRepository';

const router = Router();
const healthRepository = new InMemoryHealthRepository();
const healthService = new HealthService(healthRepository);
const healthController = new HealthController(healthService);

router.get('/health', healthController.getHealth.bind(healthController));

export default router;
