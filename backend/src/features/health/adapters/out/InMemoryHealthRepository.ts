import { Health } from '../../domain/Health';
import { HealthRepositoryPort } from '../../ports/HealthRepositoryPort';

export class InMemoryHealthRepository implements HealthRepositoryPort {
  async fetchStatus(): Promise<Health> {
    return {
      status: 'ok',
      version: '0.1.0',
      timestamp: new Date().toISOString()
    };
  }
}
