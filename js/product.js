export class Product {
  constructor(data) {
    this.id = data.ProductID;
    this.name = data.ProductName;
    this.categoryId = data.CategoryID;
    this.category = data.Category?.CategoryName ?? "Unknown";
    this.supplier = data.Supplier?.CompanyName ?? "Unknown";
    this.price = data.UnitPrice;
    this.stock = data.UnitsInStock;
    this.reorderLevel = data.ReorderLevel;
    this.discontinued = data.Discontinued;
  }

  needsReorder() {
    return this.discontinued === false && this.stock <= this.reorderLevel;
  }

  get stockValue() {
    return this.price * this.stock;
  }
}
