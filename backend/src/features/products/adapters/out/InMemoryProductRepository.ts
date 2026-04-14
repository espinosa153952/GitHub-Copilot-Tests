import { Product } from '../../domain/Product';
import { ProductRepositoryPort } from '../../ports/ProductRepositoryPort';

export class InMemoryProductRepository implements ProductRepositoryPort {
  private readonly products: Product[] = [
    { id: '1', name: 'Camiseta', price: 19.99 },
    { id: '2', name: 'Mochila', price: 49.95 }
  ];

  async fetchAll(): Promise<Product[]> {
    return this.products;
  }

  async fetchById(id: string): Promise<Product | null> {
    return this.products.find(product => product.id === id) ?? null;
  }
}
