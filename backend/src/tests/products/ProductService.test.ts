import { describe, expect, jest, test } from '@jest/globals';
import { ProductService } from '../../features/products/application/ProductService';

describe('ProductService', () => {
  test('returns products from repository', async () => {
    const repository = {
      fetchAll: jest.fn().mockResolvedValue([
        { id: '1', name: 'Camiseta', price: 19.99 }
      ]),
      fetchById: jest.fn()
    };

    const service = new ProductService(repository as any);
    const products = await service.getProducts();

    expect(repository.fetchAll).toHaveBeenCalled();
    expect(products).toEqual([
      { id: '1', name: 'Camiseta', price: 19.99 }
    ]);
  });

  test('returns null when repository cannot find product', async () => {
    const repository = {
      fetchAll: jest.fn(),
      fetchById: jest.fn().mockResolvedValue(null)
    };

    const service = new ProductService(repository as any);
    const result = await service.getProductById('99');

    expect(repository.fetchById).toHaveBeenCalledWith('99');
    expect(result).toBeNull();
  });
});
