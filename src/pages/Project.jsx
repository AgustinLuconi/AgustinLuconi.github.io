import { useState } from "react";
import { PROJECTS, UI } from "../data";
import { useRoute, useT } from "../context";
import { Code, Reveal } from "../components/ui";

function sampleCodeForProject(p) {
  return `// ${p.id}/src/lib/core.ts
// Simplified example from the real codebase

import { z } from "zod";
import { prisma } from "./db";

const OperationInput = z.object({
  type: z.enum(["buy", "sell"]),
  currency: z.string().length(3),
  amount: z.number().positive(),
  clientId: z.string().uuid(),
});

export async function createOperation(input: unknown) {
  const data = OperationInput.parse(input);

  return await prisma.$transaction(async (tx) => {
    const rate = await getLiveRate(data.currency);
    const op = await tx.operation.create({
      data: { ...data, rate, total: data.amount * rate }
    });
    await tx.account.update({
      where: { id: data.clientId },
      data: { balance: { increment: op.total } }
    });
    return op;
  });
}`;
}

const Label = ({ children, className = "text-(--hue)" }) => (
  <div className={`mb-5 font-mono text-[13px] ${className}`}>{children}</div>
);

const Dots = ({ size = "size-2.5" }) => (
  <>
    <span className={`${size} rounded-full bg-[#ff5f56]`} />
    <span className={`${size} rounded-full bg-[#ffbd2e]`} />
    <span className={`${size} rounded-full bg-[#27c93f]`} />
  </>
);

