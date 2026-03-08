# StokCerdas - UMKM Stock Planner

Aplikasi perencanaan stok bahan baku untuk UMKM warung makan dengan forecast otomatis berbasis data penjualan.

## 🎯 Fitur Utama

- **Dashboard**: Ringkasan forecast dan estimasi biaya
- **Manajemen Produk**: Kelola hidangan dan komposisi bahan baku
- **History Penjualan**: Input dan edit data penjualan harian
- **Rencana Pembelian**: Daftar belanja otomatis dengan agregasi bahan baku
- **Buffer Stok**: Pengaturan cadangan stok (10-50%)
- **Periode Fleksibel**: Rencana 3-365 hari ke depan

## 📁 Struktur Proyek (DDD)

```
stock-planner/
├── domain/                    # Business logic & entities
│   ├── Product.js            # Product entity
│   ├── Ingredient.js         # Ingredient entity
│   └── ForecastService.js    # Domain service
├── application/              # Use cases
│   └── ProductService.js     # Application service
├── infrastructure/           # Data access
│   └── ProductRepository.js  # Repository implementation
├── presentation/             # UI layer
│   ├── components/
│   │   └── Icon.jsx
│   ├── theme.js
│   └── utils.js
├── data/
│   └── initialData.js        # Sample data
└── stock-planner.jsx         # Main app (refactored)
```

## 🏗️ Arsitektur DDD

### Domain Layer
- **Product**: Entity produk dengan business logic (HPP, rata-rata penjualan)
- **Ingredient**: Entity bahan baku
- **ForecastService**: Service untuk kalkulasi forecast dan agregasi

### Application Layer
- **ProductService**: Orchestrate use cases (CRUD produk, update sales)

### Infrastructure Layer
- **ProductRepository**: Abstraksi data access

### Presentation Layer
- **Components**: UI components (Icon, tabs, modals)
- **Theme & Utils**: Styling dan helper functions

## 🚀 Cara Menggunakan

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Import komponen**:
   ```bash
   npm run dev
   ```


## 💡 Cara Kerja

1. **Input Data Penjualan**: Masukkan data penjualan 7 hari terakhir di tab "History Penjualan"
2. **Atur Periode**: Pilih periode rencana (3-365 hari) di sidebar
3. **Atur Buffer**: Sesuaikan buffer stok (10-50%) untuk cadangan
4. **Lihat Forecast**: Sistem otomatis menghitung kebutuhan bahan baku
5. **Cetak/Export**: Download rencana pembelian untuk dibawa ke pasar

## 📊 Algoritma Forecast

```
Forecast = (Rata-rata Penjualan Harian × Periode) × (1 + Buffer)
```

Contoh:
- Rata-rata: 15 porsi/hari
- Periode: 7 hari
- Buffer: 10%
- Forecast: (15 × 7) × 1.1 = 116 porsi

## 🎨 Teknologi

- **React** (Hooks: useState, useMemo)
- **Vanilla CSS** (No external UI library)
- **Domain-Driven Design** architecture

**StokCerdas** - Membantu UMKM merencanakan stok dengan cerdas 🚀
