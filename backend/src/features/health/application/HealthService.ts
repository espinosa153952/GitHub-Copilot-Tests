import { Health } from '../domain/Health';
import { HealthRepositoryPort } from '../ports/HealthRepositoryPort';
import { HealthServicePort } from '../ports/HealthServicePort';

export class HealthService implements HealthServicePort {
  constructor(private readonly repository: HealthRepositoryPort) {}

  async getHealth(): Promise<Health> {
    return this.repository.fetchStatus();
  }
}
