import { describe, expect, test } from '@jest/globals';
import healthRoutes from '../../features/health/routes';

describe('health routes', () => {
  test('exports an Express router with health endpoint', () => {
    expect(healthRoutes).toBeDefined();
    expect((healthRoutes as any).stack).toBeDefined();
    expect((healthRoutes as any).stack.length).toBeGreaterThan(0);
  });
});
