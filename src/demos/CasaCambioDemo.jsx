import { useState } from "react";

// Demo simulada con datos de ejemplo. Reproduce las reglas del sistema real:
// - cada compra/venta genera 2 movimientos (débito/crédito) sobre la caja,
// - el costo promedio ponderado (PPP) se actualiza con cada compra,
// - la operación interbancaria entre cuentas internas usa 4 movimientos que suman cero,
// - el arqueo ajusta diferencias y el cierre de caja bloquea el día,
// - toda modificación queda en el registro de auditoría.

const CURRENCIES = ["USD", "EUR", "BRL"];
const ALL = ["ARS", ...CURRENCIES];
const RATES = {
  USD: { Compra: 1480, Venta: 1520 },
  EUR: { Compra: 1600, Venta: 1660 },
  BRL: { Compra: 255, Venta: 275 },
};
// Volumen diario de ejemplo (ARS) de los días anteriores, para el reporte.
const HISTORY = [
  ["Lun", 3100000],
  ["Mar", 4200000],
  ["Mié", 2800000],
  ["Jue", 5000000],
  ["Vie", 3900000],
];

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
const fmt = (n, d = 2) =>
  Number(n).toLocaleString("es-AR", { minimumFractionDigits: d, maximumFractionDigits: d });
const now = () => new Date().toLocaleTimeString("es-AR");

const initial = () => ({
  accounts: {
    Caja: { ARS: 5000000, USD: 3000, EUR: 1200, BRL: 10000 },
    Banco: { ARS: 2000000, USD: 1000, EUR: 0, BRL: 0 },
  },
  ppp: { USD: 1470, EUR: 1590, BRL: 250 },
  profit: 0,
  closed: false,
  seq: 1,
  movs: [],
  audit: [],
});

const TABS = [
  ["posicion", "Posición diaria"],
  ["operacion", "Nueva operación"],
  ["interbancaria", "Interbancaria"],
  ["cuentas", "Cuentas"],
  ["movimientos", "Movimientos"],
  ["reportes", "Reportes"],
  ["arqueo", "Arqueo y cierre"],
];

const field =
  "w-full border border-line bg-bg px-3 py-2 font-mono text-sm text-fg outline-none focus:border-(--hue)";
const primary =
  "border-0 bg-(--hue) px-4 py-2.5 font-mono text-[13px] font-semibold text-bg disabled:cursor-not-allowed disabled:opacity-40";
const chip = (on) =>
  `border px-3 py-2 font-mono text-xs ${on ? "border-(--hue) bg-(--hue)/13 text-(--hue)" : "border-line bg-transparent text-muted"}`;

const total = (st, c) => Object.values(st.accounts).reduce((a, acc) => a + acc[c], 0);
const pushAudit = (s, text) => [`${now()} · ${text}`, ...s.audit].slice(0, 8);

const Title = ({ children }) => <div className="mb-3 font-mono text-[11px] text-muted">{`// ${children}`}</div>;
const Msg = ({ msg }) =>
  msg ? (
    <div className={`mt-4 font-mono text-xs ${msg.ok ? "text-green" : "text-red"}`} role="status">
      {msg.t}
    </div>
  ) : null;

function Frame({ children, onReset }) {
  return (
    <div className="overflow-hidden border border-line2 bg-bg2" style={{ "--hue": "#ffb86b" }}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line bg-bg3 px-4 py-2.5 font-mono text-xs">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f56]" />
          <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="size-2.5 rounded-full bg-[#27c93f]" />
        </span>
        <span className="truncate text-muted">Sistema Casa de Cambio</span>
        <span className="ml-auto whitespace-nowrap text-[10px] text-(--hue)">● DEMO · datos de ejemplo</span>
      </div>
      {children}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-bg3 px-4 py-2.5 font-mono text-[11px] text-muted">
        <span>demo simulada con datos de ejemplo — el código del sistema es privado</span>
        <button onClick={onReset} className="border-0 bg-transparent p-0 font-mono text-[11px] text-(--hue)">
          ↻ reiniciar demo
        </button>
      </div>
    </div>
  );
}

