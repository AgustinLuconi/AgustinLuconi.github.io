import { useState } from "react";

// Demo simulada con datos de ejemplo. Reproduce las reglas del sistema real:
// cada operación genera 2 movimientos (débito/crédito), el costo promedio
// ponderado (PPP) se actualiza en las compras, el arqueo ajusta diferencias
// y el cierre de caja bloquea el día.

const CURRENCIES = ["USD", "EUR", "BRL"];
const RATES = {
  USD: { Compra: 1480, Venta: 1520 },
  EUR: { Compra: 1600, Venta: 1660 },
  BRL: { Compra: 255, Venta: 275 },
};

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
const fmt = (n, d = 2) =>
  Number(n).toLocaleString("es-AR", { minimumFractionDigits: d, maximumFractionDigits: d });

const initial = () => ({
  bal: { ARS: 5000000, USD: 3000, EUR: 1200, BRL: 10000 },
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
  ["movimientos", "Movimientos"],
  ["arqueo", "Arqueo y cierre"],
];

const field = "w-full border border-line bg-bg px-3 py-2 font-mono text-sm text-fg outline-none focus:border-(--hue)";

export default function CasaCambioDemo() {
  const [st, setSt] = useState(initial);
  const [tab, setTab] = useState("posicion");
  const [op, setOp] = useState({ tipo: "Compra", cur: "USD", monto: "", tc: RATES.USD.Compra });
  const [msg, setMsg] = useState(null);
  const [counted, setCounted] = useState({});

  const log = (s, text) => [`${new Date().toLocaleTimeString("es-AR")} · ${text}`, ...s.audit].slice(0, 8);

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
    if (op.tipo === "Compra" && st.bal.ARS < ars) return setMsg({ ok: false, t: "Saldo insuficiente en Caja ARS." });
    if (op.tipo === "Venta" && st.bal[op.cur] < monto) return setMsg({ ok: false, t: `Saldo insuficiente en Caja ${op.cur}.` });

    setSt((s) => {
      const bal = { ...s.bal };
      const ppp = { ...s.ppp };
      let profit = s.profit;
      let legs;
      if (op.tipo === "Compra") {
        ppp[op.cur] = round2((bal[op.cur] * ppp[op.cur] + ars) / (bal[op.cur] + monto));
        bal[op.cur] = round2(bal[op.cur] + monto);
        bal.ARS = round2(bal.ARS - ars);
        legs = [
          { cuenta: `Caja ${op.cur}`, dc: "D", cur: op.cur, monto },
          { cuenta: "Caja ARS", dc: "C", cur: "ARS", monto: ars },
        ];
      } else {
        profit = round2(profit + (tc - ppp[op.cur]) * monto);
        bal[op.cur] = round2(bal[op.cur] - monto);
        bal.ARS = round2(bal.ARS + ars);
        legs = [
          { cuenta: "Caja ARS", dc: "D", cur: "ARS", monto: ars },
          { cuenta: `Caja ${op.cur}`, dc: "C", cur: op.cur, monto },
        ];
      }
      const mov = { id: s.seq, tipo: op.tipo, cur: op.cur, monto, tc, legs };
      return {
        ...s,
        bal,
        ppp,
        profit,
        seq: s.seq + 1,
        movs: [mov, ...s.movs],
        audit: log(s, `#${s.seq} ${op.tipo} ${fmt(monto)} ${op.cur} @ ${fmt(tc)} · usuario demo`),
      };
    });
    setMsg({ ok: true, t: `Operación registrada: ${op.tipo} de ${fmt(monto)} ${op.cur} por $ ${fmt(ars)}.` });
    setOp((o) => ({ ...o, monto: "" }));
  };

  const countedOf = (c) => (counted[c] === undefined || counted[c] === "" ? st.bal[c] : Number(counted[c]));

  const closeDay = () => {
    setSt((s) => {
      const bal = { ...s.bal };
      const movs = [...s.movs];
      let seq = s.seq;
      let audit = s.audit;
      ["ARS", ...CURRENCIES].forEach((c) => {
        const diff = round2(countedOf(c) - s.bal[c]);
        if (diff !== 0) {
          const dc = diff > 0 ? "D" : "C";
          movs.unshift({
            id: seq,
            tipo: "Ajuste de arqueo",
            cur: c,
            monto: Math.abs(diff),
            tc: null,
            legs: [{ cuenta: `Caja ${c}`, dc, cur: c, monto: Math.abs(diff) }],
          });
          bal[c] = countedOf(c);
          audit = [`${new Date().toLocaleTimeString("es-AR")} · #${seq} Ajuste de arqueo ${c} ${fmt(diff)}`, ...audit];
          seq += 1;
        }
      });
      audit = [`${new Date().toLocaleTimeString("es-AR")} · Cierre de caja · usuario demo`, ...audit].slice(0, 8);
      return { ...s, bal, movs, seq, audit, closed: true };
    });
    setMsg(null);
  };

  const reset = () => {
    setSt(initial());
    setCounted({});
    setMsg(null);
    setOp({ tipo: "Compra", cur: "USD", monto: "", tc: RATES.USD.Compra });
    setTab("posicion");
  };

  const totalArs = round2(
    st.bal.ARS + CURRENCIES.reduce((a, c) => a + st.bal[c] * RATES[c].Compra, 0),
  );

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

      <div className="grid md:grid-cols-[200px_1fr]">
        <nav className="flex gap-1 overflow-x-auto border-b border-line bg-bg p-2 md:flex-col md:border-r md:border-b-0 md:p-3" aria-label="Demo">
          {TABS.map(([k, label]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`border-0 border-l-2 px-3 py-2 text-left font-mono text-xs whitespace-nowrap ${
                tab === k ? "border-(--hue) bg-(--hue)/13 text-(--hue)" : "border-transparent bg-transparent text-muted"
              }`}
            >
              {label}
            </button>
          ))}
          <div className="mt-auto hidden pt-4 font-mono text-[10px] leading-relaxed text-muted md:block">
            Estado del día:{" "}
            <span className={st.closed ? "text-red" : "text-green"}>{st.closed ? "CERRADO" : "ABIERTO"}</span>
          </div>
        </nav>

        <div className="min-h-96 min-w-0 p-4 sm:p-5">
          {tab === "posicion" && (
            <div>
              <div className="mb-3 font-mono text-[11px] text-muted">// posición por moneda</div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse font-mono text-xs">
                  <thead>
                    <tr className="border-b border-line text-left text-[10px] tracking-[1px] text-muted uppercase">
                      <th className="py-2 pr-3 font-normal">Moneda</th>
                      <th className="py-2 pr-3 text-right font-normal">Saldo</th>
                      <th className="py-2 text-right font-normal">PPP (ARS)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-line">
                      <td className="py-2.5 pr-3">ARS</td>
                      <td className="py-2.5 pr-3 text-right text-(--hue)">$ {fmt(st.bal.ARS)}</td>
                      <td className="py-2.5 text-right text-muted">—</td>
                    </tr>
                    {CURRENCIES.map((c) => (
                      <tr key={c} className="border-b border-line">
                        <td className="py-2.5 pr-3">{c}</td>
                        <td className="py-2.5 pr-3 text-right text-(--hue)">{fmt(st.bal[c])}</td>
                        <td className="py-2.5 text-right">{fmt(st.ppp[c])}</td>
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
                Probá registrar una compra y una venta en “Nueva operación”: el PPP se recalcula con cada compra y la
                ganancia sale de vender por encima de ese costo.
              </p>
            </div>
          )}

          {tab === "operacion" && (
            <form onSubmit={submit} className="max-w-md">
              <div className="mb-3 font-mono text-[11px] text-muted">// compra / venta de divisas</div>
              <div className="mb-3 flex gap-2">
                {["Compra", "Venta"].map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setOpField({ tipo: t })}
                    className={`flex-1 border px-3 py-2 font-mono text-xs ${
                      op.tipo === t ? "border-(--hue) bg-(--hue)/13 text-(--hue)" : "border-line bg-transparent text-muted"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="mb-3 grid grid-cols-3 gap-2">
                {CURRENCIES.map((c) => (
                  <button
                    type="button"
                    key={c}
                    onClick={() => setOpField({ cur: c })}
                    className={`border px-3 py-2 font-mono text-xs ${
                      op.cur === c ? "border-(--hue) bg-(--hue)/13 text-(--hue)" : "border-line bg-transparent text-muted"
                    }`}
                  >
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
              <button
                type="submit"
                disabled={st.closed}
                className="border-0 bg-(--hue) px-4 py-2.5 font-mono text-[13px] font-semibold text-bg disabled:cursor-not-allowed disabled:opacity-40"
              >
                Registrar operación
              </button>
              {st.closed && <span className="ml-3 font-mono text-xs text-red">día cerrado</span>}
              {msg && (
                <div className={`mt-4 font-mono text-xs ${msg.ok ? "text-green" : "text-red"}`} role="status">
                  {msg.t}
                </div>
              )}
            </form>
          )}

          {tab === "movimientos" && (
            <div>
              <div className="mb-3 font-mono text-[11px] text-muted">// movimientos (doble entrada)</div>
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

          {tab === "arqueo" && (
            <div className="max-w-lg">
              <div className="mb-3 font-mono text-[11px] text-muted">// arqueo y cierre de caja</div>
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
                    {["ARS", ...CURRENCIES].map((c) => {
                      const diff = round2(countedOf(c) - st.bal[c]);
                      return (
                        <tr key={c} className="border-b border-line">
                          <td className="py-2 pr-3">{c}</td>
                          <td className="py-2 pr-3 text-right">{fmt(st.bal[c])}</td>
                          <td className="py-2 pr-3">
                            <input
                              className={`${field} min-w-24 py-1.5`}
                              type="number"
                              step="any"
                              disabled={st.closed}
                              placeholder={String(st.bal[c])}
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
              <button
                onClick={closeDay}
                disabled={st.closed}
                className="border-0 bg-(--hue) px-4 py-2.5 font-mono text-[13px] font-semibold text-bg disabled:cursor-not-allowed disabled:opacity-40"
              >
                {st.closed ? "Día cerrado" : "Cerrar caja"}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-bg3 px-4 py-2.5 font-mono text-[11px] text-muted">
        <span>demo simulada con datos de ejemplo — el código del sistema es privado</span>
        <button onClick={reset} className="border-0 bg-transparent p-0 font-mono text-[11px] text-(--hue)">
          ↻ reiniciar demo
        </button>
      </div>
    </div>
  );
}
