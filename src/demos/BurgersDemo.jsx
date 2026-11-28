import { useState } from "react";

// Demo simulada con datos de ejemplo. Reproduce el flujo de la app real:
// dashboard, punto de venta con medios de pago (efectivo, transferencia,
// MercadoPago), catálogo de productos, historial de ventas, inventario,
// costeo de recetas, clientes y ajustes de tema.
// En pantallas chicas se ve como app mobile (navegación inferior); desde
// `lg` pasa a un layout de escritorio con barra lateral y columnas.

const ORANGE = "#ee6c2b";
const money = (n) => `$ ${Math.round(n).toLocaleString("es-AR")}`;

const INGREDIENTS = [
  { id: "pan", name: "Pan de hamburguesa", unit: "un", cost: 300, stock: 40 },
  { id: "carne", name: "Medallón de carne", unit: "un", cost: 1200, stock: 30 },
  { id: "queso", name: "Feta de cheddar", unit: "un", cost: 250, stock: 60 },
  { id: "papas", name: "Papas", unit: "kg", cost: 1500, stock: 8 },
  { id: "gaseosa", name: "Gaseosa lata", unit: "un", cost: 900, stock: 24 },
  { id: "helado", name: "Helado (porción)", unit: "un", cost: 700, stock: 20 },
];

const PRODUCTS = [
  { id: "cheese", name: "Cheeseburger", cat: "Burgers", price: 6500, recipe: { pan: 1, carne: 1, queso: 2 } },
  { id: "doble", name: "Doble burger", cat: "Burgers", price: 8500, recipe: { pan: 1, carne: 2, queso: 3 } },
  { id: "papas", name: "Papas fritas", cat: "Sides", price: 3000, recipe: { papas: 0.25 } },
  { id: "gaseosa", name: "Gaseosa", cat: "Beverages", price: 2000, recipe: { gaseosa: 1 } },
  { id: "helado", name: "Helado", cat: "Desserts", price: 2500, recipe: { helado: 1 } },
];

const CATS = ["Burgers", "Sides", "Beverages", "Desserts"];
const PAYMENTS = ["Efectivo", "Transferencia", "MercadoPago"];
const WEEK = [
  ["Lun", 58000],
  ["Mar", 71000],
  ["Mié", 49000],
  ["Jue", 83000],
  ["Vie", 112000],
  ["Sáb", 134000],
];

const MAIN = [
  ["inicio", "Inicio", "🏠"],
  ["menu", "Menú", "📖"],
  ["venta", "Venta", "🛒"],
  ["ventas", "Ventas", "📈"],
  ["stock", "Stock", "📦"],
];
const MORE = [
  ["recetas", "Recetas", "🧮"],
  ["clientes", "Clientes", "👥"],
  ["perfil", "Perfil", "⚙️"],
];

const initial = () => ({
  products: PRODUCTS,
  stock: Object.fromEntries(INGREDIENTS.map((i) => [i.id, i.stock])),
  sales: [],
  clients: [
    { id: 1, name: "Lucía Fernández", phone: "261 555-0101" },
    { id: 2, name: "Martín Gómez", phone: "261 555-0102" },
  ],
});

