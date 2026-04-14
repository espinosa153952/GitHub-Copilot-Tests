import { Product } from '../domain/Product';

export interface ProductServicePort {
  getProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | null>;
}
