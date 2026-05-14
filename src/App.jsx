import { useState, useEffect } from "react";

// ============================================================
// DATA
// ============================================================
const INITIAL_PRODUCTS = [
  { id: 1, name: "تيشيرت قطن", sku: "TSH-001", category: "ملابس", price: 299, cost: 120, stock: 145, platform: "Shopify", status: "active" },
  { id: 2, name: "كوتشي رياضي", sku: "SHO-002", category: "أحذية", price: 850, cost: 400, stock: 32, platform: "WooCommerce", status: "active" },
  { id: 3, name: "شنطة جلد", sku: "BAG-003", category: "إكسسوار", price: 1200, cost: 550, stock: 8, platform: "Zammit", status: "low" },
  { id: 4, name: "ساعة كلاسيك", sku: "WAT-004", category: "إكسسوار", price: 2500, cost: 1100, stock: 0, platform: "Shopify", status: "out" },
  { id: 5, name: "عطر رجالي", sku: "PRF-005", category: "عناية", price: 650, cost: 280, stock: 67, platform: "WooCommerce", status: "active" },
];

const INITIAL_ORDERS = [
  { id: "#ORD-1041", customer: "أحمد محمد", platform: "Shopify", total: 1149, status: "delivered", date: "2026-05-13", items: 3, city: "القاهرة" },
  { id: "#ORD-1042", customer: "سارة علي", platform: "WooCommerce", total: 850, status: "shipped", date: "2026-05-13", items: 1, city: "الإسكندرية" },
  { id: "#ORD-1043", customer: "محمود حسن", platform: "Zammit", total: 2500, status: "processing", date: "2026-05-14", items: 1, city: "الجيزة" },
  { id: "#ORD-1044", customer: "نورا سعد", platform: "Shopify", total: 649, status: "pending", date: "2026-05-14", items: 2, city: "أسيوط" },
  { id: "#ORD-1045", customer: "كريم طه", platform: "WooCommerce", total: 1500, status: "cancelled", date: "2026-05-12", items: 2, city: "المنصورة" },
  { id: "#ORD-1046", customer: "هبة رضا", platform: "Zammit", total: 299, status: "delivered", date: "2026-05-11", items: 1, city: "طنطا" },
];

const INITIAL_CUSTOMERS = [
  { id: 1, name: "أحمد محمد", email: "ahmed@email.com", phone: "01001234567", orders: 12, total: 8450, city: "القاهرة", segment: "VIP", lastOrder: "2026-05-13" },
  { id: 2, name: "سارة علي", email: "sara@email.com", phone: "01112345678", orders: 5, total: 3200, city: "الإسكندرية", segment: "Regular", lastOrder: "2026-05-13" },
  { id: 3, name: "محمود حسن", email: "mahmoud@email.com", phone: "01223456789", orders: 8, total: 6100, city: "الجيزة", segment: "VIP", lastOrder: "2026-05-14" },
  { id: 4, name: "نورا سعد", email: "nora@email.com", phone: "01534567890", orders: 2, total: 950, city: "أسيوط", segment: "New", lastOrder: "2026-05-14" },
  { id: 5, name: "كريم طه", email: "karim@email.com", phone: "01045678901", orders: 15, total: 12300, city: "المنصورة", segment: "VIP", lastOrder: "2026-05-12" },
];

const INITIAL_EMPLOYEES = [
  { id: 1, name: "مي أحمد", role: "مدير المخزون", dept: "المخزون", salary: 8000, status: "active", startDate: "2023-01-15", attendance: 96 },
  { id: 2, name: "عمر خالد", role: "مشرف الشحن", dept: "اللوجستيات", salary: 6500, status: "active", startDate: "2023-06-01", attendance: 92 },
  { id: 3, name: "ريم سامي", role: "خدمة عملاء", dept: "العملاء", salary: 5500, status: "active", startDate: "2024-02-10", attendance: 98 },
  { id: 4, name: "تامر فاروق", role: "محاسب", dept: "المالية", salary: 9000, status: "active", startDate: "2022-11-20", attendance: 94 },
  { id: 5, name: "دينا حسام", role: "مدير تسويق", dept: "التسويق", salary: 10000, status: "leave", startDate: "2022-05-05", attendance: 88 },
];