export default function CasaCambioDemo() {
  const [st, setSt] = useState(initial);
  const [auth, setAuth] = useState(false);
  const [tab, setTab] = useState("posicion");
  const [op, setOp] = useState({ tipo: "Compra", cur: "USD", monto: "", tc: RATES.USD.Compra });
  const [ib, setIb] = useState({ from: "Caja", to: "Banco", a: "USD", ma: "", b: "ARS", mb: "" });
  const [msg, setMsg] = useState(null);
  const [counted, setCounted] = useState({});
  const [detail, setDetail] = useState(null);
  const [newAcc, setNewAcc] = useState("");

  const accNames = Object.keys(st.accounts);
  const caja = st.accounts.Caja;

  const goTab = (k) => {
    setTab(k);
    setMsg(null);
  };

  const setOpField = (patch) => {
    const next = { ...op, ...patch };
    if ("tipo" in patch || "cur" in patch) next.tc = RATES[next.cur][next.tipo];
    setOp(next);
  };

  const submit = (e) => {
    e.preventDefault();
    const monto = Number(op.monto);
    const tc = Number(op.tc);
    if (st.closed) return setMsg({ ok: false, t: "El día está cerrado: no se pueden registrar operaciones." });
    if (!(monto > 0) || !(tc > 0)) return setMsg({ ok: false, t: "Ingresá un monto y un tipo de cambio válidos." });
    const ars = round2(monto * tc);
    if (op.tipo === "Compra" && caja.ARS < ars) return setMsg({ ok: false, t: "Saldo insuficiente en Caja ARS." });
    if (op.tipo === "Venta" && caja[op.cur] < monto) return setMsg({ ok: false, t: `Saldo insuficiente en Caja ${op.cur}.` });

    setSt((s) => {
      const accounts = { ...s.accounts, Caja: { ...s.accounts.Caja } };
      const c = accounts.Caja;
      const ppp = { ...s.ppp };
      let profit = s.profit;
      let legs;
      if (op.tipo === "Compra") {
        ppp[op.cur] = round2((total(s, op.cur) * ppp[op.cur] + ars) / (total(s, op.cur) + monto));
        c[op.cur] = round2(c[op.cur] + monto);
        c.ARS = round2(c.ARS - ars);
        legs = [
          { cuenta: "Caja", dc: "D", cur: op.cur, monto },
          { cuenta: "Caja", dc: "C", cur: "ARS", monto: ars },
        ];
      } else {
        profit = round2(profit + (tc - ppp[op.cur]) * monto);
        c[op.cur] = round2(c[op.cur] - monto);
        c.ARS = round2(c.ARS + ars);
        legs = [
          { cuenta: "Caja", dc: "D", cur: "ARS", monto: ars },
          { cuenta: "Caja", dc: "C", cur: op.cur, monto },
        ];
      }
      const mov = { id: s.seq, tipo: op.tipo, cur: op.cur, monto, tc, ars, legs };
      return {
        ...s,
        accounts,
        ppp,
        profit,
        seq: s.seq + 1,
        movs: [mov, ...s.movs],
        audit: pushAudit(s, `#${s.seq} ${op.tipo} ${fmt(monto)} ${op.cur} @ ${fmt(tc)} · usuario demo`),
      };
    });
    setMsg({ ok: true, t: `Operación registrada: ${op.tipo} de ${fmt(monto)} ${op.cur} por $ ${fmt(ars)}.` });
    setOp((o) => ({ ...o, monto: "" }));
  };

  const submitIb = (e) => {
    e.preventDefault();
    const ma = Number(ib.ma);
    const mb = Number(ib.mb);
    if (st.closed) return setMsg({ ok: false, t: "El día está cerrado: no se pueden registrar operaciones." });
    if (ib.from === ib.to) return setMsg({ ok: false, t: "Elegí dos cuentas distintas." });
    if (ib.a === ib.b) return setMsg({ ok: false, t: "Elegí dos monedas distintas." });
    if (!(ma > 0) || !(mb > 0)) return setMsg({ ok: false, t: "Ingresá los dos montos." });
    if (st.accounts[ib.from][ib.a] < ma) return setMsg({ ok: false, t: `${ib.from} no tiene suficiente ${ib.a}.` });
    if (st.accounts[ib.to][ib.b] < mb) return setMsg({ ok: false, t: `${ib.to} no tiene suficiente ${ib.b}.` });

    setSt((s) => {
      const accounts = { ...s.accounts, [ib.from]: { ...s.accounts[ib.from] }, [ib.to]: { ...s.accounts[ib.to] } };
      accounts[ib.from][ib.a] = round2(accounts[ib.from][ib.a] - ma);
      accounts[ib.to][ib.a] = round2(accounts[ib.to][ib.a] + ma);
      accounts[ib.to][ib.b] = round2(accounts[ib.to][ib.b] - mb);
      accounts[ib.from][ib.b] = round2(accounts[ib.from][ib.b] + mb);
      const legs = [
        { cuenta: ib.from, dc: "C", cur: ib.a, monto: ma },
        { cuenta: ib.to, dc: "D", cur: ib.a, monto: ma },
        { cuenta: ib.to, dc: "C", cur: ib.b, monto: mb },
        { cuenta: ib.from, dc: "D", cur: ib.b, monto: mb },
      ];
      return {
        ...s,
        accounts,
        seq: s.seq + 1,
        movs: [{ id: s.seq, tipo: "Interbancaria", cur: ib.a, monto: ma, tc: null, legs }, ...s.movs],
        audit: pushAudit(s, `#${s.seq} Interbancaria ${ib.from} → ${ib.to} · ${fmt(ma)} ${ib.a} ⇄ ${fmt(mb)} ${ib.b}`),
      };
    });
    setMsg({ ok: true, t: "Interbancaria registrada: 4 movimientos que suman cero por moneda." });
    setIb((o) => ({ ...o, ma: "", mb: "" }));
  };

  const addAccount = (e) => {
    e.preventDefault();
    const name = newAcc.trim();
    if (!name) return setMsg({ ok: false, t: "Ingresá un nombre." });
    if (accNames.some((n) => n.toLowerCase() === name.toLowerCase())) return setMsg({ ok: false, t: "Ya existe una cuenta con ese nombre." });
    setSt((s) => ({
      ...s,
      accounts: { ...s.accounts, [name]: { ARS: 0, USD: 0, EUR: 0, BRL: 0 } },
      audit: pushAudit(s, `Nueva cuenta "${name}"`),
    }));
    setNewAcc("");
    setMsg({ ok: true, t: `Cuenta "${name}" creada.` });
  };

  const countedOf = (c) => (counted[c] === undefined || counted[c] === "" ? caja[c] : Number(counted[c]));

  const closeDay = () => {
    setSt((s) => {
      const accounts = { ...s.accounts, Caja: { ...s.accounts.Caja } };
      const movs = [...s.movs];
      let seq = s.seq;
      let audit = s.audit;
      ALL.forEach((c) => {
        const diff = round2(countedOf(c) - s.accounts.Caja[c]);
        if (diff !== 0) {
          movs.unshift({
            id: seq,
            tipo: "Ajuste de arqueo",
            cur: c,
            monto: Math.abs(diff),
            tc: null,
            legs: [{ cuenta: "Caja", dc: diff > 0 ? "D" : "C", cur: c, monto: Math.abs(diff) }],
          });
          accounts.Caja[c] = countedOf(c);
          audit = [`${now()} · #${seq} Ajuste de arqueo ${c} ${fmt(diff)}`, ...audit];
          seq += 1;
        }
      });
      audit = [`${now()} · Cierre de caja · usuario demo`, ...audit].slice(0, 8);
      return { ...s, accounts, movs, seq, audit, closed: true };
    });
    setMsg(null);
  };

  const reset = () => {
    setSt(initial());
    setCounted({});
    setMsg(null);
    setDetail(null);
    setNewAcc("");
    setOp({ tipo: "Compra", cur: "USD", monto: "", tc: RATES.USD.Compra });
    setIb({ from: "Caja", to: "Banco", a: "USD", ma: "", b: "ARS", mb: "" });
    setTab("posicion");
  };

  const trades = st.movs.filter((m) => m.tipo === "Compra" || m.tipo === "Venta");
  const volToday = trades.reduce((a, m) => a + m.ars, 0);
  const bars = [...HISTORY, ["Hoy", volToday]];
  const maxBar = Math.max(...bars.map((b) => b[1]), 1);
  const totalArs = round2(total(st, "ARS") + CURRENCIES.reduce((a, c) => a + total(st, c) * RATES[c].Compra, 0));

  if (!auth) {
    return (
      <Frame onReset={reset}>
        <div className="grid min-h-96 place-items-center p-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setAuth(true);
            }}
            className="w-full max-w-xs"
          >
            <div className="mb-1 font-mono text-lg font-bold text-(--hue)">Iniciar sesión</div>
            <p className="mt-0 mb-4 text-xs text-muted">Acceso de demostración, no se necesitan credenciales reales.</p>
            <label className="mb-1 block font-mono text-[11px] text-(--hue)">.usuario</label>
            <input className={`${field} mb-3`} value="demo" readOnly aria-label="Usuario" />
            <label className="mb-1 block font-mono text-[11px] text-(--hue)">.contraseña</label>
            <input className={`${field} mb-4`} type="password" value="demo-demo" readOnly aria-label="Contraseña" />
            <button type="submit" className={`${primary} w-full`}>
              Ingresar
            </button>
          </form>
        </div>
      </Frame>
    );
  }

  return (
    <Frame onReset={reset}>
      <div className="grid md:grid-cols-[200px_1fr]">
        <nav className="flex gap-1 overflow-x-auto border-b border-line bg-bg p-2 md:flex-col md:border-r md:border-b-0 md:p-3" aria-label="Demo">
          {TABS.map(([k, label]) => (
            <button
              key={k}
              onClick={() => goTab(k)}
              className={`border-0 border-l-2 px-3 py-2 text-left font-mono text-xs whitespace-nowrap ${
                tab === k ? "border-(--hue) bg-(--hue)/13 text-(--hue)" : "border-transparent bg-transparent text-muted"
              }`}
            >
              {label}
            </button>
          ))}
          <div className="mt-auto hidden pt-4 font-mono text-[10px] leading-relaxed text-muted md:block">
            Día: <span className={st.closed ? "text-red" : "text-green"}>{st.closed ? "CERRADO" : "ABIERTO"}</span>
            <br />
            <button onClick={() => setAuth(false)} className="mt-2 border-0 bg-transparent p-0 font-mono text-[10px] text-muted underline">
              cerrar sesión
            </button>
          </div>
        </nav>

        <div className="min-h-96 min-w-0 p-4 sm:p-5">
          {tab === "posicion" && (
            <div>
              <Title>posición por moneda (todas las cuentas)</Title>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse font-mono text-xs">
                  <thead>
                    <tr className="border-b border-line text-left text-[10px] tracking-[1px] text-muted uppercase">
                      <th className="py-2 pr-3 font-normal">Moneda</th>
                      <th className="py-2 pr-3 text-right font-normal">Saldo total</th>
                      <th className="py-2 text-right font-normal">PPP (ARS)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ALL.map((c) => (
                      <tr key={c} className="border-b border-line">
                        <td className="py-2.5 pr-3">{c}</td>
                        <td className="py-2.5 pr-3 text-right text-(--hue)">{c === "ARS" ? "$ " : ""}{fmt(total(st, c))}</td>
                        <td className="py-2.5 text-right">{c === "ARS" ? <span className="text-muted">—</span> : fmt(st.ppp[c])}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="border border-line bg-bg p-3">
                  <div className="mb-1 font-mono text-[10px] text-muted">Ganancia realizada (ventas vs PPP)</div>
                  <div className={`font-mono text-lg font-bold ${st.profit >= 0 ? "text-green" : "text-red"}`}>$ {fmt(st.profit)}</div>
                </div>
                <div className="border border-line bg-bg p-3">
                  <div className="mb-1 font-mono text-[10px] text-muted">Posición total (a cotización de compra)</div>
                  <div className="font-mono text-lg font-bold text-(--hue)">$ {fmt(totalArs, 0)}</div>
                </div>
              </div>
              <p className="mt-4 mb-0 text-xs leading-relaxed text-muted">
                Registrá una compra y una venta en “Nueva operación”: el PPP se recalcula con cada compra y la ganancia sale
                de vender por encima de ese costo. Después mirá “Movimientos” y “Reportes”.
              </p>
            </div>
          )}

          {tab === "operacion" && (
            <form onSubmit={submit} className="max-w-md">
              <Title>compra / venta de divisas (sobre la Caja)</Title>
              <div className="mb-3 flex gap-2">
                {["Compra", "Venta"].map((t) => (
                  <button type="button" key={t} onClick={() => setOpField({ tipo: t })} className={`${chip(op.tipo === t)} flex-1`}>
                    {t}
                  </button>
                ))}
              </div>
              <div className="mb-3 grid grid-cols-3 gap-2">
                {CURRENCIES.map((c) => (
                  <button type="button" key={c} onClick={() => setOpField({ cur: c })} className={chip(op.cur === c)}>
                    {c}
                  </button>
                ))}
              </div>
              <label className="mb-1 block font-mono text-[11px] text-(--hue)">.monto ({op.cur})</label>
              <input
                className={`${field} mb-3`}
                inputMode="decimal"
                type="number"
                min="0"
                step="any"
                value={op.monto}
                onChange={(e) => setOpField({ monto: e.target.value })}
                placeholder="500"
              />
              <label className="mb-1 block font-mono text-[11px] text-(--hue)">.tipo_de_cambio (ARS)</label>
              <input
                className={`${field} mb-3`}
                inputMode="decimal"
                type="number"
                min="0"
                step="any"
                value={op.tc}
                onChange={(e) => setOpField({ tc: e.target.value })}
              />
              <div className="mb-4 font-mono text-xs text-muted">
                Total ARS: <span className="text-fg">$ {fmt(round2(Number(op.monto || 0) * Number(op.tc || 0)))}</span>
              </div>
              <button type="submit" disabled={st.closed} className={primary}>
                Registrar operación
              </button>
              {st.closed && <span className="ml-3 font-mono text-xs text-red">día cerrado</span>}
              <Msg msg={msg} />
            </form>
          )}

          {tab === "interbancaria" && (
            <form onSubmit={submitIb} className="max-w-lg">
              <Title>interbancaria: cambio entre dos cuentas internas</Title>
              <div className="mb-3 grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-mono text-[11px] text-(--hue)">.origen</label>
                  <select className={field} value={ib.from} onChange={(e) => setIb({ ...ib, from: e.target.value })} aria-label="Cuenta origen">
                    {accNames.map((n) => <option key={n}>{n}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] text-(--hue)">.destino</label>
                  <select className={field} value={ib.to} onChange={(e) => setIb({ ...ib, to: e.target.value })} aria-label="Cuenta destino">
                    {accNames.map((n) => <option key={n}>{n}</option>)}
                  </select>
                </div>
              </div>
              <div className="mb-3 grid grid-cols-[90px_1fr] gap-3">
                <div>
                  <label className="mb-1 block font-mono text-[11px] text-(--hue)">.sale</label>
                  <select className={field} value={ib.a} onChange={(e) => setIb({ ...ib, a: e.target.value })} aria-label="Moneda que sale">
                    {ALL.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] text-(--hue)">.monto</label>
                  <input className={field} type="number" min="0" step="any" value={ib.ma} onChange={(e) => setIb({ ...ib, ma: e.target.value })} placeholder="500" aria-label="Monto que sale" />
                </div>
              </div>
              <div className="mb-4 grid grid-cols-[90px_1fr] gap-3">
                <div>
                  <label className="mb-1 block font-mono text-[11px] text-(--hue)">.entra</label>
                  <select className={field} value={ib.b} onChange={(e) => setIb({ ...ib, b: e.target.value })} aria-label="Moneda que entra">
                    {ALL.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] text-(--hue)">.contravalor</label>
                  <input className={field} type="number" min="0" step="any" value={ib.mb} onChange={(e) => setIb({ ...ib, mb: e.target.value })} placeholder="750000" aria-label="Contravalor" />
                </div>
              </div>
              <button type="submit" disabled={st.closed} className={primary}>
                Registrar interbancaria
              </button>
              <p className="mt-4 mb-0 text-xs leading-relaxed text-muted">
                Genera 4 movimientos: cada moneda sale de una cuenta y entra en la otra, por lo que la suma por moneda es cero.
              </p>
              <Msg msg={msg} />
            </form>
          )}

          {tab === "cuentas" && (
            <div>
              <Title>cuentas internas</Title>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse font-mono text-xs">
                  <thead>
                    <tr className="border-b border-line text-left text-[10px] tracking-[1px] text-muted uppercase">
                      <th className="py-2 pr-3 font-normal">Cuenta</th>
                      {ALL.map((c) => <th key={c} className="py-2 pr-3 text-right font-normal">{c}</th>)}
                      <th className="py-2 font-normal" />
                    </tr>
                  </thead>
                  <tbody>
                    {accNames.map((n) => (
                      <tr key={n} className="border-b border-line">
                        <td className="py-2.5 pr-3">{n}</td>
                        {ALL.map((c) => <td key={c} className="py-2.5 pr-3 text-right">{fmt(st.accounts[n][c], c === "ARS" ? 0 : 2)}</td>)}
                        <td className="py-2.5 text-right">
                          <button onClick={() => setDetail(detail === n ? null : n)} className="border-0 bg-transparent p-0 font-mono text-[11px] text-(--hue)">
                            {detail === n ? "ocultar" : "ver detalle"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {detail && (
                <div className="mt-4 border border-line bg-bg p-3 font-mono text-xs">
                  <div className="mb-2 text-(--hue)">Detalle de movimientos · {detail}</div>
                  {st.movs.filter((m) => m.legs.some((l) => l.cuenta === detail)).length === 0 ? (
                    <div className="text-muted">Esta cuenta todavía no tiene movimientos.</div>
                  ) : (
                    st.movs.map((m) =>
                      m.legs.filter((l) => l.cuenta === detail).map((l, i) => (
                        <div key={`${m.id}-${i}`} className="flex justify-between gap-3 py-0.5 text-muted">
                          <span>#{m.id} {m.tipo}</span>
                          <span className={l.dc === "D" ? "text-green" : "text-red"}>
                            {l.dc === "D" ? "+" : "−"}{fmt(l.monto)} {l.cur}
                          </span>
                        </div>
                      )),
                    )
                  )}
                </div>
              )}
              <form onSubmit={addAccount} className="mt-5 flex max-w-sm gap-2">
                <input className={field} value={newAcc} onChange={(e) => setNewAcc(e.target.value)} placeholder="Nueva cuenta (ej. Banco Nación)" aria-label="Nombre de la nueva cuenta" />
                <button type="submit" className={`${primary} whitespace-nowrap`}>Crear</button>
              </form>
              <Msg msg={msg} />
            </div>
          )}

          {tab === "movimientos" && (
            <div>
              <Title>movimientos (doble entrada)</Title>
              {st.movs.length === 0 ? (
                <p className="m-0 text-sm text-muted">Todavía no hay operaciones. Registrá una en “Nueva operación”.</p>
              ) : (
                <div className="grid gap-2">
                  {st.movs.slice(0, 6).map((m) => (
                    <div key={m.id} className="border border-line bg-bg p-3 font-mono text-xs">
                      <div className="mb-2 flex justify-between gap-3">
                        <span className="text-(--hue)">#{m.id} {m.tipo}</span>
                        <span className="text-muted">{m.tc ? `${fmt(m.monto)} ${m.cur} @ ${fmt(m.tc)}` : `${fmt(m.monto)} ${m.cur}`}</span>
                      </div>
                      {m.legs.map((l, i) => (
                        <div key={i} className="flex justify-between gap-3 text-muted">
                          <span>
                            <span className={l.dc === "D" ? "text-green" : "text-red"}>{l.dc === "D" ? "DEBE " : "HABER"}</span> {l.cuenta}
                          </span>
                          <span className="text-fg">{fmt(l.monto)} {l.cur}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-5 mb-2 font-mono text-[11px] text-muted">// auditoría</div>
              <div className="border border-line bg-bg p-3 font-mono text-[11px] leading-relaxed text-muted">
                {st.audit.length === 0 ? "Sin registros." : st.audit.map((a, i) => <div key={i} className="truncate">{a}</div>)}
              </div>
            </div>
          )}

          {tab === "reportes" && (
            <div>
              <Title>volumen diario operado (ARS)</Title>
              <svg viewBox="0 0 360 150" className="w-full max-w-lg" role="img" aria-label="Volumen diario operado">
                {bars.map(([label, v], i) => {
                  const h = (v / maxBar) * 100;
                  const x = 15 + i * 56;
                  const today = label === "Hoy";
                  return (
                    <g key={label}>
                      <rect x={x} y={120 - h} width="38" height={Math.max(h, 1)} fill="#ffb86b" opacity={today ? 1 : 0.4} />
                      <text x={x + 19} y="138" textAnchor="middle" fontSize="10" fill="#8b93a1" fontFamily="monospace">{label}</text>
                      <text x={x + 19} y={114 - h} textAnchor="middle" fontSize="8" fill="#c5cad3" fontFamily="monospace">{v >= 1e6 ? `${fmt(v / 1e6, 1)}M` : v > 0 ? fmt(v / 1e3, 0) + "k" : "0"}</text>
                    </g>
                  );
                })}
              </svg>
              <p className="mt-1 mb-4 text-[11px] text-muted">Los días anteriores son datos de ejemplo; “Hoy” se actualiza con tus operaciones.</p>
              <div className="overflow-x-auto">
                <table className="w-full max-w-lg border-collapse font-mono text-xs">
                  <thead>
                    <tr className="border-b border-line text-left text-[10px] tracking-[1px] text-muted uppercase">
                      <th className="py-2 pr-3 font-normal">Moneda</th>
                      <th className="py-2 pr-3 text-right font-normal">Compras</th>
                      <th className="py-2 pr-3 text-right font-normal">Ventas</th>
                      <th className="py-2 text-right font-normal">Volumen ARS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CURRENCIES.map((c) => {
                      const ms = trades.filter((m) => m.cur === c);
                      return (
                        <tr key={c} className="border-b border-line">
                          <td className="py-2 pr-3">{c}</td>
                          <td className="py-2 pr-3 text-right">{ms.filter((m) => m.tipo === "Compra").length}</td>
                          <td className="py-2 pr-3 text-right">{ms.filter((m) => m.tipo === "Venta").length}</td>
                          <td className="py-2 text-right text-(--hue)">{fmt(ms.reduce((a, m) => a + m.ars, 0), 0)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 mb-0 font-mono text-xs text-muted">
                Ganancia realizada hoy: <span className={st.profit >= 0 ? "text-green" : "text-red"}>$ {fmt(st.profit)}</span>
              </p>
            </div>
          )}

          {tab === "arqueo" && (
            <div className="max-w-lg">
              <Title>arqueo y cierre de caja (cuenta Caja)</Title>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse font-mono text-xs">
                  <thead>
                    <tr className="border-b border-line text-left text-[10px] tracking-[1px] text-muted uppercase">
                      <th className="py-2 pr-3 font-normal">Moneda</th>
                      <th className="py-2 pr-3 text-right font-normal">Sistema</th>
                      <th className="py-2 pr-3 font-normal">Contado</th>
                      <th className="py-2 text-right font-normal">Diferencia</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ALL.map((c) => {
                      const diff = round2(countedOf(c) - caja[c]);
                      return (
                        <tr key={c} className="border-b border-line">
                          <td className="py-2 pr-3">{c}</td>
                          <td className="py-2 pr-3 text-right">{fmt(caja[c])}</td>
                          <td className="py-2 pr-3">
                            <input
                              className={`${field} min-w-24 py-1.5`}
                              type="number"
                              step="any"
                              disabled={st.closed}
                              placeholder={String(caja[c])}
                              value={counted[c] ?? ""}
                              onChange={(e) => setCounted({ ...counted, [c]: e.target.value })}
                              aria-label={`Contado ${c}`}
                            />
                          </td>
                          <td className={`py-2 text-right ${diff === 0 ? "text-muted" : diff > 0 ? "text-green" : "text-red"}`}>{fmt(diff)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 mb-4 text-xs leading-relaxed text-muted">
                Si el efectivo contado difiere del saldo del sistema, el cierre genera un movimiento de ajuste. Una vez
                cerrado el día, no se puede operar.
              </p>
              <button onClick={closeDay} disabled={st.closed} className={primary}>
                {st.closed ? "Día cerrado" : "Cerrar caja"}
              </button>
            </div>
          )}
        </div>
      </div>
    </Frame>
  );
}
