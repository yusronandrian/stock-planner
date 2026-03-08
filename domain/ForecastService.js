export class ForecastService {
  calculateForecast(products, planDays, multiplier) {
    const forecastMap = {};
    products.forEach((product) => {
      const avgDailySales = product.salesHistory.reduce((a, b) => a + b, 0) / product.salesHistory.length;
      forecastMap[product.id] = Math.ceil(avgDailySales * planDays * multiplier);
    });
    return forecastMap;
  }

  aggregateIngredients(products, forecastMap) {
    const map = {};
    products.forEach((product) => {
      const qty = forecastMap[product.id] ?? 0;
      product.ingredients.forEach((ing) => {
        const key = ing.name;
        if (!map[key]) {
          map[key] = { ...ing, totalQty: 0, totalCost: 0, products: [] };
        }
        const total = ing.qtyPerServing * qty;
        map[key].totalQty += total;
        map[key].totalCost += total * ing.unitPrice;
        if (!map[key].products.includes(product.name)) {
          map[key].products.push(product.name);
        }
      });
    });
    return Object.values(map);
  }
}