const SALES_DATA = [
  { month: "ديسمبر", revenue: 42000, orders: 89 },
  { month: "يناير", revenue: 38000, orders: 76 },
  { month: "فبراير", revenue: 51000, orders: 102 },
  { month: "مارس", revenue: 47000, orders: 94 },
  { month: "أبريل", revenue: 63000, orders: 128 },
  { month: "مايو", revenue: 55000, orders: 112 },
];

// ============================================================
// ICONS
// ============================================================
const Icon = ({ name, size = 18 }) => {
  const icons = {
    dashboard: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
    inventory: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>,
    orders: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>,
    customers: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    finance: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    hr: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>,
    reports: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
    bell: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
    up: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="18 15 12 9 6 15"/></svg>,
    down: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    settings: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93A10 10 0 1 0 4.93 19.07 10 10 0 0 0 19.07 4.93Z"/></svg>,
    truck: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
    warning: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  };
  return icons[name] || null;
};

// ============================================================
// HELPERS
// ============================================================
const fmt = (n) => n?.toLocaleString("ar-EG") + " ج.م";
const statusColor = (s) => ({
  delivered: { bg: "#d1fae5", color: "#065f46", label: "تم التسليم" },
  shipped: { bg: "#dbeafe", color: "#1e40af", label: "في الشحن" },
  processing: { bg: "#fef9c3", color: "#854d0e", label: "جاري التجهيز" },
  pending: { bg: "#f3f4f6", color: "#374151", label: "قيد الانتظار" },
  cancelled: { bg: "#fee2e2", color: "#991b1b", label: "ملغي" },
  active: { bg: "#d1fae5", color: "#065f46", label: "نشط" },
  low: { bg: "#fef9c3", color: "#854d0e", label: "مخزون منخفض" },
  out: { bg: "#fee2e2", color: "#991b1b", label: "نفذ المخزون" },
  leave: { bg: "#fef9c3", color: "#854d0e", label: "إجازة" },
  VIP: { bg: "#ede9fe", color: "#5b21b6", label: "VIP" },
  Regular: { bg: "#dbeafe", color: "#1e40af", label: "عميل دائم" },
  New: { bg: "#d1fae5", color: "#065f46", label: "جديد" },
})[s] || { bg: "#f3f4f6", color: "#374151", label: s };

