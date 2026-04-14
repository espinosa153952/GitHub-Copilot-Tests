import { describe, expect, test } from '@jest/globals';
import userRoutes from '../../features/users/routes';

describe('users routes', () => {
  test('exports an Express router with users endpoints', () => {
    expect(userRoutes).toBeDefined();
    expect((userRoutes as any).stack).toBeDefined();
    expect((userRoutes as any).stack.length).toBeGreaterThan(0);
  });
});
