import { useState } from "react";
import { PROJECTS } from "../data";
import { useRoute, useT } from "../context";
import { PageHeader, Reveal } from "../components/ui";

export default function WorkPage() {
  const { go } = useRoute();
  const t = useT();
  const [filter, setFilter] = useState("all");
  const cats = ["all", ...new Set(PROJECTS.map((p) => p.category.en.split(" · ")[0]))];
  const countOf = (c) => (c === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category.en.startsWith(c)).length);
  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category.en.startsWith(filter));

  return (
    <div className="animate-fade-up px-4 pt-10 pb-20 sm:px-6 md:pt-12 lg:px-12">
      <PageHeader file="work.tsx">
        projects<span className="text-muted">.all()</span>
      </PageHeader>

      <div className="mt-8 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`border px-3 py-1.5 font-mono text-xs ${filter === c ? "border-green bg-green/10 text-green" : "border-line bg-transparent text-muted"}`}
          >
            {c} <span className="text-faint">({countOf(c)})</span>
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-4">
        {filtered.map((p, i) => (
          <Reveal key={p.id} delay={i * 60} style={{ "--hue": p.hue, "--clr": p.color }}>
            <button
              onClick={() => go({ page: "project", id: p.id })}
              className="proj-card grid w-full items-center gap-4 border border-line bg-bg2 p-4 text-left text-fg sm:p-5 md:grid-cols-[220px_1fr_auto] md:gap-6 lg:grid-cols-[220px_1fr_160px_60px]"
            >
              <div className="relative h-36 overflow-hidden bg-bg3 md:h-32.5">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_50%,color-mix(in_srgb,var(--clr)_33%,transparent)_0%,transparent_65%)]" />
                <div className="grid-lines absolute inset-0 bg-size-[30px_30px]" />
                <div className="absolute bottom-2 left-2.5 font-mono text-[10px] text-muted"><span className="text-(--hue)">●</span> {p.num}</div>
              </div>
              <div className="min-w-0">
                <div className="mb-1.5 font-mono text-xl font-bold tracking-[-0.02em] sm:text-[22px]">{p.title}</div>
                <div className="mb-3 text-sm leading-snug text-muted">{t(p.summary)}</div>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 5).map((s) => <span key={s} className="pill">{s}</span>)}
                </div>
              </div>
              <div className="font-mono text-[11px] text-muted md:col-span-2 md:flex md:gap-3 lg:col-span-1 lg:block">
                <div className="mb-1 text-(--hue) md:mb-0 lg:mb-1">{t(p.category)}</div>
                <div>{p.year}</div>
              </div>
              <span className="hidden text-right font-mono text-2xl text-green lg:block">→</span>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
