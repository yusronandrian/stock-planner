import { Product } from '../domain/Product.js';

export class ProductService {
  constructor(productRepository) {
    this.productRepository = productRepository;
  }

  getAllProducts() {
    return this.productRepository.findAll();
  }

  addProduct(name, category, ingredients) {
    const id = Date.now();
    const salesHistory = [0, 0, 0, 0, 0, 0, 0];
    const product = new Product(id, name, category, ingredients, salesHistory);
    this.productRepository.save(product);
    return product;
  }

  deleteProduct(id) {
    this.productRepository.delete(id);
  }

  updateSalesHistory(productId, dayIndex, value) {
    const product = this.productRepository.findById(productId);
    if (product) {
      product.updateSalesHistory(dayIndex, value);
      this.productRepository.save(product);
    }
  }
}
