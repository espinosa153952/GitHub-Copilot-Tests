import { describe, expect, test } from '@jest/globals';
import productRoutes from '../../features/products/routes';

describe('products routes', () => {
  test('exports an Express router with products endpoints', () => {
    expect(productRoutes).toBeDefined();
    expect((productRoutes as any).stack).toBeDefined();
    expect((productRoutes as any).stack.length).toBeGreaterThan(0);
  });
});
