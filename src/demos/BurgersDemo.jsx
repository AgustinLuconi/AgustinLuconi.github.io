import { useState } from "react";

// Demo simulada con datos de ejemplo. Reproduce el flujo de la app real:
// punto de venta con medios de pago (efectivo, transferencia, MercadoPago),
// historial de ventas, inventario de ingredientes y costeo de recetas.

const ORANGE = "#ee6c2b";
const money = (n) => `$ ${Math.round(n).toLocaleString("es-AR")}`;

const INGREDIENTS = [
  { id: "pan", name: "Pan de hamburguesa", unit: "un", cost: 300, stock: 40 },
  { id: "carne", name: "Medallón de carne", unit: "un", cost: 1200, stock: 30 },
  { id: "queso", name: "Feta de cheddar", unit: "un", cost: 250, stock: 60 },
  { id: "papas", name: "Papas", unit: "kg", cost: 1500, stock: 8 },
  { id: "gaseosa", name: "Gaseosa lata", unit: "un", cost: 900, stock: 24 },
];

const PRODUCTS = [
  { id: "cheese", name: "Cheeseburger", cat: "Burgers", price: 6500, recipe: { pan: 1, carne: 1, queso: 2 } },
  { id: "doble", name: "Doble burger", cat: "Burgers", price: 8500, recipe: { pan: 1, carne: 2, queso: 3 } },
  { id: "papas", name: "Papas fritas", cat: "Sides", price: 3000, recipe: { papas: 0.25 } },
  { id: "gaseosa", name: "Gaseosa", cat: "Beverages", price: 2000, recipe: { gaseosa: 1 } },
];

const PAYMENTS = ["Efectivo", "Transferencia", "MercadoPago"];
const TABS = [
  ["venta", "Venta", "🛒"],
  ["ventas", "Ventas", "📈"],
  ["stock", "Stock", "📦"],
  ["recetas", "Recetas", "🧮"],
];

const initial = () => ({
  stock: Object.fromEntries(INGREDIENTS.map((i) => [i.id, i.stock])),
  sales: [],
});

