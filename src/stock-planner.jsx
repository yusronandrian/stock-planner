import { useState, useMemo } from "react";
import { theme } from "../presentation/theme.js";
import { Icon } from "../presentation/components/Icon.jsx";
import { formatRupiah, DAYS, FULL_DAYS } from "../presentation/utils.js";
import { initialProducts } from "../data/initialData.js";
import { ForecastService } from "../domain/ForecastService.js";

const forecastService = new ForecastService();

// ─── MAIN APP ───
export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [products, setProducts] = useState(initialProducts);
  const [multiplier, setMultiplier] = useState(1.1); // buffer stok 10%
  const [planDays, setPlanDays] = useState(7); // jumlah hari rencana pembelian
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editSales, setEditSales] = useState(null); // {productId, day, value}
  const [selectedProductDetail, setSelectedProductDetail] = useState(null);
  const [newProduct, setNewProduct] = useState({ name: "", category: "", ingredients: [] });
  const [newIng, setNewIng] = useState({ name: "", unit: "", qtyPerServing: "", unitPrice: "" });

  const forecastMap = useMemo(() => forecastService.calculateForecast(products, planDays, multiplier), [products, multiplier, planDays]);
  const aggregated = useMemo(() => forecastService.aggregateIngredients(products, forecastMap), [products, forecastMap]);
  const totalCost = aggregated.reduce((a, b) => a + b.totalCost, 0);
  const totalProductsSold = Object.values(forecastMap).reduce((a, b) => a + b, 0);

  const handleSalesEdit = (productId, dayIdx, val) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, salesHistory: p.salesHistory.map((d, i) => (i === dayIdx ? Number(val) : d)) }
          : p
      )
    );
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAddProduct = () => {
    if (!newProduct.name || newProduct.ingredients.length === 0) return;
    const id = Date.now();
    setProducts((prev) => [
      ...prev,
      {
        ...newProduct,
        id,
        salesHistory: [0, 0, 0, 0, 0, 0, 0],
      },
    ]);
    setNewProduct({ name: "", category: "", ingredients: [] });
    setShowAddProduct(false);
  };

  const handleAddIng = () => {
    if (!newIng.name || !newIng.unit || !newIng.qtyPerServing || !newIng.unitPrice) return;
    setNewProduct((prev) => ({
      ...prev,
      ingredients: [
        ...prev.ingredients,
        { id: Date.now(), ...newIng, qtyPerServing: Number(newIng.qtyPerServing), unitPrice: Number(newIng.unitPrice) },
      ],
    }));
    setNewIng({ name: "", unit: "", qtyPerServing: "", unitPrice: "" });
  };

  const navItems = [
    { key: "dashboard", label: "Dashboard", icon: "home" },
    { key: "products", label: "Produk & Bahan", icon: "box" },
    { key: "history", label: "History Penjualan", icon: "chart" },
    { key: "plan", label: "Rencana Pembelian", icon: "cart" },
  ];

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif", background: theme.grayLight, minHeight: "100vh", color: theme.dark }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 3px; }
        input, select { outline: none; }
        .card { background: white; border-radius: 14px; border: 1px solid ${theme.border}; }
        .btn-primary { background: ${theme.primary}; color: white; border: none; border-radius: 8px; padding: 10px 18px; cursor: pointer; font-weight: 600; font-size: 14px; display: inline-flex; align-items: center; gap: 8px; transition: background 0.2s; }
        .btn-primary:hover { background: ${theme.primaryDark}; }
        .btn-ghost { background: transparent; color: ${theme.gray}; border: 1px solid ${theme.border}; border-radius: 8px; padding: 8px 14px; cursor: pointer; font-weight: 500; font-size: 14px; display: inline-flex; align-items: center; gap: 6px; transition: all 0.2s; }
        .btn-ghost:hover { background: ${theme.grayLight}; color: ${theme.dark}; }
        .btn-danger { background: ${theme.dangerLight}; color: ${theme.danger}; border: none; border-radius: 8px; padding: 8px 12px; cursor: pointer; font-weight: 500; font-size: 13px; display: inline-flex; align-items: center; gap: 5px; transition: background 0.2s; }
        .btn-danger:hover { background: #f5c6c2; }
        .input { border: 1.5px solid ${theme.border}; border-radius: 8px; padding: 9px 12px; font-size: 14px; width: 100%; color: ${theme.dark}; background: white; transition: border 0.2s; font-family: inherit; }
        .input:focus { border-color: ${theme.primary}; box-shadow: 0 0 0 3px ${theme.primaryLight}; }
        .badge { display: inline-flex; align-items: center; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: 600; }
        .tag { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600; background: ${theme.primaryLight}; color: ${theme.primary}; }
        .stat-card { background: white; border-radius: 14px; padding: 20px; border: 1px solid ${theme.border}; }
        .table { width: 100%; border-collapse: collapse; font-size: 14px; }
        .table th { background: ${theme.grayLight}; padding: 11px 14px; text-align: left; font-weight: 600; font-size: 13px; color: ${theme.gray}; }
        .table th:first-child { border-radius: 8px 0 0 8px; }
        .table th:last-child { border-radius: 0 8px 8px 0; }
        .table td { padding: 12px 14px; border-bottom: 1px solid ${theme.border}; vertical-align: middle; }
        .table tr:last-child td { border-bottom: none; }
        .table tr:hover td { background: ${theme.grayLight}; }
        .nav-item { display: flex; align-items: center; gap: 10px; padding: 10px 16px; border-radius: 10px; cursor: pointer; font-weight: 500; font-size: 14px; color: ${theme.gray}; transition: all 0.15s; }
        .nav-item:hover { background: ${theme.primaryLight}; color: ${theme.primary}; }
        .nav-item.active { background: ${theme.primary}; color: white; }
        .progress-bar { height: 6px; border-radius: 3px; background: ${theme.border}; overflow: hidden; }
        .progress-fill { height: 100%; border-radius: 3px; background: ${theme.primary}; transition: width 0.5s; }
        .day-input { border: 1px solid ${theme.border}; border-radius: 6px; padding: 4px 8px; font-size: 13px; width: 52px; text-align: center; color: ${theme.dark}; background: white; font-family: inherit; }
        .day-input:focus { border-color: ${theme.primary}; outline: none; }
        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.45); z-index: 999; display: flex; align-items: center; justify-content: center; padding: 20px; }
        .modal { background: white; border-radius: 16px; padding: 28px; max-width: 560px; width: 100%; max-height: 90vh; overflow-y: auto; }
        .chip { display: inline-flex; align-items: center; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: 500; background: ${theme.grayLight}; color: ${theme.gray}; margin: 2px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-in { animation: fadeIn 0.3s ease; }
        .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
        .section-title { font-size: 17px; font-weight: 700; color: ${theme.dark}; }
      `}</style>

      {/* ── SIDEBAR ── */}
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <div style={{ width: 240, background: "white", borderRight: `1px solid ${theme.border}`, padding: "0 12px 24px", display: "flex", flexDirection: "column", position: "fixed", top: 0, bottom: 0, overflowY: "auto", zIndex: 100 }}>
          {/* Logo */}
          <div style={{ padding: "20px 8px 16px", borderBottom: `1px solid ${theme.border}`, marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: theme.primary, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="cart" size={18} color="white" />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 15, color: theme.dark, lineHeight: 1.2 }}>StokCerdas</div>
                <div style={{ fontSize: 11, color: theme.gray, fontWeight: 500 }}>UMKM Planner</div>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: theme.gray, letterSpacing: "0.08em", padding: "8px 12px 6px", textTransform: "uppercase" }}>Menu</div>
            {navItems.map((item) => (
              <div key={item.key} className={`nav-item${tab === item.key ? " active" : ""}`} onClick={() => setTab(item.key)}>
                <Icon name={item.icon} size={16} color="currentColor" />
                {item.label}
              </div>
            ))}
          </nav>

          {/* Rencana Hari */}
          <div style={{ padding: "14px", background: theme.primaryLight, borderRadius: 10, marginTop: 16, border: `1px solid ${theme.primary}33` }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: theme.primaryDark, marginBottom: 10 }}>📅 Periode Rencana</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 5, marginBottom: 10 }}>
              {[3, 5, 7, 10, 14, 30].map((d) => (
                <button key={d} onClick={() => setPlanDays(d)}
                  style={{ padding: "5px 4px", borderRadius: 6, border: `1.5px solid ${planDays === d ? theme.primary : theme.border}`, background: planDays === d ? theme.primary : "white", color: planDays === d ? "white" : theme.gray, fontWeight: 700, fontSize: 12, cursor: "pointer", transition: "all 0.15s" }}>
                  {d}h
                </button>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <input type="number" min={1} max={365}
                value={planDays}
                onChange={(e) => { const v = Math.max(1, Math.min(365, Number(e.target.value))); setPlanDays(v); }}
                style={{ border: `1.5px solid ${theme.primary}`, borderRadius: 7, padding: "6px 8px", fontSize: 14, fontWeight: 700, color: theme.primary, width: "60px", textAlign: "center", background: "white", fontFamily: "inherit" }} />
              <span style={{ fontSize: 13, color: theme.primaryDark, fontWeight: 500 }}>hari ke depan</span>
            </div>
          </div>

          {/* Buffer setting */}
          <div style={{ padding: "14px", background: theme.grayLight, borderRadius: 10, marginTop: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: theme.gray, marginBottom: 8 }}>🛡️ Buffer Stok</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input type="range" min={1} max={1.5} step={0.05} value={multiplier}
                onChange={(e) => setMultiplier(Number(e.target.value))}
                style={{ flex: 1, accentColor: theme.primary }} />
              <span style={{ fontSize: 14, fontWeight: 700, color: theme.primary, minWidth: 40 }}>+{Math.round((multiplier - 1) * 100)}%</span>
            </div>
          </div>

          {/* Summary pill */}
          <div style={{ marginTop: 10, background: theme.dark, borderRadius: 8, padding: "10px 12px", textAlign: "center" }}>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginBottom: 2 }}>Rencana aktif</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: "white" }}>{planDays} hari <span style={{ color: theme.primary }}>+{Math.round((multiplier - 1) * 100)}%</span></div>
          </div>
        </div>

        {/* ── MAIN CONTENT ── */}
        <div style={{ flex: 1, marginLeft: 240, padding: "28px 28px 40px" }}>
          {tab === "dashboard" && <DashboardTab products={products} forecastMap={forecastMap} aggregated={aggregated} totalCost={totalCost} totalProductsSold={totalProductsSold} setTab={setTab} planDays={planDays} />}
          {tab === "products" && <ProductsTab products={products} forecastMap={forecastMap} onDelete={handleDeleteProduct} onAdd={() => setShowAddProduct(true)} onDetail={setSelectedProductDetail} planDays={planDays} />}
          {tab === "history" && <HistoryTab products={products} onEdit={handleSalesEdit} />}
          {tab === "plan" && <PlanTab products={products} forecastMap={forecastMap} aggregated={aggregated} totalCost={totalCost} multiplier={multiplier} planDays={planDays} />}
        </div>
      </div>

      {/* Modal Tambah Produk */}
      {showAddProduct && (
        <div className="modal-overlay" onClick={() => setShowAddProduct(false)}>
          <div className="modal animate-in" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 18, color: theme.dark }}>Tambah Produk Baru</div>
              <button className="btn-ghost" style={{ padding: "6px 10px" }} onClick={() => setShowAddProduct(false)}>✕</button>
            </div>
            <div style={{ display: "grid", gap: 14 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: theme.gray, display: "block", marginBottom: 5 }}>Nama Produk / Hidangan</label>
                <input className="input" placeholder="cth: Nasi Goreng Kampung" value={newProduct.name}
                  onChange={(e) => setNewProduct((p) => ({ ...p, name: e.target.value }))} />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: theme.gray, display: "block", marginBottom: 5 }}>Kategori</label>
                <input className="input" placeholder="cth: Nasi, Mie, Minuman..." value={newProduct.category}
                  onChange={(e) => setNewProduct((p) => ({ ...p, category: e.target.value }))} />
              </div>

              <div style={{ borderTop: `1px solid ${theme.border}`, paddingTop: 14 }}>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 10 }}>Bahan Baku</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 80px 80px 100px auto", gap: 6, marginBottom: 8 }}>
                  <input className="input" placeholder="Nama bahan" value={newIng.name} onChange={(e) => setNewIng((i) => ({ ...i, name: e.target.value }))} />
                  <input className="input" placeholder="Satuan" value={newIng.unit} onChange={(e) => setNewIng((i) => ({ ...i, unit: e.target.value }))} />
                  <input className="input" type="number" placeholder="Qty/porsi" value={newIng.qtyPerServing} onChange={(e) => setNewIng((i) => ({ ...i, qtyPerServing: e.target.value }))} />
                  <input className="input" type="number" placeholder="Harga/satuan" value={newIng.unitPrice} onChange={(e) => setNewIng((i) => ({ ...i, unitPrice: e.target.value }))} />
                  <button className="btn-primary" style={{ padding: "9px 12px" }} onClick={handleAddIng}><Icon name="plus" size={14} color="white" /></button>
                </div>
                {newProduct.ingredients.length > 0 && (
                  <div style={{ background: theme.grayLight, borderRadius: 8, padding: 10 }}>
                    {newProduct.ingredients.map((ing, i) => (
                      <div key={i} style={{ fontSize: 13, color: theme.dark, padding: "3px 0" }}>
                        ✓ {ing.name} — {ing.qtyPerServing} {ing.unit}/porsi @ {formatRupiah(ing.unitPrice)}/{ing.unit}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 6 }}>
                <button className="btn-ghost" onClick={() => setShowAddProduct(false)}>Batal</button>
                <button className="btn-primary" onClick={handleAddProduct}><Icon name="check" size={14} color="white" />Simpan Produk</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Detail Produk */}
      {selectedProductDetail && (
        <div className="modal-overlay" onClick={() => setSelectedProductDetail(null)}>
          <div className="modal animate-in" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <span className="tag" style={{ marginBottom: 6, display: "inline-block" }}>{selectedProductDetail.category}</span>
                <div style={{ fontWeight: 700, fontSize: 18, color: theme.dark }}>{selectedProductDetail.name}</div>
              </div>
              <button className="btn-ghost" style={{ padding: "6px 10px" }} onClick={() => setSelectedProductDetail(null)}>✕</button>
            </div>
            <table className="table">
              <thead><tr>
                <th>Bahan Baku</th><th>Satuan</th><th>Qty/Porsi</th><th>Harga/Satuan</th><th>Biaya/Porsi</th>
              </tr></thead>
              <tbody>
                {selectedProductDetail.ingredients.map((ing) => (
                  <tr key={ing.id}>
                    <td style={{ fontWeight: 500 }}>{ing.name}</td>
                    <td>{ing.unit}</td>
                    <td>{ing.qtyPerServing}</td>
                    <td>{formatRupiah(ing.unitPrice)}</td>
                    <td style={{ fontWeight: 600, color: theme.primary }}>{formatRupiah(ing.qtyPerServing * ing.unitPrice)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: 14, padding: 12, background: theme.primaryLight, borderRadius: 8, display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontWeight: 600 }}>Total HPP per Porsi</span>
              <span style={{ fontWeight: 700, color: theme.primary, fontSize: 16 }}>
                {formatRupiah(selectedProductDetail.ingredients.reduce((a, b) => a + b.qtyPerServing * b.unitPrice, 0))}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── TAB: DASHBOARD ───
function DashboardTab({ products, forecastMap, aggregated, totalCost, totalProductsSold, setTab, planDays }) {
  const topProduct = [...products].sort((a, b) => forecastMap[b.id] - forecastMap[a.id])[0];
  const topIngredient = [...aggregated].sort((a, b) => b.totalCost - a.totalCost)[0];
  const avgDaily = Math.round(totalProductsSold / planDays);

  return (
    <div className="animate-in">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: theme.dark }}>Dashboard</h1>
        <p style={{ color: theme.gray, fontSize: 14, marginTop: 4 }}>Ringkasan rencana pembelian stok untuk <b style={{ color: theme.primary }}>{planDays} hari ke depan</b></p>
      </div>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: `Total Porsi (${planDays} Hari)`, value: totalProductsSold, sub: `~${avgDaily} porsi/hari`, color: theme.primary, bg: theme.primaryLight, icon: "chart" },
          { label: "Est. Biaya Bahan Baku", value: formatRupiah(totalCost), sub: `${planDays} hari ke depan`, color: "#7C3AED", bg: "#F5F0FF", icon: "box" },
          { label: "Produk Aktif", value: products.length, sub: "Jenis hidangan", color: theme.accent, bg: theme.accentLight, icon: "cart" },
          { label: "Jenis Bahan Baku", value: aggregated.length, sub: "Perlu dibeli", color: theme.warning, bg: theme.warningLight, icon: "info" },
        ].map((s, i) => (
          <div key={i} className="stat-card" style={{ padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: theme.gray, marginBottom: 8 }}>{s.label}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 12, color: theme.gray, marginTop: 4 }}>{s.sub}</div>
              </div>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={s.icon} size={18} color={s.color} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Tabel produk teratas */}
        <div className="card" style={{ padding: 20 }}>
          <div className="section-header">
            <div className="section-title">Produk Paling Laris</div>
            <button className="btn-ghost" style={{ fontSize: 13 }} onClick={() => setTab("history")}>Lihat Detail <Icon name="arrow" size={13} color="currentColor" /></button>
          </div>
          {[...products].sort((a, b) => forecastMap[b.id] - forecastMap[a.id]).map((p) => {
            const max = Math.max(...products.map((x) => forecastMap[x.id]));
            const pct = (forecastMap[p.id] / max) * 100;
            return (
              <div key={p.id} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{p.name}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: theme.primary }}>{forecastMap[p.id]} porsi</span>
                </div>
                <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
              </div>
            );
          })}
        </div>

        {/* Bahan baku termahal */}
        <div className="card" style={{ padding: 20 }}>
          <div className="section-header">
            <div className="section-title">Bahan Baku Terbesar (Biaya)</div>
            <button className="btn-ghost" style={{ fontSize: 13 }} onClick={() => setTab("plan")}>Lihat Plan <Icon name="arrow" size={13} color="currentColor" /></button>
          </div>
          {[...aggregated].sort((a, b) => b.totalCost - a.totalCost).slice(0, 6).map((ing, i) => {
            const pct = (ing.totalCost / totalCost) * 100;
            return (
              <div key={i} style={{ marginBottom: 13 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                  <div>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{ing.name}</span>
                    <span style={{ fontSize: 12, color: theme.gray, marginLeft: 6 }}>{ing.totalQty.toFixed(2)} {ing.unit}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: theme.accent }}>{formatRupiah(ing.totalCost)}</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: theme.accent }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Info card */}
      <div style={{ marginTop: 20, background: theme.primaryLight, borderRadius: 14, padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, border: `1px solid ${theme.primary}22` }}>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: theme.primary, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Icon name="info" size={18} color="white" />
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 14, color: theme.primaryDark }}>Cara Kerja StokCerdas</div>
          <div style={{ fontSize: 13, color: theme.gray, marginTop: 2 }}>Masukkan data penjualan di tab <b>History Penjualan</b>, lalu lihat rekomendasi otomatis di tab <b>Rencana Pembelian</b>. Sesuaikan buffer stok di sidebar kiri.</div>
        </div>
      </div>
    </div>
  );
}

// ─── TAB: PRODUCTS ───
function ProductsTab({ products, forecastMap, onDelete, onAdd, onDetail, planDays }) {
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="animate-in">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: theme.dark }}>Produk & Bahan Baku</h1>
          <p style={{ color: theme.gray, fontSize: 14, marginTop: 4 }}>Kelola hidangan dan komposisi bahan baku</p>
        </div>
        <button className="btn-primary" onClick={onAdd}><Icon name="plus" size={14} color="white" />Tambah Produk</button>
      </div>

      {categories.map((cat) => (
        <div key={cat} style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: theme.gray, letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 10 }}>{cat}</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 14 }}>
            {products.filter((p) => p.category === cat).map((p) => {
              const hpp = p.ingredients.reduce((a, b) => a + b.qtyPerServing * b.unitPrice, 0);
              const weekAvg = (p.salesHistory.reduce((a, b) => a + b, 0) / 7).toFixed(1);
              return (
                <div key={p.id} className="card" style={{ padding: 18, cursor: "pointer" }} onClick={() => onDetail(p)}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div>
                      <span className="tag">{p.category}</span>
                      <div style={{ fontWeight: 700, fontSize: 15, marginTop: 6 }}>{p.name}</div>
                    </div>
                    <button className="btn-danger" style={{ flexShrink: 0 }} onClick={(e) => { e.stopPropagation(); onDelete(p.id); }}>
                      <Icon name="trash" size={13} color={theme.danger} />
                    </button>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
                    {p.ingredients.map((ing, i) => <span key={i} className="chip">{ing.name}</span>)}
                  </div>
                  <div style={{ borderTop: `1px solid ${theme.border}`, paddingTop: 10, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 12, color: theme.gray }}>HPP/Porsi</div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: theme.danger }}>{formatRupiah(hpp)}</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 12, color: theme.gray }}>Rata-rata/Hari</div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: theme.primary }}>{weekAvg} porsi</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 12, color: theme.gray }}>Forecast {planDays}h</div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#7C3AED" }}>{forecastMap[p.id]} porsi</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── TAB: HISTORY ───
function HistoryTab({ products, onEdit }) {
  const [selectedId, setSelectedId] = useState(products[0]?.id);
  const product = products.find((p) => p.id === selectedId);

  const total = product?.salesHistory.reduce((a, b) => a + b, 0) ?? 0;
  const avg = product ? (total / 7).toFixed(1) : 0;
  const max = product ? Math.max(...product.salesHistory) : 0;
  const maxDay = product ? FULL_DAYS[product.salesHistory.indexOf(max)] : "-";

  return (
    <div className="animate-in">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: theme.dark }}>History Penjualan (7 Hari Lalu)</h1>
        <p style={{ color: theme.gray, fontSize: 14, marginTop: 4 }}>Edit data penjualan harian untuk memperbaiki forecast</p>
      </div>

      {/* Selector */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        {products.map((p) => (
          <button key={p.id}
            onClick={() => setSelectedId(p.id)}
            style={{ padding: "8px 14px", borderRadius: 8, border: `1.5px solid ${selectedId === p.id ? theme.primary : theme.border}`, background: selectedId === p.id ? theme.primary : "white", color: selectedId === p.id ? "white" : theme.dark, fontWeight: 600, fontSize: 13, cursor: "pointer", transition: "all 0.15s" }}>
            {p.name}
          </button>
        ))}
      </div>

      {product && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
          {/* Chart + edit */}
          <div className="card" style={{ padding: 24 }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 20 }}>{product.name}</div>

            {/* Bar chart visual */}
            <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 140, marginBottom: 20 }}>
              {product.salesHistory.map((v, i) => {
                const maxVal = Math.max(...product.salesHistory, 1);
                const h = (v / maxVal) * 120;
                return (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: theme.primary }}>{v}</span>
                    <div style={{ width: "100%", height: h, background: `linear-gradient(180deg, ${theme.primary}cc, ${theme.primary})`, borderRadius: "4px 4px 0 0", minHeight: 4, transition: "height 0.3s" }} />
                    <span style={{ fontSize: 11, color: theme.gray }}>{DAYS[i]}</span>
                  </div>
                );
              })}
            </div>

            {/* Input harian */}
            <div style={{ borderTop: `1px solid ${theme.border}`, paddingTop: 18 }}>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12, color: theme.gray }}>Edit Data Penjualan</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8 }}>
                {product.salesHistory.map((v, i) => (
                  <div key={i} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 11, color: theme.gray, marginBottom: 5 }}>{DAYS[i]}</div>
                    <input type="number" min={0} className="day-input" value={v}
                      onChange={(e) => onEdit(product.id, i, e.target.value)} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { label: "Total Terjual (7 hari)", value: `${total} porsi`, color: theme.primary, bg: theme.primaryLight },
              { label: "Rata-rata Per Hari", value: `${avg} porsi`, color: "#7C3AED", bg: "#F5F0FF" },
              { label: "Hari Terlaris", value: maxDay, color: theme.accent, bg: theme.accentLight },
              { label: "Penjualan Tertinggi", value: `${max} porsi`, color: theme.warning, bg: theme.warningLight },
            ].map((s, i) => (
              <div key={i} style={{ background: s.bg, borderRadius: 12, padding: "16px 18px" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: theme.gray }}>{s.label}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: s.color, marginTop: 4 }}>{s.value}</div>
              </div>
            ))}

            <div className="card" style={{ padding: 16 }}>
              <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 10 }}>Komposisi Bahan Baku</div>
              {product.ingredients.map((ing, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: i < product.ingredients.length - 1 ? `1px solid ${theme.border}` : "none", fontSize: 13 }}>
                  <span style={{ color: theme.gray }}>{ing.name}</span>
                  <span style={{ fontWeight: 600 }}>{ing.qtyPerServing} {ing.unit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── TAB: PLAN ───
function PlanTab({ products, forecastMap, aggregated, totalCost, multiplier, planDays }) {
  const [checked, setChecked] = useState({});
  const remaining = aggregated.filter((_, i) => !checked[i]);
  const remainingCost = remaining.reduce((a, b) => a + b.totalCost, 0);

  const handlePrint = () => {
    const rows = aggregated.map((ing) =>
      `${ing.name}\t${ing.totalQty.toFixed(2)} ${ing.unit}\t${formatRupiah(ing.totalCost)}`
    ).join("\n");
    const content = `RENCANA PEMBELIAN STOK\n${"=".repeat(40)}\nPeriode: ${planDays} hari ke depan\nBuffer: +${Math.round((multiplier - 1) * 100)}%\n\n${rows}\n\nTOTAL ESTIMASI: ${formatRupiah(totalCost)}`;
    const win = window.open("", "_blank");
    win.document.write(`<pre style="font-family:monospace;padding:20px;font-size:14px">${content}</pre>`);
    win.print();
  };

  return (
    <div className="animate-in">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: theme.dark }}>Rencana Pembelian Stok</h1>
          <p style={{ color: theme.gray, fontSize: 14, marginTop: 4 }}>Berdasarkan history penjualan untuk <b style={{ color: theme.primary }}>{planDays} hari ke depan</b> + buffer {Math.round((multiplier - 1) * 100)}%</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-ghost" onClick={handlePrint}><Icon name="download" size={14} color="currentColor" />Cetak / Export</button>
        </div>
      </div>

      {/* Summary header */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
        <div style={{ background: theme.primary, borderRadius: 14, padding: "18px 20px", color: "white" }}>
          <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.85 }}>Total Estimasi Belanja</div>
          <div style={{ fontSize: 26, fontWeight: 800, marginTop: 4 }}>{formatRupiah(totalCost)}</div>
          <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>untuk {planDays} hari ke depan</div>
        </div>
        <div className="stat-card">
          <div style={{ fontSize: 12, fontWeight: 600, color: theme.gray }}>Sudah Dicentang</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.primary, marginTop: 4 }}>{Object.values(checked).filter(Boolean).length} item</div>
          <div style={{ fontSize: 12, color: theme.gray, marginTop: 2 }}>dari {aggregated.length} total bahan</div>
        </div>
        <div className="stat-card">
          <div style={{ fontSize: 12, fontWeight: 600, color: theme.gray }}>Sisa Yang Perlu Dibeli</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.accent, marginTop: 4 }}>{formatRupiah(remainingCost)}</div>
          <div style={{ fontSize: 12, color: theme.gray, marginTop: 2 }}>{remaining.length} jenis bahan</div>
        </div>
      </div>

      {/* Tabel utama */}
      <div className="card" style={{ overflow: "hidden" }}>
        <div style={{ padding: "18px 20px", borderBottom: `1px solid ${theme.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Daftar Bahan Baku yang Perlu Dibeli</div>
          <span style={{ fontSize: 13, color: theme.gray }}>Centang setelah dibeli ✓</span>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: 40 }}></th>
                <th>Bahan Baku</th>
                <th>Total Qty Dibutuhkan</th>
                <th>Satuan</th>
                <th>Estimasi Biaya</th>
                <th>Dipakai Untuk</th>
                <th>% Biaya</th>
              </tr>
            </thead>
            <tbody>
              {[...aggregated].sort((a, b) => b.totalCost - a.totalCost).map((ing, i) => {
                const pct = ((ing.totalCost / totalCost) * 100).toFixed(1);
                const isDone = checked[i];
                return (
                  <tr key={i} style={{ opacity: isDone ? 0.45 : 1, transition: "opacity 0.2s" }}>
                    <td>
                      <div onClick={() => setChecked((c) => ({ ...c, [i]: !c[i] }))}
                        style={{ width: 22, height: 22, borderRadius: 6, border: `2px solid ${isDone ? theme.primary : theme.border}`, background: isDone ? theme.primary : "white", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}>
                        {isDone && <Icon name="check" size={12} color="white" />}
                      </div>
                    </td>
                    <td style={{ fontWeight: 600, textDecoration: isDone ? "line-through" : "none" }}>{ing.name}</td>
                    <td>
                      <span style={{ fontWeight: 700, fontSize: 15, color: theme.primary }}>{ing.totalQty.toFixed(2)}</span>
                    </td>
                    <td><span className="chip">{ing.unit}</span></td>
                    <td style={{ fontWeight: 700, color: theme.accent }}>{formatRupiah(ing.totalCost)}</td>
                    <td style={{ maxWidth: 200 }}>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                        {ing.products.map((pn, j) => <span key={j} className="tag" style={{ fontSize: 11 }}>{pn}</span>)}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 60, height: 6, background: theme.border, borderRadius: 3, overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${pct}%`, background: theme.accent, borderRadius: 3 }} />
                        </div>
                        <span style={{ fontSize: 12, color: theme.gray }}>{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={4} style={{ padding: "14px", background: theme.grayLight, fontWeight: 700, fontSize: 14 }}>Total</td>
                <td style={{ padding: "14px", background: theme.grayLight, fontWeight: 800, fontSize: 16, color: theme.primary }}>{formatRupiah(totalCost)}</td>
                <td colSpan={2} style={{ background: theme.grayLight }} />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Per produk breakdown */}
      <div style={{ marginTop: 24 }}>
        <div className="section-title" style={{ marginBottom: 14 }}>Rincian per Produk</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
          {products.map((p) => {
            const weekForecast = forecastMap[p.id];
            const cost = p.ingredients.reduce((a, b) => a + b.qtyPerServing * b.unitPrice * weekForecast, 0);
            return (
              <div key={p.id} className="card" style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div>
                    <span className="tag">{p.category}</span>
                    <div style={{ fontWeight: 700, fontSize: 14, marginTop: 5 }}>{p.name}</div>
                    <div style={{ fontSize: 13, color: theme.gray, marginTop: 2 }}>Forecast: <b style={{ color: theme.primary }}>{weekForecast} porsi</b> / {planDays} hari</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 11, color: theme.gray }}>Est. Biaya</div>
                    <div style={{ fontWeight: 800, color: theme.accent, fontSize: 15 }}>{formatRupiah(cost)}</div>
                  </div>
                </div>
                {p.ingredients.map((ing, i) => {
                  const qty = (ing.qtyPerServing * weekForecast).toFixed(2);
                  const ingCost = ing.qtyPerServing * ing.unitPrice * weekForecast;
                  return (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, padding: "5px 0", borderBottom: i < p.ingredients.length - 1 ? `1px solid ${theme.border}` : "none" }}>
                      <span style={{ color: theme.gray }}>{ing.name}</span>
                      <span style={{ fontWeight: 600 }}>{qty} {ing.unit}</span>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
