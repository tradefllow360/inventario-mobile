import { Product } from "../../domain/entities/Product";
import { ProductRepository } from "../../domain/repositories/ProductRepository";

export class ProductApiRepository implements ProductRepository {
  async getAll(): Promise<Product[]> {
    // Simulación de API
    return Promise.resolve([
      new Product("1", "Laptop Dell", 10, 3),
      new Product("2", "Mouse Logitech", 2, 5),
      new Product("3", "Teclado Mecánico", 7, 2),
    ]);
  }

  async getLowStock(): Promise<Product[]> {
    const all = await this.getAll();
    return all.filter(p => p.isLowStock());
  }
}
