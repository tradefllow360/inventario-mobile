export class Product {
  constructor(
    public id: string,
    public name: string,
    public stock: number,
    public minStock: number
  ) {}

  isLowStock(): boolean {
    return this.stock < this.minStock;
  }
}
