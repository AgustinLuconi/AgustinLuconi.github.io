import { useEffect, useState } from "react";
import { AGUSTIN, CV_URL, PRINCIPLES, PROJECTS, SERVICES, STACK, TIMELINE, TIMELINE_HASHES } from "../data";
import { routeHref, useT } from "../context";
import { AsciiFloat, Glitch, Reveal, SectionHead } from "../components/ui";
import InteractiveTerminal from "../components/Terminal";

const SECTION = "px-4 py-16 sm:px-6 md:py-20 lg:px-12";

export default function HomePage() {
  return (
    <div className="animate-fade-up">
      <HomeHero />
      <HomeStats />
      <HomeWork />
      <HomePhilosophy />
      <HomeTimeline />
      <HomeStackPreview />
      <HomeServices />
      <HomeCTA />
    </div>
  );
}

// Hora de Mendoza, no la de quien visita la página
const MENDOZA_TIME = new Intl.DateTimeFormat("en-GB", {
  timeZone: "America/Argentina/Mendoza",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

function LiveClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const i = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(i); }, []);
  return <time dateTime={now.toISOString()}>{MENDOZA_TIME.format(now)}</time>;
}

function HomeHero() {
  const t = useT();
  return (
    <section className="relative overflow-hidden px-4 pt-10 pb-12 sm:px-6 md:pt-16 lg:min-h-170 lg:px-12">
      <div className="grid-bg" />
      <AsciiFloat className="top-10 right-10 hidden text-[10px] opacity-50 2xl:block" />

      <div className="relative mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted md:mb-10">
        <span className="size-2 animate-pulse-ring rounded-full bg-green" />
        <span>system.online</span>
        <span className="text-faint">//</span>
        <span>{AGUSTIN.location} · {AGUSTIN.tz}</span>
        <span className="hidden text-faint sm:inline">//</span>
        <span className="hidden sm:inline"><LiveClock /></span>
        <span className="text-green lg:ml-auto">&gt; ready_for_hire</span>
      </div>

      <div className="relative grid gap-10 lg:grid-cols-[1fr_440px] lg:gap-14">
        <div className="min-w-0">
          <div className="mb-4 font-mono text-[13px] text-muted">
            <span className="tok-kw">const</span> <span className="tok-fn">developer</span> = {"{"}
          </div>
          <h1 className="m-0 mb-6 font-mono text-6xl leading-[0.95] font-extrabold tracking-[-0.045em] sm:text-8xl lg:text-[132px]">
            <span className="font-normal text-muted">{"> "}</span>
            Agustín<br />
            <Glitch text="Luconi" className="text-green" />
            <span className="blink-caret text-green" />
          </h1>

          <div className="mb-8 font-mono text-[13px] leading-[1.9] text-muted sm:text-sm">
            <div>&nbsp;&nbsp;<span className="tok-prop">role</span>: <span className="tok-str">"junior_developer"</span>,</div>
            <div>&nbsp;&nbsp;<span className="tok-prop">focus</span>: [<span className="tok-str">"web"</span>, <span className="tok-str">"mobile"</span>, <span className="tok-str">"backend"</span>, <span className="tok-str">"automation"</span>, <span className="tok-str">"ai"</span>],</div>
            <div>&nbsp;&nbsp;<span className="tok-prop">status</span>: <span className="tok-str">"seeking_first_role"</span>,</div>
            <div>&nbsp;&nbsp;<span className="tok-prop">from</span>: <span className="tok-str">"Mendoza, Argentina"</span>,</div>
            <div>&nbsp;&nbsp;<span className="tok-prop">contact</span>: <span className="tok-fn">hire</span>() <span className="tok-comment">// press ⌘K or click below</span></div>
            <div>{"}"};</div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a href={routeHref({ page: "work" })} className="btn-primary">
              <span>$</span> {t({ es: "ver_proyectos", en: "view_projects" })} <span>→</span>
            </a>
            <a href={routeHref({ page: "contact" })} className="btn-ghost">
              <span className="text-green">@</span> {t({ es: "contactame", en: "contact_me" })}
            </a>
            {CV_URL && (
              <a href={CV_URL} className="btn-ghost text-muted" download>
                <span className="text-amber">↓</span> cv.pdf
              </a>
            )}
          </div>
        </div>

        <InteractiveTerminal />
      </div>
    </section>
  );
}

