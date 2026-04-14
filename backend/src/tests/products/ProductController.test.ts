import { describe, expect, jest, test } from '@jest/globals';
import { ProductController } from '../../features/products/adapters/in/ProductController';
import { createRequest, createResponse } from '../testUtils';

describe('ProductController', () => {
  test('returns a list of products', async () => {
    const productService = {
      getProducts: jest.fn().mockResolvedValue([
        { id: '1', name: 'Camiseta', price: 19.99 }
      ])
    };

    const controller = new ProductController(productService as any);
    const { res, json } = createResponse();

    await controller.getProducts(createRequest(), res);

    expect(productService.getProducts).toHaveBeenCalled();
    expect(json).toHaveBeenCalledWith([
      { id: '1', name: 'Camiseta', price: 19.99 }
    ]);
  });

  test('returns 404 when product is not found', async () => {
    const productService = {
      getProducts: jest.fn(),
      getProductById: jest.fn().mockResolvedValue(null)
    };
    const controller = new ProductController(productService as any);
    const { res, status, json } = createResponse();

    await controller.getProductById(createRequest({ id: '99' }), res);

    expect(productService.getProductById).toHaveBeenCalledWith('99');
    expect(status).toHaveBeenCalledWith(404);
    expect(json).toHaveBeenCalledWith({ error: 'Producto no encontrado' });
  });
});
