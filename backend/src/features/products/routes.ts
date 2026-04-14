import { Router } from 'express';
import { ProductController } from './adapters/in/ProductController';
import { ProductService } from './application/ProductService';
import { InMemoryProductRepository } from './adapters/out/InMemoryProductRepository';

const router = Router();
const productRepository = new InMemoryProductRepository();
const productService = new ProductService(productRepository);
const productController = new ProductController(productService);

router.get('/products', productController.getProducts.bind(productController));
router.get('/products/:id', productController.getProductById.bind(productController));

export default router;