function HomeStats() {
  const stats = [
    { k: "Projects", v: String(PROJECTS.length), c: "text-green" },
    { k: "Coding since", v: "2021", c: "text-blue" },
    { k: "Degree year", v: "3rd", c: "text-amber" },
    { k: "Internship", v: "6 mo", c: "text-pink" },
  ];
  return (
    <section className="border-y border-line bg-bg2 px-4 py-10 sm:px-6 md:py-12 lg:px-12">
      <div className="grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:gap-y-0">
        {stats.map((s, i) => (
          <Reveal key={i} delay={i * 80} className="px-2 sm:px-6 lg:border-l lg:border-line lg:first:border-l-0">
            <div className="mb-2 font-mono text-[10px] tracking-[1.5px] text-muted uppercase sm:text-[11px]">{`// ${s.k}`}</div>
            <div className={`font-mono text-5xl leading-none font-bold tracking-[-0.03em] lg:text-[64px] ${s.c}`}>{s.v}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function HomeWork() {
  const t = useT();
  return (
    <section className={`relative ${SECTION}`}>
      <SectionHead
        n="02" color="text-green" title="selected_work" suffix="()"
        right={<span className="font-mono text-xs text-muted sm:ml-auto">[{PROJECTS.length} items]</span>}
      />
      <div className="grid gap-5 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={i * 70} style={{ "--hue": p.hue, "--clr": p.color }}>
            <a
              href={routeHref({ page: "project", id: p.id })}
              className="proj-card block w-full overflow-hidden border border-line bg-bg2 p-0 text-left text-fg no-underline"
            >
              <div className="relative h-48 overflow-hidden bg-bg3 sm:h-60">
                <img src={`${import.meta.env.BASE_URL}${p.thumb}`} alt="" loading="lazy" className="proj-preview absolute inset-0 size-full object-cover object-top" />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-bg2/70 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 bg-bg/70 px-1.5 py-0.5 font-mono text-[11px] text-muted"><span className="text-(--hue)">●</span> project.{p.num}</div>
                <div className="absolute top-4 right-4 bg-bg/70 px-1.5 py-0.5 font-mono text-[11px] text-muted">{p.year}</div>
                <div className="absolute right-4 bottom-4 left-4"><span className="inline-block max-w-full truncate bg-bg/75 px-1.5 py-0.5 font-mono text-[10px] text-fg/85">{p.stack.slice(0, 4).join(" · ")}</span></div>
              </div>
              <div className="border-t border-line p-5 sm:p-6">
                <div className="mb-2 font-mono text-xl font-bold tracking-[-0.02em] sm:text-[22px]">{p.title}</div>
                <p className="m-0 mb-4 text-sm leading-normal text-muted">{t(p.summary)}</p>
                <div className="flex items-center justify-between gap-3">
                  <span className="pill border-(--hue)/35 text-(--hue)">{t(p.category)}</span>
                  <span className="font-mono text-[13px] text-green">view →</span>
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function HomePhilosophy() {
  const t = useT();
  return (
    <section className={`border-t border-line bg-bg2 ${SECTION}`}>
      <SectionHead n="03" color="text-blue" title="principles" suffix=".map" className="mb-12" />
      <div className="grid gap-5 md:grid-cols-2">
        {PRINCIPLES.map((p, i) => (
          <Reveal key={i} delay={i * 70} className="border border-line bg-bg p-6 sm:p-7">
            <div className="font-mono text-5xl leading-none font-extrabold text-blue/30 sm:text-[56px]">{p.n}</div>
            <h3 className="mt-4 mb-2.5 font-mono text-xl leading-tight font-bold tracking-[-0.02em] sm:text-[22px]">{t(p.t)}</h3>
            <p className="m-0 text-sm leading-relaxed text-muted">{t(p.d)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function HomeTimeline() {
  const t = useT();
  return (
    <section className={`relative ${SECTION}`}>
      <SectionHead n="04" color="text-amber" title="git log" suffix=" --oneline" className="mb-12" />
      <div className="relative pl-7">
        <div className="absolute top-3 bottom-3 left-1.5 w-px bg-line2" />
        {TIMELINE.map((e, i) => (
          <Reveal key={i} delay={i * 80} className="relative pb-7">
            <div className="absolute top-2 -left-7 size-3.25 rounded-full border-2 border-amber bg-bg" />
            <div className="mb-1 font-mono text-xs text-amber">commit <span className="text-muted">{TIMELINE_HASHES[i]}</span> · {e.year}</div>
            <div className="mb-1 font-mono text-lg font-bold tracking-[-0.01em] sm:text-xl">{t(e.title)}</div>
            <div className="text-sm text-muted">{t(e.desc)}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function HomeStackPreview() {
  return (
    <section className={`border-t border-line bg-bg2 ${SECTION}`}>
      <SectionHead
        n="05" color="text-pink" title="stack" suffix=".json"
        right={
          <a href={routeHref({ page: "stack" })} className="font-mono text-[13px] text-green no-underline sm:ml-auto">
            see all →
          </a>
        }
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {STACK.map((s, i) => (
          <Reveal key={s.cat} delay={i * 60} className="border border-line bg-bg p-5" style={{ "--c": s.color }}>
            <div className="mb-3.5 border-b border-line pb-2.5 font-mono text-[11px] text-(--c)">
              <span className="text-muted">[</span>{s.cat.toLowerCase()}<span className="text-muted">]</span>
            </div>
            {s.items.map((x) => (
              <div key={x} className="py-1.25 font-mono text-[13px]">{x}</div>
            ))}
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function HomeServices() {
  const t = useT();
  return (
    <section className={`border-t border-line ${SECTION}`}>
      <SectionHead n="06" color="text-purple" title="services" suffix="()" />
      <div className="grid gap-5 md:grid-cols-2">
        {SERVICES.map((s, i) => (
          <Reveal
            key={s.id}
            delay={i * 70}
            className="border border-line bg-bg2 p-6 transition-[border-color,background-color] duration-200 hover:border-(--c) hover:bg-bg3 sm:p-7"
            style={{ "--c": s.color }}
          >
            <div className="mb-5 flex items-center justify-between text-(--c)">
              <span className="font-mono text-[13px]">function_{String(i + 1).padStart(2, "0")}</span>
              <span className="text-2xl">{s.icon}</span>
            </div>
            <h3 className="m-0 mb-2.5 font-mono text-xl font-bold tracking-[-0.02em] sm:text-2xl">{t(s.title)}</h3>
            <p className="m-0 text-sm leading-relaxed text-muted">{t(s.desc)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function HomeCTA() {
  const t = useT();
  return (
    <section className="relative overflow-hidden border-t border-line bg-bg2 px-4 pt-20 pb-16 sm:px-6 md:pt-28 lg:px-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(124,255,107,0.08)_0%,transparent_50%)]" />
      <Reveal className="relative text-center">
        <span className="font-mono text-[13px] text-green">// build_together</span>
        <h2 className="mt-5 mb-10 font-mono text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-8xl xl:text-[120px]">
          <span className="text-muted">{">"}</span> {t({ es: "hablemos", en: "let_s_talk" })}<span className="blink-caret text-green" />
        </h2>
        <p className="mx-auto mb-10 max-w-140 text-base leading-normal text-muted sm:text-lg">
          {t({ es: "Busco mi primera oportunidad formal. Si tenés un equipo, un proyecto o una idea — hablemos.", en: "I'm looking for my first formal opportunity. If you have a team, a project or an idea — let's talk." })}
        </p>
        <a href={routeHref({ page: "contact" })} className="btn-primary px-5.5 py-3.5 text-[15px]">
          <span>$</span> open_contact_form <span>→</span>
        </a>
      </Reveal>
    </section>
  );
}
