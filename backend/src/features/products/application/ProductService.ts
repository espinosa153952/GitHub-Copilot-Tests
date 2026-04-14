import { Product } from '../domain/Product';
import { ProductRepositoryPort } from '../ports/ProductRepositoryPort';
import { ProductServicePort } from '../ports/ProductServicePort';

export class ProductService implements ProductServicePort {
  constructor(private readonly repository: ProductRepositoryPort) {}

  async getProducts(): Promise<Product[]> {
    return this.repository.fetchAll();
  }

  async getProductById(id: string): Promise<Product | null> {
    return this.repository.fetchById(id);
  }
}
