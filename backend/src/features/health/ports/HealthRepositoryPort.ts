import { Health } from '../domain/Health';

export interface HealthRepositoryPort {
  fetchStatus(): Promise<Health>;
}
