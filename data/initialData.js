export const initialProducts = [
  {
    id: 1, name: "Nasi Goreng Spesial", category: "Nasi",
    ingredients: [
      { id: 101, name: "Beras", unit: "kg", qtyPerServing: 0.15, unitPrice: 14000 },
      { id: 102, name: "Telur Ayam", unit: "butir", qtyPerServing: 1, unitPrice: 2000 },
      { id: 103, name: "Minyak Goreng", unit: "liter", qtyPerServing: 0.05, unitPrice: 18000 },
      { id: 104, name: "Kecap Manis", unit: "ml", qtyPerServing: 15, unitPrice: 0.12 },
      { id: 105, name: "Bawang Merah", unit: "gram", qtyPerServing: 20, unitPrice: 0.04 },
    ],
    salesHistory: [12, 15, 10, 18, 14, 11, 16],
  },
  {
    id: 2, name: "Ayam Bakar Bumbu Rujak", category: "Ayam",
    ingredients: [
      { id: 201, name: "Ayam Potong", unit: "kg", qtyPerServing: 0.25, unitPrice: 36000 },
      { id: 202, name: "Bumbu Rujak", unit: "gram", qtyPerServing: 50, unitPrice: 0.08 },
      { id: 203, name: "Minyak Goreng", unit: "liter", qtyPerServing: 0.03, unitPrice: 18000 },
      { id: 204, name: "Kecap Manis", unit: "ml", qtyPerServing: 20, unitPrice: 0.12 },
    ],
    salesHistory: [8, 10, 7, 12, 9, 8, 11],
  },
  {
    id: 3, name: "Mie Goreng Seafood", category: "Mie",
    ingredients: [
      { id: 301, name: "Mie Telur", unit: "gram", qtyPerServing: 100, unitPrice: 0.025 },
      { id: 302, name: "Udang Segar", unit: "gram", qtyPerServing: 80, unitPrice: 0.09 },
      { id: 303, name: "Cumi-cumi", unit: "gram", qtyPerServing: 50, unitPrice: 0.07 },
      { id: 304, name: "Minyak Goreng", unit: "liter", qtyPerServing: 0.04, unitPrice: 18000 },
      { id: 305, name: "Telur Ayam", unit: "butir", qtyPerServing: 1, unitPrice: 2000 },
    ],
    salesHistory: [6, 9, 8, 10, 7, 9, 8],
  },
  {
    id: 4, name: "Es Teh Manis", category: "Minuman",
    ingredients: [
      { id: 401, name: "Teh Celup", unit: "sachet", qtyPerServing: 1, unitPrice: 500 },
      { id: 402, name: "Gula Pasir", unit: "gram", qtyPerServing: 25, unitPrice: 0.016 },
      { id: 403, name: "Es Batu", unit: "kg", qtyPerServing: 0.1, unitPrice: 3000 },
    ],
    salesHistory: [30, 35, 28, 40, 32, 29, 38],
  },
  {
    id: 5, name: "Soto Ayam", category: "Berkuah",
    ingredients: [
      { id: 501, name: "Ayam Potong", unit: "kg", qtyPerServing: 0.2, unitPrice: 36000 },
      { id: 502, name: "Beras", unit: "kg", qtyPerServing: 0.12, unitPrice: 14000 },
      { id: 503, name: "Bumbu Soto", unit: "gram", qtyPerServing: 30, unitPrice: 0.06 },
      { id: 504, name: "Telur Ayam", unit: "butir", qtyPerServing: 1, unitPrice: 2000 },
      { id: 505, name: "Bawang Merah", unit: "gram", qtyPerServing: 15, unitPrice: 0.04 },
    ],
    salesHistory: [10, 12, 9, 14, 11, 10, 13],
  },
];