export default function BurgersDemo() {
  const [st, setSt] = useState(initial);
  const [tab, setTab] = useState("inicio");
  const [cart, setCart] = useState({});
  const [pay, setPay] = useState("Efectivo");
  const [clientId, setClientId] = useState(0);
  const [done, setDone] = useState(null);
  const [dark, setDark] = useState(false);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Todos");
  const [np, setNp] = useState({ name: "", price: "", cat: "Burgers" });
  const [nc, setNc] = useState({ name: "", phone: "" });

  const { products } = st;

  // Paleta según el tema de la app simulada
  const T = dark
    ? { app: "bg-slate-900 text-slate-100", card: "bg-slate-800", sub: "text-slate-400", faint: "text-slate-500", line: "border-slate-700", soft: "bg-slate-700 text-slate-200", input: "border-slate-600 bg-slate-900 text-slate-100", nav: "bg-slate-800 border-slate-700", navOff: "#94a3b8" }
    : { app: "bg-slate-50 text-slate-900", card: "bg-white", sub: "text-slate-500", faint: "text-slate-400", line: "border-slate-200", soft: "bg-slate-100 text-slate-700", input: "border-slate-200 bg-white text-slate-900", nav: "bg-white border-slate-200", navOff: "#94a3b8" };
  const inputCls = `w-full rounded-lg border px-2.5 py-2 font-sans text-[13px] outline-none ${T.input}`;
  const cardCls = `rounded-xl p-2.5 shadow-sm ${T.card}`;
  const labelCls = `mb-2 text-[10px] font-bold tracking-wider uppercase ${T.faint}`;

  const productOf = (pid) => products.find((x) => x.id === pid);
  const need = (items) => {
    const total = {};
    Object.entries(items).forEach(([pid, qty]) => {
      const p = productOf(pid);
      if (!p) return;
      Object.entries(p.recipe).forEach(([iid, r]) => {
        total[iid] = (total[iid] || 0) + r * qty;
      });
    });
    return total;
  };
  const canAdd = (pid) =>
    Object.entries(need({ ...cart, [pid]: (cart[pid] || 0) + 1 })).every(([iid, qty]) => qty <= st.stock[iid] + 1e-9);
  const change = (pid, d) => {
    setDone(null);
    setCart((c) => {
      const qty = Math.max(0, (c[pid] || 0) + d);
      const n = { ...c, [pid]: qty };
      if (qty === 0) delete n[pid];
      return n;
    });
  };
  const lines = Object.entries(cart).map(([pid, qty]) => ({ p: productOf(pid), qty })).filter((l) => l.p);
  const total = lines.reduce((a, l) => a + l.p.price * l.qty, 0);
  const clientName = (id) => st.clients.find((c) => c.id === id)?.name || "Mostrador";

  const checkout = () => {
    if (!lines.length) return;
    const used = need(cart);
    setSt((s) => ({
      ...s,
      stock: Object.fromEntries(Object.entries(s.stock).map(([k, v]) => [k, Math.max(0, +(v - (used[k] || 0)).toFixed(2))])),
      sales: [
        {
          id: s.sales.length + 1,
          total,
          pay,
          client: Number(clientId),
          items: lines.map((l) => `${l.qty}× ${l.p.name}`).join(", "),
          hora: new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" }),
        },
        ...s.sales,
      ],
    }));
    setDone(`Venta registrada: ${money(total)} · ${pay}`);
    setCart({});
  };

  const addProduct = (e) => {
    e.preventDefault();
    const price = Number(np.price);
    if (!np.name.trim() || !(price > 0)) return;
    setSt((s) => ({ ...s, products: [...s.products, { id: `p${Date.now()}`, name: np.name.trim(), cat: np.cat, price, recipe: {} }] }));
    setNp({ name: "", price: "", cat: np.cat });
  };
  const removeProduct = (pid) => {
    setSt((s) => ({ ...s, products: s.products.filter((p) => p.id !== pid) }));
    setCart((c) => {
      const n = { ...c };
      delete n[pid];
      return n;
    });
  };
  const addClient = (e) => {
    e.preventDefault();
    if (!nc.name.trim()) return;
    setSt((s) => ({ ...s, clients: [...s.clients, { id: Date.now(), name: nc.name.trim(), phone: nc.phone.trim() || "—" }] }));
    setNc({ name: "", phone: "" });
  };

  const reset = () => {
    setSt(initial());
    setCart({});
    setDone(null);
    setClientId(0);
    setQ("");
    setCat("Todos");
    setDark(false);
    setTab("inicio");
  };

  const totalVentas = st.sales.reduce((a, s) => a + s.total, 0);
  const cost = (p) => Object.entries(p.recipe).reduce((a, [iid, qty]) => a + INGREDIENTS.find((i) => i.id === iid).cost * qty, 0);
  const bars = [...WEEK, ["Hoy", totalVentas]];
  const maxBar = Math.max(...bars.map((b) => b[1]), 1);
  const isMore = MORE.some(([k]) => k === tab);
  const shown = products.filter((p) => (cat === "Todos" || p.cat === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase()));

  const stepper = (p) => (
    <div className="flex items-center gap-2">
      {cart[p.id] > 0 && (
        <>
          <button aria-label={`Quitar ${p.name}`} onClick={() => change(p.id, -1)} className={`size-7 rounded-full border-0 font-bold ${T.soft}`}>−</button>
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
  );

  const Back = () =>
    isMore ? (
      <button onClick={() => setTab("inicio")} className="mb-3 border-0 bg-transparent p-0 text-xs font-semibold lg:hidden" style={{ color: ORANGE }}>
        ← Volver
      </button>
    ) : null;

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

      <div className="p-4 sm:p-6 lg:p-5">
        <ul className="m-0 mb-5 grid list-none gap-2 p-0 text-[13px] leading-relaxed text-muted lg:grid-cols-3 lg:gap-5">
          <li><span className="font-mono text-(--hue)">01</span> En <b className="text-fg">Menú</b> agregá un producto; en <b className="text-fg">Venta</b> armá el carrito, elegí cliente y medio de pago.</li>
          <li><span className="font-mono text-(--hue)">02</span> Al cobrar, la venta suma en <b className="text-fg">Inicio</b> y <b className="text-fg">Ventas</b>, y se descuentan ingredientes del <b className="text-fg">Stock</b>.</li>
          <li><span className="font-mono text-(--hue)">03</span> En <b className="text-fg">Recetas</b> mirá el costo y margen, y en <b className="text-fg">Perfil</b> cambiá el tema.</li>
        </ul>

        <div className="mx-auto w-full max-w-85 lg:max-w-none">
          <div className="overflow-hidden rounded-[28px] border-[6px] border-[#1c1f26] shadow-[0_12px_50px_rgba(0,0,0,0.5)] lg:rounded-md lg:border lg:border-line2">
            <div className={`flex items-center justify-between px-4 pt-3 pb-2 lg:py-3`} style={{ background: ORANGE }}>
              <span className="text-[15px] font-bold text-white">🍔 MyBurgers</span>
              <span className="text-[11px] font-medium text-white/85">{money(totalVentas)} hoy</span>
            </div>

            <div className={`flex flex-col lg:flex-row ${T.app}`}>
              {/* Navegación lateral (escritorio) */}
              <nav className={`hidden w-52 shrink-0 flex-col gap-1 border-r p-3 lg:flex ${T.nav}`} aria-label="Navegación de la demo">
                {[...MAIN, ...MORE].map(([k, label, icon]) => (
                  <button
                    key={k}
                    onClick={() => setTab(k)}
                    className="flex items-center gap-2.5 rounded-lg border-0 px-3 py-2 text-left text-[13px] font-semibold"
                    style={tab === k ? { background: ORANGE, color: "#fff" } : { background: "transparent", color: T.navOff }}
                  >
                    <span>{icon}</span>
                    {label}
                  </button>
                ))}
              </nav>

              <div className="order-1 h-[480px] min-w-0 flex-1 overflow-y-auto p-3 text-[13px] lg:h-[560px] lg:p-6">
                {tab === "inicio" && (
                  <div className="lg:grid lg:grid-cols-2 lg:gap-6">
                    <div>
                      <div className="mb-3 rounded-xl p-3 text-white" style={{ background: ORANGE }}>
                        <div className="text-[11px] opacity-85">Ventas de hoy</div>
                        <div className="text-2xl font-extrabold">{money(totalVentas)}</div>
                        <div className="text-[11px] opacity-85">{st.sales.length} {st.sales.length === 1 ? "venta" : "ventas"}</div>
                      </div>
                      <div className={`mb-3 ${cardCls}`}>
                        <div className={labelCls}>Rendimiento · últimos 7 días</div>
                        <div className="flex h-24 gap-1.5" role="img" aria-label="Ventas de los últimos 7 días">
                          {bars.map(([l, v]) => (
                            <div key={l} className="flex h-full flex-1 flex-col items-center gap-1">
                              <div className="flex w-full flex-1 items-end">
                                <div className="w-full rounded-t" style={{ height: `${Math.max((v / maxBar) * 100, 3)}%`, background: ORANGE, opacity: l === "Hoy" ? 1 : 0.4 }} />
                              </div>
                              <span className={`text-[9px] ${T.faint}`}>{l}</span>
                            </div>
                          ))}
                        </div>
                        <div className={`mt-1 text-[10px] ${T.faint}`}>Días anteriores de ejemplo; “Hoy” suma tus ventas.</div>
                      </div>
                    </div>
                    <div>
                      <div className={labelCls}>Acciones rápidas</div>
                      <div className="mb-3 grid grid-cols-3 gap-2">
                        {[["venta", "🛒", "Nueva venta"], ["recetas", "🧮", "Recetas"], ["clientes", "👥", "Clientes"]].map(([k, i, l]) => (
                          <button key={k} onClick={() => setTab(k)} className={`rounded-xl border-0 py-2.5 text-[11px] font-semibold shadow-sm ${T.card}`}>
                            <div className="text-lg">{i}</div>
                            {l}
                          </button>
                        ))}
                      </div>
                      <div className={labelCls}>Ventas recientes</div>
                      {st.sales.length === 0 ? (
                        <p className={`text-xs ${T.sub}`}>Todavía no hay ventas. Cobrá una desde “Venta”.</p>
                      ) : (
                        st.sales.slice(0, 3).map((s) => (
                          <div key={s.id} className={`mb-1.5 ${cardCls}`}>
                            <div className="flex justify-between font-semibold"><span>{money(s.total)}</span><span className={`text-xs font-normal ${T.sub}`}>{s.hora}</span></div>
                            <div className={`text-xs ${T.sub}`}>{s.items}</div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                {tab === "menu" && (
                  <div>
                    <input className={`${inputCls} mb-2`} placeholder="Buscar producto…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar producto" />
                    <div className="mb-3 flex flex-wrap gap-1.5">
                      {["Todos", ...CATS].map((c) => (
                        <button
                          key={c}
                          onClick={() => setCat(c)}
                          className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
                          style={cat === c ? { background: ORANGE, borderColor: ORANGE, color: "#fff" } : { background: "transparent", borderColor: dark ? "#475569" : "#e2e8f0", color: dark ? "#cbd5e1" : "#475569" }}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                    <div className="grid gap-1.5 lg:grid-cols-2 lg:gap-2">
                      {shown.length === 0 && <p className={`text-xs ${T.sub}`}>Sin resultados.</p>}
                      {shown.map((p) => (
                        <div key={p.id} className={`flex items-center justify-between ${cardCls}`}>
                          <div>
                            <div className="font-semibold">{p.name}</div>
                            <div className={`text-xs ${T.sub}`}>{p.cat} · {money(p.price)}</div>
                          </div>
                          <button aria-label={`Eliminar ${p.name}`} onClick={() => removeProduct(p.id)} className={`size-7 rounded-full border-0 text-xs ${T.soft}`}>🗑</button>
                        </div>
                      ))}
                    </div>
                    <form onSubmit={addProduct} className={`mt-3 grid gap-2 lg:grid-cols-[1fr_110px_130px_auto] ${cardCls}`}>
                      <input className={inputCls} placeholder="Nuevo producto" value={np.name} onChange={(e) => setNp({ ...np, name: e.target.value })} aria-label="Nombre del producto" />
                      <input className={inputCls} type="number" min="0" placeholder="Precio" value={np.price} onChange={(e) => setNp({ ...np, price: e.target.value })} aria-label="Precio del producto" />
                      <select className={inputCls} value={np.cat} onChange={(e) => setNp({ ...np, cat: e.target.value })} aria-label="Categoría del producto">
                        {CATS.map((c) => <option key={c}>{c}</option>)}
                      </select>
                      <button type="submit" className="rounded-lg border-0 px-3 py-2 font-bold text-white" style={{ background: ORANGE }}>Agregar</button>
                    </form>
                  </div>
                )}

                {tab === "venta" && (
                  <div className="lg:grid lg:grid-cols-[1fr_300px] lg:gap-6">
                    <div>
                      {CATS.map((c) => {
                        const list = products.filter((p) => p.cat === c);
                        if (!list.length) return null;
                        return (
                          <div key={c} className="mb-3">
                            <div className={labelCls}>{c}</div>
                            <div className="grid gap-1.5 xl:grid-cols-2">
                              {list.map((p) => (
                                <div key={p.id} className={`flex items-center justify-between ${cardCls}`}>
                                  <div>
                                    <div className="font-semibold">{p.name}</div>
                                    <div className={`text-xs ${T.sub}`}>{money(p.price)}</div>
                                  </div>
                                  {stepper(p)}
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className={`mt-2 h-fit rounded-xl p-3 shadow-sm lg:sticky lg:top-0 lg:mt-0 ${T.card}`}>
                      <div className={labelCls}>Resumen</div>
                      {lines.length === 0 ? (
                        <p className={`mt-0 mb-3 text-xs ${T.sub}`}>El carrito está vacío.</p>
                      ) : (
                        <div className="mb-3">
                          {lines.map((l) => (
                            <div key={l.p.id} className="flex justify-between py-0.5 text-xs">
                              <span>{l.qty}× {l.p.name}</span>
                              <span className={T.sub}>{money(l.p.price * l.qty)}</span>
                            </div>
                          ))}
                        </div>
                      )}
                      <div className={labelCls}>Cliente</div>
                      <select className={`${inputCls} mb-3`} value={clientId} onChange={(e) => setClientId(Number(e.target.value))} aria-label="Cliente">
                        <option value={0}>Mostrador</option>
                        {st.clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                      <div className={labelCls}>Pago</div>
                      <div className="mb-3 flex flex-wrap gap-1.5">
                        {PAYMENTS.map((m) => (
                          <button
                            key={m}
                            onClick={() => setPay(m)}
                            className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
                            style={pay === m ? { background: ORANGE, borderColor: ORANGE, color: "#fff" } : { background: "transparent", borderColor: dark ? "#475569" : "#e2e8f0", color: dark ? "#cbd5e1" : "#475569" }}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                      <button onClick={checkout} disabled={!lines.length} className="w-full rounded-xl border-0 py-2.5 text-sm font-bold text-white disabled:opacity-35" style={{ background: ORANGE }}>
                        Cobrar {money(total)}
                      </button>
                      {done && <div className="mt-2 text-center text-xs font-medium text-emerald-500" role="status">{done}</div>}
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
                      <p className={`text-center text-xs ${T.sub}`}>Todavía no hay ventas. Cobrá una desde “Venta”.</p>
                    ) : (
                      <div className="grid gap-1.5 lg:grid-cols-2 lg:gap-2">
                        {st.sales.map((s) => (
                          <div key={s.id} className={cardCls}>
                            <div className="flex justify-between font-semibold">
                              <span>{money(s.total)}</span>
                              <span className={`text-xs font-normal ${T.sub}`}>{s.hora} · {s.pay}</span>
                            </div>
                            <div className={`text-xs ${T.sub}`}>{s.items}</div>
                            <div className={`text-[11px] ${T.faint}`}>Cliente: {clientName(s.client)}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {tab === "stock" && (
                  <div>
                    <div className={labelCls}>Ingredientes</div>
                    <div className="grid gap-1.5 lg:grid-cols-2 lg:gap-2">
                      {INGREDIENTS.map((i) => {
                        const left = st.stock[i.id];
                        const low = left <= i.stock * 0.2;
                        return (
                          <div key={i.id} className={`flex items-center justify-between ${cardCls}`}>
                            <div>
                              <div className="font-semibold">{i.name}</div>
                              <div className={`text-xs ${T.sub}`}>{money(i.cost)} / {i.unit}</div>
                            </div>
                            <div className={`font-bold ${low ? "text-red-500" : ""}`}>
                              {left} {i.unit}
                              {low && <span className="ml-1 text-[10px] font-semibold">¡bajo!</span>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {tab === "recetas" && (
                  <div>
                    <Back />
                    <div className={labelCls}>Costeo de recetas</div>
                    <div className="grid gap-1.5 lg:grid-cols-2 lg:gap-2">
                      {products.map((p) => {
                        const hasRecipe = Object.keys(p.recipe).length > 0;
                        const c = cost(p);
                        const margin = ((p.price - c) / p.price) * 100;
                        return (
                          <div key={p.id} className={cardCls}>
                            <div className="flex justify-between font-semibold">
                              <span>{p.name}</span>
                              {hasRecipe && <span style={{ color: ORANGE }}>{Math.round(margin)}% margen</span>}
                            </div>
                            {hasRecipe ? (
                              <>
                                <div className={`text-xs ${T.sub}`}>Costo {money(c)} · Precio {money(p.price)}</div>
                                <div className={`mt-1 text-[11px] ${T.faint}`}>
                                  {Object.entries(p.recipe).map(([iid, qty]) => `${qty} ${INGREDIENTS.find((i) => i.id === iid).name.toLowerCase()}`).join(" · ")}
                                </div>
                              </>
                            ) : (
                              <div className={`text-xs ${T.sub}`}>Sin receta cargada · Precio {money(p.price)}</div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {tab === "clientes" && (
                  <div>
                    <Back />
                    <div className={labelCls}>Clientes</div>
                    <div className="grid gap-1.5 lg:grid-cols-2 lg:gap-2">
                      {st.clients.map((c) => {
                        const mine = st.sales.filter((s) => s.client === c.id);
                        return (
                          <div key={c.id} className={`flex items-center justify-between ${cardCls}`}>
                            <div>
                              <div className="font-semibold">{c.name}</div>
                              <div className={`text-xs ${T.sub}`}>{c.phone}</div>
                            </div>
                            <div className={`text-right text-xs ${T.sub}`}>
                              {mine.length} {mine.length === 1 ? "compra" : "compras"}
                              <div className="font-semibold" style={{ color: ORANGE }}>{money(mine.reduce((a, s) => a + s.total, 0))}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <form onSubmit={addClient} className={`mt-3 grid gap-2 lg:grid-cols-[1fr_1fr_auto] ${cardCls}`}>
                      <input className={inputCls} placeholder="Nombre" value={nc.name} onChange={(e) => setNc({ ...nc, name: e.target.value })} aria-label="Nombre del cliente" />
                      <input className={inputCls} placeholder="Teléfono" value={nc.phone} onChange={(e) => setNc({ ...nc, phone: e.target.value })} aria-label="Teléfono del cliente" />
                      <button type="submit" className="rounded-lg border-0 px-3 py-2 font-bold text-white" style={{ background: ORANGE }}>Agregar</button>
                    </form>
                  </div>
                )}

                {tab === "perfil" && (
                  <div className="max-w-md">
                    <Back />
                    <div className={labelCls}>Ajustes</div>
                    <div className={`mb-2 ${cardCls}`}>
                      <div className="mb-2 font-semibold">Tema</div>
                      <div className="flex gap-2">
                        {[["Claro", false], ["Oscuro", true]].map(([l, v]) => (
                          <button
                            key={l}
                            onClick={() => setDark(v)}
                            className="flex-1 rounded-lg border px-3 py-2 text-xs font-semibold"
                            style={dark === v ? { background: ORANGE, borderColor: ORANGE, color: "#fff" } : { background: "transparent", borderColor: dark ? "#475569" : "#e2e8f0", color: dark ? "#cbd5e1" : "#475569" }}
                          >
                            {l}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className={`mb-2 flex justify-between ${cardCls}`}><span className="font-semibold">Moneda</span><span className={T.sub}>ARS ($)</span></div>
                    <div className={`flex justify-between ${cardCls}`}><span className="font-semibold">Idioma</span><span className={T.sub}>Español</span></div>
                  </div>
                )}
              </div>

              {/* Navegación inferior (mobile) */}
              <nav className={`order-2 grid grid-cols-5 border-t lg:hidden ${T.nav}`} aria-label="Navegación de la demo">
                {MAIN.map(([k, label, icon]) => (
                  <button
                    key={k}
                    onClick={() => setTab(k)}
                    className="border-0 bg-transparent py-2 text-center text-[10px] font-semibold"
                    style={{ color: tab === k ? ORANGE : T.navOff }}
                  >
                    <div className="text-base">{icon}</div>
                    {label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-bg3 px-4 py-2.5 font-mono text-[11px] text-muted">
        <span>demo simulada con datos de ejemplo — el código de la app es privado</span>
        <button onClick={reset} className="border-0 bg-transparent p-0 font-mono text-[11px] text-(--hue)">↻ reiniciar demo</button>
      </div>
    </div>
  );
}
