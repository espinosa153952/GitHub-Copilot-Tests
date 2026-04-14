import { describe, expect, test } from '@jest/globals';
import { InMemoryProductRepository } from '../../features/products/adapters/out/InMemoryProductRepository';

describe('InMemoryProductRepository', () => {
  test('returns all products', async () => {
    const repository = new InMemoryProductRepository();
    const products = await repository.fetchAll();

    expect(products).toEqual([
      { id: '1', name: 'Camiseta', price: 19.99 },
      { id: '2', name: 'Mochila', price: 49.95 }
    ]);
  });

  test('returns null for missing product', async () => {
    const repository = new InMemoryProductRepository();
    const product = await repository.fetchById('99');

    expect(product).toBeNull();
  });
});
