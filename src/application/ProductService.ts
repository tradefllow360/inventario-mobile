import { ProductRepository } from "../domain/repositories/ProductRepository";
import { Product } from "../domain/entities/Product";

export class ProductService {
  constructor(private repo: ProductRepository) {}

  async fetchProducts(): Promise<Product[]> {
    return this.repo.getAll();
    }
  async fetchLowStock(): Promise<Product[]> {
    return this.repo.getLowStock();
  }
}

