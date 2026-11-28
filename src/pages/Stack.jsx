import { ALSO_COMFORTABLE, STACK } from "../data";
import { PageHeader, Reveal } from "../components/ui";

export default function StackPage() {
  return (
    <div className="animate-fade-up px-4 pt-10 pb-20 sm:px-6 md:pt-12 lg:px-12">
      <PageHeader file="stack.tsx">tech_stack</PageHeader>

      <div className="mt-10 grid gap-5 md:mt-12 lg:grid-cols-2">
        {STACK.map((s, i) => (
          <Reveal key={s.cat} delay={i * 80} className="border border-line bg-bg2 p-5 sm:p-7" style={{ "--c": s.color }}>
            <div className="mb-5 flex justify-between border-b border-line pb-3.5 font-mono text-[13px] text-(--c)">
              <span>[{s.cat.toLowerCase()}]</span>
              <span className="text-muted">{s.items.length} items</span>
            </div>
            {s.items.map((x) => (
              <div key={x.n} className="grid grid-cols-[1fr_110px] items-center gap-4 border-b border-line py-2.5 last:border-b-0 sm:grid-cols-[1fr_200px] sm:gap-5">
                <span className="font-mono text-base font-medium">{x.n}</span>
                <div className="flex gap-1" role="img" aria-label={`${x.lvl}/5`}>
                  {Array.from({ length: 5 }, (_, k) => (
                    <div key={k} className={`h-1 flex-1 ${k < x.lvl ? "bg-(--c)" : "bg-line2"}`} />
                  ))}
                </div>
              </div>
            ))}
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12">
        <div className="mb-3.5 font-mono text-[13px] text-green">// also comfortable with</div>
        <div className="flex flex-wrap gap-2">
          {ALSO_COMFORTABLE.map((x) => <span key={x} className="pill px-2.5 py-1.5 text-xs">{x}</span>)}
        </div>
      </Reveal>
    </div>
  );
}
