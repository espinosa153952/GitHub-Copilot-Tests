import { Request, Response } from 'express';
import { ProductServicePort } from '../../ports/ProductServicePort';

export class ProductController {
  constructor(private readonly productService: ProductServicePort) {}

  async getProducts(req: Request, res: Response): Promise<void> {
    const products = await this.productService.getProducts();
    res.json(products);
  }

  async getProductById(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const product = await this.productService.getProductById(id);
    if (!product) {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }

    res.json(product);
  }
}
