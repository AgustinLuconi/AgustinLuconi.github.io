import { PROJECTS, UI } from "../data";
import { routeHref, useT } from "../context";
import { Glitch, Reveal } from "../components/ui";

const Dots = ({ size = "size-2.5" }) => (
  <>
    <span className={`${size} rounded-full bg-[#ff5f56]`} />
    <span className={`${size} rounded-full bg-[#ffbd2e]`} />
    <span className={`${size} rounded-full bg-[#27c93f]`} />
  </>
);

const Label = ({ children, className = "text-(--hue)" }) => (
  <div className={`mb-5 font-mono text-[13px] ${className}`}>{children}</div>
);

export default function ProjectPage({ id }) {
  const t = useT();
  const p = PROJECTS.find((x) => x.id === id) || PROJECTS[0];
  const nextP = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];

  return (
    <div className="animate-fade-up px-4 pt-8 pb-20 sm:px-6 lg:px-12" style={{ "--hue": p.hue, "--clr": p.color }}>
      <a href={routeHref({ page: "work" })} className="mb-8 inline-block font-mono text-xs text-muted no-underline">
        <span className="text-green">cd</span> ../work
      </a>

      <Reveal>
        <div className="mb-3 font-mono text-xs text-muted">{`// project.${p.num} · ${p.year} · ${t(p.category)}`}</div>
        <h1 className="m-0 font-mono text-4xl leading-none font-extrabold tracking-[-0.04em] break-words sm:text-6xl lg:text-[88px]">
          <span className="font-normal text-muted">{"> "}</span>
          <Glitch text={p.title} />
        </h1>
        <p className="mt-6 max-w-205 text-base leading-normal text-muted sm:text-xl">{t(p.summary)}</p>
      </Reveal>

      <Reveal delay={80} className="mt-8 flex flex-wrap gap-2.5">
        {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-primary bg-(--hue)"><span>↗</span> {t(UI.viewCode)}</a>}
        {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn-ghost"><span className="text-(--hue)">▶</span> {t(UI.liveDemo)}</a>}
        {p.privateNote && <p className="m-0 self-center font-mono text-xs text-muted">{t(p.privateNote)}</p>}
      </Reveal>

      {p.embed ? (
        <Reveal delay={120} className="mt-8">
          <Label>{`// ${t(UI.interactiveDemo).toLowerCase()}`}</Label>
          <LiveEmbed project={p} />
        </Reveal>
      ) : (
        p.shots?.desktop && (
          <Reveal delay={120} className="mt-8">
            <RealPreview project={p} />
          </Reveal>
        )
      )}

      <Reveal delay={160} className="mt-12">
        <Label>{`// ${t(UI.stats).toLowerCase()}`}</Label>
        <div className="grid grid-cols-2 border border-line bg-bg2 lg:grid-cols-4">
          {p.stats.map((s, i) => (
            <div key={i} className={`border-line px-4 py-5 sm:px-5 sm:py-6 lg:border-l lg:first:border-l-0 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""}`}>
              <div className="mb-1.5 font-mono text-[11px] tracking-[1.5px] text-muted uppercase">{s.k}</div>
              <div className="font-mono text-3xl font-bold tracking-[-0.02em] break-words text-(--hue) sm:text-4xl">{s.v}</div>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <Reveal delay={80} className="border border-line bg-bg2 p-6 sm:p-7">
          <div className="mb-3 font-mono text-[13px] text-red">{`// ${t(UI.problem).toLowerCase()}`}</div>
          <p className="m-0 text-base leading-normal sm:text-lg">{t(p.problem)}</p>
        </Reveal>
        <Reveal delay={140} className="border border-(--hue)/35 bg-bg2 p-6 sm:p-7">
          <div className="mb-3 font-mono text-[13px] text-(--hue)">{`// ${t(UI.solution).toLowerCase()}`}</div>
          <p className="m-0 text-base leading-normal sm:text-lg">{t(p.solution)}</p>
        </Reveal>
      </div>

      <Reveal delay={80} className="mt-16">
        <Label>{`// ${t(UI.highlights).toLowerCase()}`}</Label>
        <div className="grid gap-4 md:grid-cols-2">
          {t(p.highlights).map((h, i) => (
            <div key={i} className="flex gap-4 border border-line bg-bg2 p-5 sm:p-6">
              <span className="min-w-6 font-mono text-xs text-(--hue)">0{i + 1}</span>
              <div>
                <div className="mb-1 font-mono text-[17px] font-bold">{h.t}</div>
                <div className="text-[13px] leading-normal text-muted">{h.d}</div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {p.shots && (
        <Reveal delay={80} className="mt-16">
          <Label>// screenshots</Label>
          {p.shots.gallery && (
            <div className="no-scrollbar -mx-4 mb-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:pb-0">
              {p.shots.gallery.map((g) => (
                <figure key={g.src} className="m-0 w-[85%] shrink-0 snap-center md:w-auto">
                  <div className="overflow-hidden border border-line bg-bg2">
                    <img src={shotSrc(g.src)} alt={t(g)} loading="lazy" className="block aspect-8/5 w-full object-cover object-top" />
                  </div>
                  <figcaption className="mt-2 text-[13px] leading-normal text-muted">{t(g)}</figcaption>
                </figure>
              ))}
            </div>
          )}
          {p.shots.phone && (
            <>
              <div className="mb-3 mt-10 font-mono text-xs uppercase tracking-widest text-muted">{`// ${t(UI.phoneView)}`}</div>
              <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6">
                {p.shots.phone.map((g) => (
                  <figure key={g.src} className="m-0 w-[55%] shrink-0 snap-start sm:w-auto">
                    <div className="overflow-hidden border border-line bg-bg2">
                      <img src={shotSrc(g.src)} alt={t(g)} loading="lazy" className="block aspect-390/844 w-full object-cover object-top" />
                    </div>
                    <figcaption className="mt-2 text-center font-mono text-xs text-muted">{t(g)}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}
          {p.shots.mobile && <Shot project={p} kind="mobile" className="aspect-390/844 w-full max-w-xs" />}
        </Reveal>
      )}

      <Reveal delay={80} className="mt-16">
        <Label>{`// ${t(UI.stack).toLowerCase()}`}</Label>
        <div className="flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <span key={s} className="border border-(--hue)/25 bg-bg2 px-3.5 py-2.5 font-mono text-sm font-medium text-fg">{s}</span>
          ))}
        </div>
      </Reveal>

      <Reveal delay={80} className="mt-12">
        <div className="border border-line bg-bg2">
          {[["year", p.year], ["role", t(p.role)], ["type", t(p.category)], ["stack_size", `${p.stack.length} techs`], ["status", p.status || "shipped"]].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[110px_1fr] gap-3 border-b border-line px-4 py-3.5 font-mono text-[13px] last:border-b-0 sm:grid-cols-[200px_1fr] sm:px-5 sm:text-sm">
              <span className="text-(--hue)">.{k}</span>
              <span className="min-w-0 break-words">{v}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={80} className="mt-16 border-t border-line pt-10">
        <div className="mb-1.5 font-mono text-xs text-muted">{`// ${t(UI.next).toLowerCase()}_project`}</div>
        <a
          href={routeHref({ page: "project", id: nextP.id })}
          className="inline-block font-mono text-2xl font-bold tracking-[-0.04em] break-words text-(--hue) no-underline sm:text-4xl lg:text-5xl"
          style={{ "--hue": nextP.hue }}
        >
          {nextP.title} →
        </a>
      </Reveal>
    </div>
  );
}

const shotSrc = (path) => `${import.meta.env.BASE_URL}${path}`;

/** Captura real de la app (public/shots) */
function Shot({ project: p, kind, className = "" }) {
  return (
    <div className={`relative overflow-hidden border border-line bg-bg2 ${className}`}>
      <img
        src={shotSrc(p.shots[kind])}
        alt={`${p.title} — ${kind}`}
        loading="lazy"
        className="absolute inset-0 size-full object-cover object-top"
      />
    </div>
  );
}

/** Demo real incrustada (iframe) dentro de un marco de navegador */
function LiveEmbed({ project: p }) {
  const t = useT();
  const { url, minWidth } = p.embed;
  const host = (p.demo || url).replace(/^https?:\/\//, "").replace(/\/$/, "");
  // En pantallas más angostas que `minWidth` la demo no es usable: se ofrece abrirla aparte.
  const showFrom = minWidth ? "lg" : null;
  return (
    <div className="overflow-hidden border border-line2 bg-bg2">
      <div className="flex items-center gap-3 border-b border-line bg-bg3 px-4 py-2.5 font-mono text-xs">
        <Dots />
        <span className="ml-2 truncate text-muted">{host}</span>
        <a href={p.demo || url} target="_blank" rel="noopener noreferrer" className="ml-auto whitespace-nowrap text-[10px] text-(--hue) no-underline">
          {t({ es: "abrir en pestaña nueva ↗", en: "open in new tab ↗" })}
        </a>
      </div>
      {showFrom && (
        <div className="p-6 text-sm leading-relaxed text-muted lg:hidden">
          {t({
            es: "Esta demo está pensada para pantallas de escritorio. Abrila en una pestaña nueva o desde una computadora.",
            en: "This demo is designed for desktop screens. Open it in a new tab or from a computer.",
          })}
          <div className="mt-4">
            <a href={p.demo || url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <span className="text-(--hue)">▶</span> {t(UI.liveDemo)}
            </a>
          </div>
        </div>
      )}
      <iframe
        src={url}
        title={`${p.title} — ${t(UI.interactiveDemo)}`}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-downloads allow-popups"
        className={`${showFrom ? "hidden lg:block" : "block"} h-160 w-full border-0 bg-white md:h-180`}
      />
      {p.demoNote && (
        <div className="border-t border-line bg-bg3 px-4 py-3 text-xs leading-relaxed text-muted">{t(p.demoNote)}</div>
      )}
    </div>
  );
}

/** Vista previa con la captura real dentro de un marco de navegador */
function RealPreview({ project: p }) {
  const host = p.demo ? p.demo.replace(/^https?:\/\//, "").replace(/\/$/, "") : `${p.id}.app`;
  return (
    <div className="overflow-hidden border border-line2 bg-bg2">
      <div className="flex items-center gap-3 border-b border-line bg-bg3 px-4 py-2.5 font-mono text-xs">
        <Dots />
        <span className="ml-2 truncate text-muted">{host}</span>
        <span className="ml-auto text-[10px] whitespace-nowrap text-green">● LIVE</span>
      </div>
      <img src={shotSrc(p.shots.desktop)} alt={`${p.title} — vista principal`} className="block w-full" />
      <div className="flex justify-between gap-3 border-t border-line bg-bg3 px-4 py-2.5 font-mono text-[11px] text-muted">
        <span>captura real de la app en producción</span>
        {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-(--hue) no-underline">try it live →</a>}
      </div>
    </div>
  );
}