export default function BurgersDemo() {
  const [st, setSt] = useState(initial);
  const [tab, setTab] = useState("venta");
  const [cart, setCart] = useState({});
  const [pay, setPay] = useState("Efectivo");
  const [done, setDone] = useState(null);

  const need = (items) => {
    const total = {};
    Object.entries(items).forEach(([pid, q]) => {
      const p = PRODUCTS.find((x) => x.id === pid);
      Object.entries(p.recipe).forEach(([iid, r]) => {
        total[iid] = (total[iid] || 0) + r * q;
      });
    });
    return total;
  };
  const canAdd = (pid) => {
    const next = need({ ...cart, [pid]: (cart[pid] || 0) + 1 });
    return Object.entries(next).every(([iid, q]) => q <= st.stock[iid] + 1e-9);
  };
  const change = (pid, d) => {
    setDone(null);
    setCart((c) => {
      const q = Math.max(0, (c[pid] || 0) + d);
      const n = { ...c, [pid]: q };
      if (q === 0) delete n[pid];
      return n;
    });
  };
  const lines = Object.entries(cart).map(([pid, q]) => ({ p: PRODUCTS.find((x) => x.id === pid), q }));
  const total = lines.reduce((a, l) => a + l.p.price * l.q, 0);

  const checkout = () => {
    if (!lines.length) return;
    const used = need(cart);
    setSt((s) => ({
      stock: Object.fromEntries(Object.entries(s.stock).map(([k, v]) => [k, Math.max(0, +(v - (used[k] || 0)).toFixed(2))])),
      sales: [
        { id: s.sales.length + 1, total, pay, items: lines.map((l) => `${l.q}× ${l.p.name}`).join(", "), hora: new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" }) },
        ...s.sales,
      ],
    }));
    setDone(`Venta registrada: ${money(total)} · ${pay}`);
    setCart({});
  };

  const reset = () => {
    setSt(initial());
    setCart({});
    setDone(null);
    setTab("venta");
  };

  const totalVentas = st.sales.reduce((a, s) => a + s.total, 0);
  const cost = (p) => Object.entries(p.recipe).reduce((a, [iid, q]) => a + INGREDIENTS.find((i) => i.id === iid).cost * q, 0);

  return (
    <div className="border border-line2 bg-bg2" style={{ "--hue": ORANGE }}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line bg-bg3 px-4 py-2.5 font-mono text-xs">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f56]" />
          <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="size-2.5 rounded-full bg-[#27c93f]" />
        </span>
        <span className="truncate text-muted">MyBurgers POS</span>
        <span className="ml-auto whitespace-nowrap text-[10px] text-(--hue)">● DEMO · datos de ejemplo</span>
      </div>

      <div className="grid items-center gap-8 p-4 sm:p-8 md:grid-cols-[1fr_340px]">
        <div className="order-2 md:order-1">
          <div className="mb-3 font-mono text-[11px] text-muted">// probá la app</div>
          <ul className="m-0 grid list-none gap-3 p-0 text-sm leading-relaxed text-muted">
            <li><span className="text-(--hue)">01</span> En <b className="text-fg">Venta</b>, agregá productos al carrito y elegí el medio de pago.</li>
            <li><span className="text-(--hue)">02</span> Confirmá: la venta aparece en <b className="text-fg">Ventas</b> y se descuentan los ingredientes del <b className="text-fg">Stock</b>.</li>
            <li><span className="text-(--hue)">03</span> En <b className="text-fg">Recetas</b> mirá el costo de cada plato y el margen sobre el precio de venta.</li>
          </ul>
          <button onClick={reset} className="mt-5 border-0 bg-transparent p-0 font-mono text-[11px] text-(--hue)">
            ↻ reiniciar demo
          </button>
        </div>

        <div className="order-1 mx-auto w-full max-w-85 md:order-2">
          <div className="overflow-hidden rounded-[28px] border-[6px] border-[#1c1f26] bg-slate-50 text-slate-900 shadow-[0_12px_50px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between px-4 pt-3 pb-2" style={{ background: ORANGE }}>
              <span className="text-[15px] font-bold text-white">🍔 MyBurgers</span>
              <span className="text-[11px] font-medium text-white/85">{money(totalVentas)} hoy</span>
            </div>

            <div className="h-[470px] overflow-y-auto p-3 text-[13px]">
              {tab === "venta" && (
                <div>
                  {["Burgers", "Sides", "Beverages"].map((cat) => (
                    <div key={cat} className="mb-3">
                      <div className="mb-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">{cat}</div>
                      {PRODUCTS.filter((p) => p.cat === cat).map((p) => (
                        <div key={p.id} className="mb-1.5 flex items-center justify-between rounded-xl bg-white p-2.5 shadow-sm">
                          <div>
                            <div className="font-semibold">{p.name}</div>
                            <div className="text-xs text-slate-500">{money(p.price)}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            {cart[p.id] > 0 && (
                              <>
                                <button aria-label={`Quitar ${p.name}`} onClick={() => change(p.id, -1)} className="size-7 rounded-full border-0 bg-slate-100 font-bold text-slate-700">−</button>
                                <span className="w-4 text-center font-semibold">{cart[p.id]}</span>
                              </>
                            )}
                            <button
                              aria-label={`Agregar ${p.name}`}
                              onClick={() => change(p.id, 1)}
                              disabled={!canAdd(p.id)}
                              className="size-7 rounded-full border-0 font-bold text-white disabled:opacity-30"
                              style={{ background: ORANGE }}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}

                  <div className="mt-2 rounded-xl bg-white p-3 shadow-sm">
                    <div className="mb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Pago</div>
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {PAYMENTS.map((m) => (
                        <button
                          key={m}
                          onClick={() => setPay(m)}
                          className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
                          style={pay === m ? { background: ORANGE, borderColor: ORANGE, color: "#fff" } : { background: "#fff", borderColor: "#e2e8f0", color: "#475569" }}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={checkout}
                      disabled={!lines.length}
                      className="w-full rounded-xl border-0 py-2.5 text-sm font-bold text-white disabled:opacity-35"
                      style={{ background: ORANGE }}
                    >
                      Cobrar {money(total)}
                    </button>
                    {done && <div className="mt-2 text-center text-xs font-medium text-emerald-600" role="status">{done}</div>}
                  </div>
                </div>
              )}

              {tab === "ventas" && (
                <div>
                  <div className="mb-3 rounded-xl p-3 text-white" style={{ background: ORANGE }}>
                    <div className="text-[11px] opacity-85">Ventas de hoy</div>
                    <div className="text-2xl font-extrabold">{money(totalVentas)}</div>
                    <div className="text-[11px] opacity-85">{st.sales.length} {st.sales.length === 1 ? "venta" : "ventas"}</div>
                  </div>
                  {st.sales.length === 0 ? (
                    <p className="text-center text-xs text-slate-500">Todavía no hay ventas. Cobrá una desde “Venta”.</p>
                  ) : (
                    st.sales.map((s) => (
                      <div key={s.id} className="mb-1.5 rounded-xl bg-white p-2.5 shadow-sm">
                        <div className="flex justify-between font-semibold">
                          <span>{money(s.total)}</span>
                          <span className="text-xs font-normal text-slate-500">{s.hora} · {s.pay}</span>
                        </div>
                        <div className="text-xs text-slate-500">{s.items}</div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {tab === "stock" && (
                <div>
                  <div className="mb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Ingredientes</div>
                  {INGREDIENTS.map((i) => {
                    const left = st.stock[i.id];
                    const low = left <= i.stock * 0.2;
                    return (
                      <div key={i.id} className="mb-1.5 flex items-center justify-between rounded-xl bg-white p-2.5 shadow-sm">
                        <div>
                          <div className="font-semibold">{i.name}</div>
                          <div className="text-xs text-slate-500">{money(i.cost)} / {i.unit}</div>
                        </div>
                        <div className={`font-bold ${low ? "text-red-500" : "text-slate-800"}`}>
                          {left} {i.unit}
                          {low && <span className="ml-1 text-[10px] font-semibold">¡bajo!</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {tab === "recetas" && (
                <div>
                  <div className="mb-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">Costeo de recetas</div>
                  {PRODUCTS.map((p) => {
                    const c = cost(p);
                    const margin = ((p.price - c) / p.price) * 100;
                    return (
                      <div key={p.id} className="mb-1.5 rounded-xl bg-white p-2.5 shadow-sm">
                        <div className="flex justify-between font-semibold">
                          <span>{p.name}</span>
                          <span style={{ color: ORANGE }}>{Math.round(margin)}% margen</span>
                        </div>
                        <div className="text-xs text-slate-500">
                          Costo {money(c)} · Precio {money(p.price)}
                        </div>
                        <div className="mt-1 text-[11px] text-slate-400">
                          {Object.entries(p.recipe).map(([iid, q]) => `${q} ${INGREDIENTS.find((i) => i.id === iid).name.toLowerCase()}`).join(" · ")}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="grid grid-cols-4 border-t border-slate-200 bg-white">
              {TABS.map(([k, label, icon]) => (
                <button
                  key={k}
                  onClick={() => setTab(k)}
                  className="border-0 bg-transparent py-2 text-center text-[10px] font-semibold"
                  style={{ color: tab === k ? ORANGE : "#94a3b8" }}
                >
                  <div className="text-base">{icon}</div>
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line bg-bg3 px-4 py-2.5 font-mono text-[11px] text-muted">
        demo simulada con datos de ejemplo — el código de la app es privado
      </div>
    </div>
  );
}
