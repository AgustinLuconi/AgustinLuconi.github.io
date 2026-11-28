import { AGUSTIN, CV_URL } from "../data";
import { routeHref, useT } from "../context";

const MARQUEE = [
  ["AVAILABLE FOR HIRE", "text-green"],
  ["AVAILABLE FOR HIRE", "text-blue"],
  ["AVAILABLE FOR HIRE", "text-amber"],
];

export default function Footer({ onOpenCmd }) {
  const t = useT();
  const cols = [
    { t: "pages", items: ["home", "about", "work", "stack", "contact"].map((p) => [p, routeHref({ page: p })]) },
    { t: "social", items: [["github", AGUSTIN.githubUrl], ["linkedin", AGUSTIN.linkedinUrl], ["email", `mailto:${AGUSTIN.email}`]] },
    { t: "misc", items: [...(CV_URL ? [["cv.pdf", CV_URL]] : []), ["source", AGUSTIN.githubUrl]] },
  ];
  return (
    <footer className="border-t border-line bg-bg2 px-4 pt-12 pb-8 sm:px-6 lg:px-12">
      <div className="mb-10 overflow-hidden border-y border-line py-3.5 whitespace-nowrap" aria-hidden>
        <div className="inline-block animate-marquee font-mono text-lg font-bold tracking-[-0.02em] sm:text-[22px]">
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} className="mr-12 text-fg">
              {MARQUEE.map(([txt, c], j) => (
                <span key={j}>{txt} <span className={c}>●</span> </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[2fr_1fr_1fr_1fr] md:gap-12">
        <div className="col-span-2 md:col-span-1">
          <div className="mb-2.5 font-mono text-sm font-bold">
            <span className="text-green">▊</span> agustin<span className="text-muted">.</span>luconi
          </div>
          <p className="m-0 max-w-100 text-[13px] leading-normal text-muted">
            {t({ es: "Estudiante de Desarrollo de Software en Mendoza. Busco mi primer puesto como desarrollador junior.", en: "Software Development student in Mendoza. Looking for my first junior developer position." })}
          </p>
        </div>
        {cols.map((col) => (
          <div key={col.t}>
            <div className="mb-3.5 font-mono text-[11px] tracking-[1.5px] text-muted uppercase">{`// ${col.t}`}</div>
            {col.items.map(([l, href]) => (
              <a key={l} href={href} className="block py-1 font-mono text-[13px] text-fg no-underline hover:text-green"
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {l}
              </a>
            ))}
            {col.t === "misc" && (
              <button onClick={onOpenCmd} className="block border-0 bg-transparent p-0 py-1 font-mono text-[13px] text-fg hover:text-green">⌘K help</button>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-1.5 border-t border-line pt-5 font-mono text-[11px] text-muted md:flex-row md:justify-between">
        <span>© 2026 agustin_luconi · built with react + ❤</span>
        <span>location: mendoza, ar</span>
      </div>
    </footer>
  );
}
