export class Product {
  constructor(id, name, category, ingredients, salesHistory) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.ingredients = ingredients;
    this.salesHistory = salesHistory;
  }

  calculateHPP() {
    return this.ingredients.reduce((sum, ing) => sum + ing.qtyPerServing * ing.unitPrice, 0);
  }

  getAverageDailySales() {
    return this.salesHistory.reduce((a, b) => a + b, 0) / this.salesHistory.length;
  }

  updateSalesHistory(dayIndex, value) {
    this.salesHistory[dayIndex] = value;
  }
}
