import { Product } from '../domain/Product';

export interface ProductRepositoryPort {
  fetchAll(): Promise<Product[]>;
  fetchById(id: string): Promise<Product | null>;
}