// ============================================================
// MINI BAR CHART
// ============================================================
function MiniBarChart({ data }) {
  const max = Math.max(...data.map(d => d.revenue));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 80, padding: "8px 0" }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{
            width: "100%", borderRadius: "4px 4px 0 0",
            height: `${(d.revenue / max) * 60}px`,
            background: i === data.length - 1 ? "linear-gradient(180deg,#6366f1,#8b5cf6)" : "#e0e7ff",
            transition: "height 0.5s ease"
          }} />
          <span style={{ fontSize: 9, color: "#94a3b8", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>{d.month}</span>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// DASHBOARD
// ============================================================
function Dashboard() {
  const kpis = [
    { label: "إيرادات مايو", value: "55,000 ج.م", change: "+12%", up: true, sub: "112 طلب", color: "#6366f1" },
    { label: "طلبات اليوم", value: "18 طلب", change: "+5%", up: true, sub: "4 بلاتفورمات", color: "#10b981" },
    { label: "المخزون المنخفض", value: "3 منتجات", change: "تنبيه", up: false, sub: "تحتاج إعادة طلب", color: "#f59e0b" },
    { label: "إجمالي العملاء", value: "1,248", change: "+8%", up: true, sub: "منذ بداية الشهر", color: "#8b5cf6" },
  ];

  const recentOrders = INITIAL_ORDERS.slice(0, 4);
  const lowStock = INITIAL_PRODUCTS.filter(p => p.status !== "active");

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "#1e293b", margin: 0 }}>لوحة التحكم</h2>
        <p style={{ color: "#64748b", marginTop: 4, fontSize: 14 }}>الخميس، 14 مايو 2026</p>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        {kpis.map((k, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 16, padding: "20px 24px", boxShadow: "0 1px 3px rgba(0,0,0,.06)", borderTop: `3px solid ${k.color}` }}>
            <p style={{ color: "#64748b", fontSize: 13, margin: "0 0 8px" }}>{k.label}</p>
            <p style={{ fontSize: 24, fontWeight: 800, color: "#1e293b", margin: "0 0 6px" }}>{k.value}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 12, color: k.up ? "#10b981" : "#f59e0b", fontWeight: 600 }}>{k.change}</span>
              <span style={{ fontSize: 12, color: "#94a3b8" }}>{k.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 24 }}>
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,.06)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#1e293b" }}>الإيرادات الشهرية</h3>
            <span style={{ fontSize: 12, color: "#6366f1", fontWeight: 600 }}>آخر 6 أشهر</span>
          </div>
          <MiniBarChart data={SALES_DATA} />
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, padding: "12px 0", borderTop: "1px solid #f1f5f9" }}>
            {SALES_DATA.slice(-3).map((d, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{(d.revenue / 1000).toFixed(0)}K</p>
                <p style={{ margin: "2px 0 0", fontSize: 11, color: "#94a3b8" }}>{d.month}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,.06)" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#1e293b" }}>المبيعات حسب المنصة</h3>
          {[
            { name: "Shopify", pct: 45, color: "#6366f1", rev: "24,750" },
            { name: "WooCommerce", pct: 32, color: "#10b981", rev: "17,600" },
            { name: "Zammit", pct: 23, color: "#f59e0b", rev: "12,650" },
          ].map((p, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>{p.name}</span>
                <span style={{ fontSize: 12, color: "#64748b" }}>{p.rev} ج.م</span>
              </div>
              <div style={{ background: "#f1f5f9", borderRadius: 99, height: 8 }}>
                <div style={{ width: `${p.pct}%`, height: "100%", background: p.color, borderRadius: 99, transition: "width 1s ease" }} />
              </div>
              <p style={{ margin: "4px 0 0", fontSize: 11, color: "#94a3b8" }}>{p.pct}% من الإجمالي</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16 }}>
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,.06)" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#1e293b" }}>آخر الطلبات</h3>
          {recentOrders.map((o, i) => {
            const s = statusColor(o.status);
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: i < recentOrders.length - 1 ? "1px solid #f1f5f9" : "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "#f0f4ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon name="orders" size={16} />
                  </div>
                  <div>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#1e293b" }}>{o.customer}</p>
                    <p style={{ margin: "2px 0 0", fontSize: 11, color: "#94a3b8" }}>{o.id} · {o.platform}</p>
                  </div>
                </div>
                <div style={{ textAlign: "left" }}>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{o.total.toLocaleString()} ج.م</p>
                  <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 99, background: s.bg, color: s.color }}>{s.label}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,.06)" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#1e293b" }}>تنبيهات المخزون</h3>
          {lowStock.map((p, i) => {
            const s = statusColor(p.status);
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < lowStock.length - 1 ? "1px solid #f1f5f9" : "none" }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name="warning" size={16} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#1e293b" }}>{p.name}</p>
                  <p style={{ margin: "2px 0 0", fontSize: 11, color: "#94a3b8" }}>{p.sku} · {p.stock} قطعة</p>
                </div>
                <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 99, background: s.bg, color: s.color }}>{s.label}</span>
              </div>
            );
          })}
          <div style={{ marginTop: 16, padding: 12, background: "#fef9c3", borderRadius: 10, display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="warning" size={14} />
            <p style={{ margin: 0, fontSize: 12, color: "#92400e" }}>3 منتجات تحتاج إعادة طلب عاجل</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// INVENTORY
// ============================================================
function Inventory() {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [showAdd, setShowAdd] = useState(false);
  const [newP, setNewP] = useState({ name: "", sku: "", category: "", price: "", cost: "", stock: "", platform: "Shopify" });

  const filtered = products.filter(p =>
    p.name.includes(search) || p.sku.includes(search) || p.platform.includes(search)
  );

  const addProduct = () => {
    if (!newP.name || !newP.sku) return;
    const stock = parseInt(newP.stock) || 0;
    const status = stock === 0 ? "out" : stock < 10 ? "low" : "active";
    setProducts([...products, { ...newP, id: Date.now(), price: +newP.price, cost: +newP.cost, stock, status }]);
    setShowAdd(false);
    setNewP({ name: "", sku: "", category: "", price: "", cost: "", stock: "", platform: "Shopify" });
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "#1e293b", margin: 0 }}>المخزون والمنتجات</h2>
        <button onClick={() => setShowAdd(true)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 12, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>
          <Icon name="plus" size={16} /> إضافة منتج
        </button>
      </div>

      {showAdd && (
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 4px 20px rgba(0,0,0,.1)", marginBottom: 24 }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 700, color: "#1e293b" }}>منتج جديد</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
            {[["name","اسم المنتج","text"],["sku","SKU","text"],["category","التصنيف","text"],["price","السعر","number"],["cost","التكلفة","number"],["stock","المخزون","number"]].map(([k, label, type]) => (
              <div key={k}>
                <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>{label}</label>
                <input type={type} value={newP[k]} onChange={e => setNewP({...newP,[k]:e.target.value})}
                  style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 14, boxSizing: "border-box", outline: "none" }} />
              </div>
            ))}
            <div>
              <label style={{ fontSize: 12, color: "#64748b", display: "block", marginBottom: 6 }}>المنصة</label>
              <select value={newP.platform} onChange={e => setNewP({...newP,platform:e.target.value})}
                style={{ width: "100%", padding: "10px 12px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 14, background: "#fff", boxSizing: "border-box" }}>
                {["Shopify","WooCommerce","Zammit"].map(pl => <option key={pl}>{pl}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <button onClick={addProduct} style={{ padding: "10px 24px", background: "#6366f1", color: "#fff", border: "none", borderRadius: 10, cursor: "pointer", fontWeight: 600 }}>حفظ</button>
            <button onClick={() => setShowAdd(false)} style={{ padding: "10px 24px", background: "#f1f5f9", color: "#374151", border: "none", borderRadius: 10, cursor: "pointer" }}>إلغاء</button>
          </div>
        </div>
      )}

      <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 1px 3px rgba(0,0,0,.06)", overflow: "hidden" }}>
        <div style={{ padding: "16px 24px", borderBottom: "1px solid #f1f5f9", display: "flex", gap: 12 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10, background: "#f8fafc", borderRadius: 10, padding: "10px 14px" }}>
            <Icon name="search" size={16} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="ابحث عن منتج..."
              style={{ border: "none", background: "none", outline: "none", fontSize: 14, width: "100%" }} />
          </div>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              {["المنتج","SKU","التصنيف","المنصة","السعر","التكلفة","هامش الربح","المخزون","الحالة"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "right", fontSize: 12, fontWeight: 600, color: "#64748b", whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => {
              const s = statusColor(p.status);
              const margin = (((p.price - p.cost) / p.price) * 100).toFixed(0);
              return (
                <tr key={p.id} style={{ borderBottom: "1px solid #f1f5f9", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                  <td style={{ padding: "14px 16px", fontSize: 14, fontWeight: 600, color: "#1e293b" }}>{p.name}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b", fontFamily: "monospace" }}>{p.sku}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#374151" }}>{p.category}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: 99, background: "#ede9fe", color: "#5b21b6", fontWeight: 600 }}>{p.platform}</span>
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{p.price.toLocaleString()} ج.م</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{p.cost.toLocaleString()} ج.م</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: +margin > 50 ? "#10b981" : +margin > 30 ? "#f59e0b" : "#ef4444" }}>{margin}%</span>
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: p.stock === 0 ? "#ef4444" : p.stock < 10 ? "#f59e0b" : "#1e293b" }}>{p.stock}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: 99, background: s.bg, color: s.color, fontWeight: 600 }}>{s.label}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================
// ORDERS
// ============================================================
function Orders() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = INITIAL_ORDERS.filter(o =>
    (filter === "all" || o.status === filter) &&
    (o.customer.includes(search) || o.id.includes(search))
  );

  const tabs = [
    { key: "all", label: "الكل", count: INITIAL_ORDERS.length },
    { key: "pending", label: "معلق", count: INITIAL_ORDERS.filter(o => o.status === "pending").length },
    { key: "processing", label: "جاري", count: INITIAL_ORDERS.filter(o => o.status === "processing").length },
    { key: "shipped", label: "شحن", count: INITIAL_ORDERS.filter(o => o.status === "shipped").length },
    { key: "delivered", label: "تسليم", count: INITIAL_ORDERS.filter(o => o.status === "delivered").length },
    { key: "cancelled", label: "ملغي", count: INITIAL_ORDERS.filter(o => o.status === "cancelled").length },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "#1e293b", margin: 0 }}>الطلبات والشحن</h2>
        <div style={{ display: "flex", gap: 8 }}>
          {["Shopify","WooCommerce","Zammit"].map(pl => (
            <span key={pl} style={{ fontSize: 12, padding: "6px 14px", borderRadius: 99, background: "#f0f4ff", color: "#6366f1", fontWeight: 600 }}>{pl}</span>
          ))}
        </div>
      </div>

      <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 1px 3px rgba(0,0,0,.06)", overflow: "hidden" }}>
        <div style={{ padding: "16px 24px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 4 }}>
            {tabs.map(t => (
              <button key={t.key} onClick={() => setFilter(t.key)}
                style={{ padding: "8px 16px", borderRadius: 99, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
                  background: filter === t.key ? "#6366f1" : "#f1f5f9",
                  color: filter === t.key ? "#fff" : "#64748b" }}>
                {t.label} <span style={{ marginRight: 4, opacity: 0.7 }}>({t.count})</span>
              </button>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#f8fafc", borderRadius: 10, padding: "8px 14px", width: 200 }}>
            <Icon name="search" size={16} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="بحث..."
              style={{ border: "none", background: "none", outline: "none", fontSize: 14, width: "100%" }} />
          </div>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              {["رقم الطلب","العميل","المدينة","المنصة","المبلغ","العناصر","التاريخ","الحالة","إجراء"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "right", fontSize: 12, fontWeight: 600, color: "#64748b" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((o, i) => {
              const s = statusColor(o.status);
              return (
                <tr key={o.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: "#6366f1", fontFamily: "monospace" }}>{o.id}</td>
                  <td style={{ padding: "14px 16px", fontSize: 14, fontWeight: 600, color: "#1e293b" }}>{o.customer}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{o.city}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: 99, background: "#ede9fe", color: "#5b21b6", fontWeight: 600 }}>{o.platform}</span>
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{o.total.toLocaleString()} ج.م</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{o.items} قطع</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{o.date}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ fontSize: 12, padding: "4px 12px", borderRadius: 99, background: s.bg, color: s.color, fontWeight: 600 }}>{s.label}</span>
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <button style={{ padding: "6px 14px", background: "#f0f4ff", color: "#6366f1", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>تتبع</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================
// CRM
// ============================================================
function CRM() {
  const [search, setSearch] = useState("");
  const filtered = INITIAL_CUSTOMERS.filter(c => c.name.includes(search) || c.email.includes(search));

  const segments = ["VIP","Regular","New"];
  const segCounts = segments.map(s => ({ s, count: INITIAL_CUSTOMERS.filter(c => c.segment === s).length }));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "#1e293b", margin: 0 }}>إدارة العملاء (CRM)</h2>
        <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 12, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>
          <Icon name="plus" size={16} /> عميل جديد
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 24 }}>
        {segCounts.map(({ s, count }) => {
          const st = statusColor(s);
          return (
            <div key={s} style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,.06)", display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: st.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="customers" size={22} />
              </div>
              <div>
                <p style={{ margin: 0, fontSize: 24, fontWeight: 800, color: "#1e293b" }}>{count}</p>
                <p style={{ margin: "2px 0 0", fontSize: 13, color: "#64748b" }}>عملاء {st.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 1px 3px rgba(0,0,0,.06)", overflow: "hidden" }}>
        <div style={{ padding: "16px 24px", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "center", gap: 10, background: "#f8fafc", borderRadius: "16px 16px 0 0" }}>
          <Icon name="search" size={16} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="ابحث بالاسم أو الإيميل..."
            style={{ border: "none", background: "none", outline: "none", fontSize: 14, width: "100%" }} />
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              {["العميل","الإيميل","الهاتف","المدينة","الطلبات","إجمالي الإنفاق","آخر طلب","الشريحة"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "right", fontSize: 12, fontWeight: 600, color: "#64748b" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => {
              const s = statusColor(c.segment);
              return (
                <tr key={c.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 99, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700 }}>
                        {c.name[0]}
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: "#1e293b" }}>{c.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{c.email}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b", fontFamily: "monospace" }}>{c.phone}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#374151" }}>{c.city}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{c.orders}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: "#10b981" }}>{c.total.toLocaleString()} ج.م</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{c.lastOrder}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ fontSize: 12, padding: "4px 12px", borderRadius: 99, background: s.bg, color: s.color, fontWeight: 700 }}>{s.label}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================
// FINANCE
// ============================================================
function Finance() {
  const totalRevenue = INITIAL_ORDERS.filter(o => o.status === "delivered").reduce((a, b) => a + b.total, 0);
  const totalCost = INITIAL_PRODUCTS.reduce((a, b) => a + b.cost * (b.stock * 0.3), 0);
  const profit = totalRevenue * 0.42;

  const transactions = [
    { id: "#TXN-001", type: "إيراد", desc: "مبيعات Shopify - مايو", amount: 24750, date: "2026-05-14", status: "completed" },
    { id: "#TXN-002", type: "إيراد", desc: "مبيعات WooCommerce - مايو", amount: 17600, date: "2026-05-13", status: "completed" },
    { id: "#TXN-003", type: "مصروف", desc: "رواتب الموظفين", amount: -39000, date: "2026-05-10", status: "completed" },
    { id: "#TXN-004", type: "مصروف", desc: "مخزون جديد", amount: -15000, date: "2026-05-08", status: "completed" },
    { id: "#TXN-005", type: "إيراد", desc: "مبيعات Zammit - مايو", amount: 12650, date: "2026-05-07", status: "pending" },
    { id: "#TXN-006", type: "مصروف", desc: "إيجار المستودع", amount: -8000, date: "2026-05-01", status: "completed" },
  ];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "#1e293b", margin: 0 }}>المالية والحسابات</h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "إجمالي الإيرادات", value: "55,000 ج.م", color: "#10b981", bg: "#d1fae5" },
          { label: "إجمالي المصروفات", value: "23,000 ج.م", color: "#ef4444", bg: "#fee2e2" },
          { label: "صافي الربح", value: `${Math.round(profit).toLocaleString()} ج.م`, color: "#6366f1", bg: "#ede9fe" },
          { label: "هامش الربح", value: "42%", color: "#f59e0b", bg: "#fef9c3" },
        ].map((k, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,.06)" }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: k.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
              <Icon name="finance" size={18} />
            </div>
            <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>{k.label}</p>
            <p style={{ margin: "6px 0 0", fontSize: 22, fontWeight: 800, color: k.color }}>{k.value}</p>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 1px 3px rgba(0,0,0,.06)", overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #f1f5f9" }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#1e293b" }}>سجل المعاملات المالية</h3>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              {["رقم المعاملة","النوع","الوصف","المبلغ","التاريخ","الحالة"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "right", fontSize: 12, fontWeight: 600, color: "#64748b" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                <td style={{ padding: "14px 16px", fontSize: 13, fontFamily: "monospace", color: "#6366f1", fontWeight: 700 }}>{t.id}</td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: 99, background: t.type === "إيراد" ? "#d1fae5" : "#fee2e2", color: t.type === "إيراد" ? "#065f46" : "#991b1b", fontWeight: 600 }}>{t.type}</span>
                </td>
                <td style={{ padding: "14px 16px", fontSize: 14, color: "#374151" }}>{t.desc}</td>
                <td style={{ padding: "14px 16px", fontSize: 14, fontWeight: 800, color: t.amount > 0 ? "#10b981" : "#ef4444" }}>
                  {t.amount > 0 ? "+" : ""}{t.amount.toLocaleString()} ج.م
                </td>
                <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{t.date}</td>
                <td style={{ padding: "14px 16px" }}>
                  <span style={{ fontSize: 12, padding: "3px 10px", borderRadius: 99, background: t.status === "completed" ? "#d1fae5" : "#fef9c3", color: t.status === "completed" ? "#065f46" : "#854d0e", fontWeight: 600 }}>
                    {t.status === "completed" ? "مكتمل" : "معلق"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================
// HR
// ============================================================
function HR() {
  const totalSalaries = INITIAL_EMPLOYEES.reduce((a, e) => a + e.salary, 0);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "#1e293b", margin: 0 }}>إدارة الموظفين (HR)</h2>
        <button style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "#fff", border: "none", borderRadius: 12, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>
          <Icon name="plus" size={16} /> موظف جديد
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "إجمالي الموظفين", value: INITIAL_EMPLOYEES.length, sub: "موظف نشط" },
          { label: "إجمالي الرواتب", value: `${totalSalaries.toLocaleString()} ج.م`, sub: "شهرياً" },
          { label: "متوسط الحضور", value: "93.6%", sub: "هذا الشهر" },
          { label: "في إجازة", value: "1", sub: "موظف" },
        ].map((k, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 16, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,.06)" }}>
            <p style={{ margin: "0 0 8px", fontSize: 13, color: "#64748b" }}>{k.label}</p>
            <p style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#1e293b" }}>{k.value}</p>
            <p style={{ margin: "4px 0 0", fontSize: 12, color: "#94a3b8" }}>{k.sub}</p>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 1px 3px rgba(0,0,0,.06)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              {["الموظف","المنصب","القسم","الراتب","الحضور","تاريخ التعيين","الحالة"].map(h => (
                <th key={h} style={{ padding: "12px 16px", textAlign: "right", fontSize: 12, fontWeight: 600, color: "#64748b" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {INITIAL_EMPLOYEES.map((e, i) => {
              const s = statusColor(e.status);
              return (
                <tr key={e.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 99, background: `hsl(${i*60},60%,85%)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: `hsl(${i*60},60%,35%)` }}>
                        {e.name[0]}
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: "#1e293b" }}>{e.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#374151" }}>{e.role}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{e.dept}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700, color: "#1e293b" }}>{e.salary.toLocaleString()} ج.م</td>
                  <td style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ flex: 1, background: "#f1f5f9", borderRadius: 99, height: 6 }}>
                        <div style={{ width: `${e.attendance}%`, height: "100%", background: e.attendance > 95 ? "#10b981" : e.attendance > 90 ? "#f59e0b" : "#ef4444", borderRadius: 99 }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#374151", minWidth: 32 }}>{e.attendance}%</span>
                    </div>
                  </td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#64748b" }}>{e.startDate}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ fontSize: 12, padding: "4px 12px", borderRadius: 99, background: s.bg, color: s.color, fontWeight: 600 }}>{s.label}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================
// REPORTS
// ============================================================
function Reports() {
  const maxRev = Math.max(...SALES_DATA.map(d => d.revenue));
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "#1e293b", margin: 0 }}>التقارير والتحليلات</h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,.06)" }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 700, color: "#1e293b" }}>مقارنة الإيرادات الشهرية</h3>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 140 }}>
            {SALES_DATA.map((d, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 10, color: "#94a3b8", fontWeight: 600 }}>{(d.revenue/1000).toFixed(0)}K</span>
                <div style={{ width: "100%", borderRadius: "6px 6px 0 0", height: `${(d.revenue / maxRev) * 100}px`, background: i === SALES_DATA.length - 1 ? "linear-gradient(180deg,#6366f1,#8b5cf6)" : "#e0e7ff" }} />
                <span style={{ fontSize: 10, color: "#64748b" }}>{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,.06)" }}>
          <h3 style={{ margin: "0 0 20px", fontSize: 15, fontWeight: 700, color: "#1e293b" }}>أداء المنصات</h3>
          {[
            { name: "Shopify", orders: 48, revenue: 24750, growth: "+15%" },
            { name: "WooCommerce", orders: 35, revenue: 17600, growth: "+8%" },
            { name: "Zammit", orders: 29, revenue: 12650, growth: "+22%" },
          ].map((p, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: i < 2 ? "1px solid #f1f5f9" : "none" }}>
              <div>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#1e293b" }}>{p.name}</p>
                <p style={{ margin: "3px 0 0", fontSize: 12, color: "#94a3b8" }}>{p.orders} طلب</p>
              </div>
              <div style={{ textAlign: "left" }}>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: "#1e293b" }}>{p.revenue.toLocaleString()} ج.م</p>
                <p style={{ margin: "3px 0 0", fontSize: 12, color: "#10b981", fontWeight: 600 }}>{p.growth}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {[
          { title: "أكثر المنتجات مبيعاً", items: [["كوتشي رياضي","850 ج.م","34 مبيع"],["تيشيرت قطن","299 ج.م","28 مبيع"],["عطر رجالي","650 ج.م","19 مبيع"]] },
          { title: "أعلى عملاء إنفاقاً", items: [["كريم طه","12,300 ج.م","15 طلب"],["أحمد محمد","8,450 ج.م","12 طلب"],["محمود حسن","6,100 ج.م","8 طلب"]] },
          { title: "أعلى مدن مبيعاً", items: [["القاهرة","41%",""],["الإسكندرية","23%",""],["الجيزة","18%",""]] },
        ].map((card, ci) => (
          <div key={ci} style={{ background: "#fff", borderRadius: 16, padding: 24, boxShadow: "0 1px 3px rgba(0,0,0,.06)" }}>
            <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 700, color: "#1e293b" }}>{card.title}</h3>
            {card.items.map((item, ii) => (
              <div key={ii} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: ii < 2 ? "1px solid #f1f5f9" : "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 99, background: ["#ede9fe","#dbeafe","#d1fae5"][ii], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, color: ["#5b21b6","#1e40af","#065f46"][ii] }}>
                    {ii + 1}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#1e293b" }}>{item[0]}</span>
                </div>
                <div style={{ textAlign: "left" }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#6366f1" }}>{item[1]}</span>
                  {item[2] && <p style={{ margin: "2px 0 0", fontSize: 11, color: "#94a3b8" }}>{item[2]}</p>}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// APP
// ============================================================
const NAV = [
  { key: "dashboard", label: "الرئيسية", icon: "dashboard" },
  { key: "inventory", label: "المخزون", icon: "inventory" },
  { key: "orders", label: "الطلبات", icon: "orders" },
  { key: "customers", label: "العملاء", icon: "customers" },
  { key: "finance", label: "المالية", icon: "finance" },
  { key: "hr", label: "الموظفين", icon: "hr" },
  { key: "reports", label: "التقارير", icon: "reports" },
];

export default function App() {
  const [active, setActive] = useState("dashboard");

  const PAGE = {
    dashboard: <Dashboard />,
    inventory: <Inventory />,
    orders: <Orders />,
    customers: <CRM />,
    finance: <Finance />,
    hr: <HR />,
    reports: <Reports />,
  };

  return (
    <div dir="rtl" style={{ display: "flex", height: "100vh", background: "#f8fafc", fontFamily: "'Cairo', 'Tajawal', sans-serif" }}>
      {/* SIDEBAR */}
      <div style={{ width: 220, background: "linear-gradient(180deg,#1e1b4b 0%,#312e81 100%)", display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="settings" size={18} />
            </div>
            <div>
              <p style={{ margin: 0, color: "#fff", fontWeight: 800, fontSize: 14 }}>ERP نظام</p>
              <p style={{ margin: 0, color: "#a5b4fc", fontSize: 11 }}>شركتي للتجارة</p>
            </div>
          </div>
        </div>

        <nav style={{ flex: 1, padding: "16px 12px" }}>
          {NAV.map(n => (
            <button key={n.key} onClick={() => setActive(n.key)}
              style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "11px 12px", borderRadius: 10, border: "none", cursor: "pointer", marginBottom: 4, textAlign: "right",
                background: active === n.key ? "rgba(99,102,241,.3)" : "transparent",
                color: active === n.key ? "#fff" : "#a5b4fc",
                transition: "all 0.2s" }}>
              <Icon name={n.icon} size={18} />
              <span style={{ fontSize: 14, fontWeight: active === n.key ? 700 : 500 }}>{n.label}</span>
              {active === n.key && <div style={{ marginRight: "auto", width: 4, height: 4, borderRadius: 99, background: "#6366f1" }} />}
            </button>
          ))}
        </nav>

        <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(255,255,255,.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 99, background: "linear-gradient(135deg,#f59e0b,#ef4444)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, fontWeight: 700 }}>م</div>
            <div>
              <p style={{ margin: 0, color: "#fff", fontSize: 13, fontWeight: 600 }}>المدير العام</p>
              <p style={{ margin: 0, color: "#a5b4fc", fontSize: 11 }}>admin@shop.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* TOPBAR */}
        <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#f8fafc", borderRadius: 12, padding: "8px 16px", width: 280 }}>
            <Icon name="search" size={16} />
            <input placeholder="بحث سريع..." style={{ border: "none", background: "none", outline: "none", fontSize: 14, width: "100%", color: "#374151" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ position: "relative", cursor: "pointer" }}>
              <Icon name="bell" size={20} />
              <div style={{ position: "absolute", top: -4, right: -4, width: 14, height: 14, background: "#ef4444", borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 9, color: "#fff", fontWeight: 700 }}>3</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {["Shopify","WooCommerce","Zammit"].map(p => (
                <span key={p} style={{ width: 8, height: 8, borderRadius: 99, background: "#10b981", display: "inline-block" }} title={`${p} متصل`} />
              ))}
              <span style={{ fontSize: 11, color: "#10b981", fontWeight: 600 }}>3 منصات متصلة</span>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div style={{ flex: 1, overflow: "auto", padding: 28 }}>
          {PAGE[active]}
        </div>
      </div>
    </div>
  );
}