export default function ProjectPage({ id }) {
  const { go } = useRoute();
  const t = useT();
  const p = PROJECTS.find((x) => x.id === id) || PROJECTS[0];
  const nextP = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  const [tab, setTab] = useState("preview");
  const real = Boolean(p.shots);
  const activeTab = real ? "preview" : tab;

  return (
    <div className="animate-fade-up px-4 pt-8 pb-20 sm:px-6 lg:px-12" style={{ "--hue": p.hue, "--clr": p.color }}>
      <button onClick={() => go({ page: "work" })} className="mb-8 border-0 bg-transparent font-mono text-xs text-muted">
        <span className="text-green">cd</span> ../work
      </button>

      <Reveal>
        <div className="mb-3 font-mono text-xs text-muted">{`// project.${p.num} · ${p.year} · ${t(p.category)}`}</div>
        <h1 className="m-0 font-mono text-4xl leading-none font-extrabold tracking-[-0.04em] break-words sm:text-6xl lg:text-[88px]">
          <span className="font-normal text-muted">{"> "}</span>
          <span className="glitch-hover" data-text={p.title}>{p.title}</span>
        </h1>
        <p className="mt-6 max-w-205 text-base leading-normal text-muted sm:text-xl">{t(p.summary)}</p>
      </Reveal>

      <Reveal delay={80} className="mt-8 flex flex-wrap gap-2.5">
        {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-primary bg-(--hue)"><span>↗</span> {t(UI.viewCode)}</a>}
        {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn-ghost"><span className="text-(--hue)">▶</span> {t(UI.liveDemo)}</a>}
        {!real && [["preview", "◉", "preview"], ["code", "{}", "code"]].map(([k, icon, label]) => (
          <button key={k} onClick={() => setTab(k)} className={`btn-ghost ${tab === k ? "border-(--hue)" : ""}`}>
            <span className={tab === k ? "text-(--hue)" : "text-muted"}>{icon}</span> {label}
          </button>
        ))}
      </Reveal>

      <Reveal delay={120} className="mt-8">
        {activeTab === "preview" ? (
          real ? <RealPreview project={p} /> : <InteractiveMock project={p} />
        ) : (
          <div className="overflow-hidden border border-line2 bg-bg2">
            <div className="flex items-center gap-3 border-b border-line bg-bg3 px-4 py-2.5 font-mono text-xs">
              <span className="text-muted">{p.id}/</span>
              <span className="text-blue">schema.prisma</span>
            </div>
            <div className="bg-bg2 p-4 sm:p-5"><Code>{sampleCodeForProject(p)}</Code></div>
          </div>
        )}
      </Reveal>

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

      <Reveal delay={80} className="mt-16">
        <Label>// screenshots</Label>
        {real ? (
          <Shot project={p} kind="mobile" className="aspect-390/844 w-full max-w-xs" />
        ) : (
          <>
            <div className="mb-4 grid gap-4 md:grid-cols-[2fr_1fr]">
              <MockShot project={p} kind="dashboard" className="h-64 md:h-95" />
              <MockShot project={p} kind="detail" className="h-64 md:h-95" />
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <MockShot project={p} kind="list" className="h-56 md:h-60" />
              <MockShot project={p} kind="chart" className="h-56 md:h-60" />
              <MockShot project={p} kind="form" className="h-56 md:h-60" />
            </div>
          </>
        )}
      </Reveal>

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
          {[["year", p.year], ["role", t(p.role)], ["type", t(p.category)], ["stack_size", `${p.stack.length} techs`], ["status", "shipped"]].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[110px_1fr] gap-3 border-b border-line px-4 py-3.5 font-mono text-[13px] last:border-b-0 sm:grid-cols-[200px_1fr] sm:px-5 sm:text-sm">
              <span className="text-(--hue)">.{k}</span>
              <span className="min-w-0 break-words">{v}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={80} className="mt-16 border-t border-line pt-10">
        <div className="mb-1.5 font-mono text-xs text-muted">{`// ${t(UI.next).toLowerCase()}_project`}</div>
        <button
          onClick={() => go({ page: "project", id: nextP.id })}
          className="border-0 bg-transparent p-0 text-left font-mono text-2xl font-bold tracking-[-0.04em] break-words text-(--hue) sm:text-4xl lg:text-5xl"
          style={{ "--hue": nextP.hue }}
        >
          {nextP.title} →
        </button>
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

/** Captura estilizada de UI por proyecto */
function MockShot({ project: p, kind, className = "" }) {
  return (
    <div className={`relative overflow-hidden border border-line bg-bg2 ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,color-mix(in_srgb,var(--clr)_25%,transparent)_0%,transparent_60%)]" />
      <div className="grid-lines absolute inset-0 bg-size-[24px_24px]" />

      <div className="absolute inset-x-0 top-0 flex items-center gap-1.5 border-b border-line bg-bg3 px-3 py-2 font-mono text-[10px]">
        <Dots size="size-2" />
        <span className="ml-2.5 truncate text-muted">{p.id}.app / {kind}</span>
      </div>

      <div className="absolute inset-x-3 top-8 bottom-3 flex flex-col gap-1.5">
        {kind === "dashboard" && (
          <>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex h-12.5 flex-1 flex-col justify-center border border-(--hue)/20 bg-(--clr)/13 p-1.5">
                  <div className="mb-1 h-1 w-1/2 bg-muted" />
                  <div className="h-2.5 w-[70%] bg-(--hue) opacity-60" />
                </div>
              ))}
            </div>
            <div className="flex flex-1 items-end gap-1 border border-line2 p-2.5">
              {Array.from({ length: 14 }, (_, i) => (
                <div
                  key={i}
                  className={`flex-1 bg-(--hue) ${i % 3 === 0 ? "opacity-70" : "opacity-45"}`}
                  style={{ height: `${20 + Math.abs(Math.sin(i * 0.7)) * 80}%` }}
                />
              ))}
            </div>
          </>
        )}
        {kind === "detail" && (
          <>
            <div className="h-6 w-3/5 bg-line2" />
            <div className="h-2 w-4/5 bg-muted opacity-30" />
            <div className="h-2 w-[70%] bg-muted opacity-30" />
            <div className="mt-3 flex flex-1 items-center justify-center border border-(--hue)/25 bg-(--clr)/13 font-mono text-[11px] tracking-[1.5px] text-(--hue)">
              [detail_view]
            </div>
          </>
        )}
        {kind === "list" && (
          <div className="flex flex-col gap-1">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className={`flex justify-between px-2 py-1.5 ${i % 2 ? "" : "bg-line"}`}>
                <div className="h-1.5 w-2/5 bg-fg opacity-60" />
                <div className="h-1.5 w-1/5 bg-(--hue) opacity-70" />
              </div>
            ))}
          </div>
        )}
        {kind === "chart" && (
          <div className="relative flex-1 p-2">
            <svg width="100%" height="100%" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden>
              <polyline fill="none" className="stroke-(--hue)" strokeWidth="1.5" points="0,45 10,40 20,30 30,35 40,22 50,28 60,15 70,18 80,8 90,12 100,5" />
              <polyline className="fill-(--hue)/15" stroke="none" points="0,45 10,40 20,30 30,35 40,22 50,28 60,15 70,18 80,8 90,12 100,5 100,60 0,60" />
            </svg>
          </div>
        )}
        {kind === "form" && (
          <>
            <div className="mb-1 h-6 bg-line2" />
            <div className="mb-1 h-6 bg-line2" />
            <div className="flex-1 bg-line" />
            <div className="mt-1.5 h-5.5 w-20 bg-(--hue)" />
          </>
        )}
      </div>

      <div className="absolute right-2.5 bottom-1.5 font-mono text-[9px] text-muted">{p.id}/{kind}.png</div>
    </div>
  );
}

function InteractiveMock({ project: p }) {
  return (
    <div className="overflow-hidden border border-line2 bg-bg2">
      <div className="flex items-center gap-3 border-b border-line bg-bg3 px-4 py-2.5 font-mono text-xs">
        <Dots />
        <span className="ml-2 truncate text-muted">{p.id}.app</span>
        <span className="ml-auto text-[10px] whitespace-nowrap text-green">● LIVE PREVIEW</span>
      </div>
      <div className="relative h-100 bg-bg md:h-120">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,color-mix(in_srgb,var(--clr)_19%,transparent)_0%,transparent_50%)]" />
        <div className="grid-lines absolute inset-0 bg-size-[40px_40px]" />

        <div className="absolute inset-3 grid gap-4 sm:inset-5 md:grid-cols-[220px_1fr]">
          <div className="hidden flex-col gap-2 border border-line bg-bg2 p-4 md:flex">
            <div className="mb-2 font-mono text-[10px] tracking-[1px] text-muted uppercase">navigation</div>
            {["Dashboard", "Operations", "Clients", "Reports", "Settings"].map((x, i) => (
              <div key={x} className={`border-l-2 px-2.5 py-2 text-[13px] ${i === 0 ? "border-(--hue) bg-(--hue)/13 text-(--hue)" : "border-transparent text-muted"}`}>{x}</div>
            ))}
          </div>
          <div className="flex min-h-0 min-w-0 flex-col gap-3">
            <div className="grid grid-cols-2 gap-2.5 md:flex">
              {p.stats.slice(0, 4).map((s, i) => (
                <div key={i} className={`min-w-0 flex-1 border border-line bg-bg2 px-3.5 py-3 ${i > 1 ? "hidden md:block" : ""}`}>
                  <div className="mb-1 truncate font-mono text-[10px] text-muted">{s.k}</div>
                  <div className="truncate font-mono text-xl font-bold text-(--hue) md:text-[22px]">{s.v}</div>
                </div>
              ))}
            </div>
            <div className="flex min-h-0 flex-1 flex-col border border-line bg-bg2 p-4">
              <div className="mb-2.5 font-mono text-[11px] text-muted">// chart.svg</div>
              <div className="relative min-h-0 flex-1">
                <svg width="100%" height="100%" viewBox="0 0 400 150" preserveAspectRatio="none" aria-hidden>
                  <defs>
                    <linearGradient id={`grad-${p.id}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={p.hue} stopOpacity="0.4" />
                      <stop offset="100%" stopColor={p.hue} stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <polyline fill="none" stroke={p.hue} strokeWidth="2" points="0,120 40,100 80,80 120,90 160,60 200,70 240,40 280,50 320,25 360,35 400,15" />
                  <polyline fill={`url(#grad-${p.id})`} stroke="none" points="0,120 40,100 80,80 120,90 160,60 200,70 240,40 280,50 320,25 360,35 400,15 400,150 0,150" />
                  {[60, 100, 200, 320].map((x, i) => <circle key={i} cx={x} cy={[80, 95, 70, 25][i]} r="4" fill={p.hue} />)}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-between gap-3 border-t border-line bg-bg3 px-4 py-2.5 font-mono text-[11px] text-muted">
        <span>this is a stylized preview — real screenshots coming soon</span>
        {p.demo && <a href={p.demo} className="whitespace-nowrap text-(--hue) no-underline">try it live →</a>}
      </div>
    </div>
  );
}
