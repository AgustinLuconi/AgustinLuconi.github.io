import { Fragment, useEffect, useRef } from "react";
import { useLang } from "../context";

export function Reveal({ children, delay = 0, as: Tag = "div", className = "", style, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}

/** Miniatura de un proyecto. Sin captura, muestra un recuadro con el número y el nombre. */
export function ProjectThumb({ project: p }) {
  if (p.thumb) {
    return <img src={`${import.meta.env.BASE_URL}${p.thumb}`} alt="" loading="lazy" className="proj-preview absolute inset-0 size-full object-cover object-top" />;
  }
  return (
    <div aria-hidden="true" className="proj-preview grid-lines absolute inset-0 flex flex-col items-start justify-end bg-bg3 bg-[size:24px_24px] p-4">
      <span className="font-mono text-5xl leading-none font-extrabold text-(--hue)/40">{p.num}</span>
      <span className="mt-1 font-mono text-[11px] text-muted">{"// screenshots soon"}</span>
    </div>
  );
}

/** Texto con efecto glitch al pasar el mouse. Las copias del efecto van con aria-hidden. */
export function Glitch({ text, children, className = "" }) {
  return (
    <span className={`glitch-hover ${className}`}>
      {children ?? text}
      <span aria-hidden="true" className="glitch-layer glitch-layer-1">{text}</span>
      <span aria-hidden="true" className="glitch-layer glitch-layer-2">{text}</span>
    </span>
  );
}

export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  useEffect(() => {
    let rx = 0, ry = 0, dx = 0, dy = 0, frame;
    const move = (e) => {
      dx = e.clientX; dy = e.clientY;
      if (dotRef.current) { dotRef.current.style.left = dx + "px"; dotRef.current.style.top = dy + "px"; }
      const hit = e.target.closest?.("a, button, [data-cursor-hover]");
      ringRef.current?.classList.toggle("hover", !!hit);
    };
    const loop = () => {
      rx += (dx - rx) * 0.18; ry += (dy - ry) * 0.18;
      if (ringRef.current) { ringRef.current.style.left = rx + "px"; ringRef.current.style.top = ry + "px"; }
      frame = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    frame = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(frame); };
  }, []);
  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}

const RULES = [
  [/(\/\/.*$)/g, "tok-comment"],
  [/(".*?"|'.*?'|`.*?`)/g, "tok-str"],
  [/\b(const|let|var|function|return|import|export|from|async|await|if|else|for|while|class|new|this|null|undefined|true|false|typeof|in|of)\b/g, "tok-kw"],
  [/\b(\d+(?:\.\d+)?)\b/g, "tok-num"],
  [/\b([a-zA-Z_$][\w$]*)(?=\()/g, "tok-fn"],
  [/([{}()[\];,.])/g, "tok-punct"],
];

function highlight(line) {
  const parts = [{ s: line, c: null }];
  RULES.forEach(([re, cls]) => {
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (p.c) continue;
      const matches = [...p.s.matchAll(re)];
      if (!matches.length) continue;
      const repl = [];
      let last = 0;
      matches.forEach((m) => {
        if (m.index > last) repl.push({ s: p.s.slice(last, m.index), c: null });
        repl.push({ s: m[0], c: cls });
        last = m.index + m[0].length;
      });
      if (last < p.s.length) repl.push({ s: p.s.slice(last), c: null });
      parts.splice(i, 1, ...repl);
      i += repl.length - 1;
    }
  });
  return parts.map((p, i) => (p.c ? <span key={i} className={p.c}>{p.s}</span> : <Fragment key={i}>{p.s}</Fragment>));
}

export function Code({ children }) {
  const lines = String(children).split("\n");
  return (
    <pre className="nb m-0 overflow-auto font-mono text-[12px] leading-[1.75] sm:text-[13px]">
      {lines.map((l, i) => (
        <div key={i} className="flex gap-4">
          <span className="min-w-6 text-right text-faint select-none">{i + 1}</span>
          <span className="flex-1">{highlight(l) || " "}</span>
        </div>
      ))}
    </pre>
  );
}

const ASCII_ART = `
     ╔═══════════════════════════════════════╗
     ║   ▄▀█ █░░   █▀▀ █░█ █░░ █░░ █▀ ▀█▀ ▄▀█   ║
     ║   █▀█ █▄▄   █▀░ █▄█ █▄▄ █▄▄ ▄█ ░█░ █▀█   ║
     ╚═══════════════════════════════════════╝
             { react · node · postgres }
                    ◆ ◆ ◆ ◆
`;

export function AsciiFloat({ className = "" }) {
  return (
    <pre aria-hidden className={`pointer-events-none absolute m-0 font-mono leading-none whitespace-pre text-[rgba(230,230,230,0.25)] select-none ${className}`}>
      {ASCII_ART}
    </pre>
  );
}

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="inline-flex border border-line p-0.5 font-mono text-[10px] font-semibold tracking-[0.5px]">
      {["es", "en"].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`border-0 px-2 py-1 uppercase ${lang === l ? "bg-green text-bg" : "bg-transparent text-muted"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

/** Encabezado de página: "// page: x.tsx" + h1 */
export function PageHeader({ file, children }) {
  return (
    <Reveal>
      <div className="mb-3 font-mono text-[13px] text-green">{`// page: ${file}`}</div>
      <h1 className="m-0 font-mono text-4xl leading-none font-extrabold tracking-[-0.04em] break-words sm:text-6xl md:text-7xl lg:text-8xl">
        <span className="font-normal text-muted">{"> "}</span>
        {children}
      </h1>
    </Reveal>
  );
}

/** Encabezado de sección: "// 02  titulo()" */
export function SectionHead({ n, color, title, suffix, right, className = "mb-10" }) {
  return (
    <Reveal>
      <div className={`flex flex-wrap items-baseline gap-x-4 gap-y-2 ${className}`}>
        <span className={`font-mono text-[13px] ${color}`}>{`// ${n} `}</span>
        <h2 className="m-0 font-mono text-3xl font-bold tracking-[-0.04em] sm:text-5xl lg:text-[56px]">
          {title}
          {suffix && <span className="text-muted">{suffix}</span>}
        </h2>
        {right}
      </div>
    </Reveal>
  );
}
