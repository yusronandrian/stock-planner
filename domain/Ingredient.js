export class Ingredient {
  constructor(id, name, unit, qtyPerServing, unitPrice) {
    this.id = id;
    this.name = name;
    this.unit = unit;
    this.qtyPerServing = qtyPerServing;
    this.unitPrice = unitPrice;
  }

  calculateCostPerServing() {
    return this.qtyPerServing * this.unitPrice;
  }
}
