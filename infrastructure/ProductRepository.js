export class ProductRepository {
  constructor(initialProducts = []) {
    this.products = initialProducts;
  }

  findAll() {
    return this.products;
  }

  findById(id) {
    return this.products.find(p => p.id === id);
  }

  save(product) {
    const index = this.products.findIndex(p => p.id === product.id);
    if (index >= 0) {
      this.products[index] = product;
    } else {
      this.products.push(product);
    }
  }

  delete(id) {
    this.products = this.products.filter(p => p.id !== id);
  }
}
