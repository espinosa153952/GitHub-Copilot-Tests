import { Health } from '../domain/Health';

export interface HealthServicePort {
  getHealth(): Promise<Health>;
}
