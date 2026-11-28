import { STACK } from "../data";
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
            <div className="flex flex-wrap gap-2">
              {s.items.map((x) => (
                <span key={x} className="border border-(--c)/25 bg-bg px-3 py-2 font-mono text-sm font-medium">{x}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

    </div>
  );
}
