import { useEffect, useMemo, useRef, useState } from "react";
import { AGUSTIN, PROJECTS } from "../data";
import { useLang, useRoute } from "../context";

export default function CommandPalette({ open, onClose }) {
  const { go } = useRoute();
  const { lang, setLang } = useLang();
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef(null);

  const cmds = useMemo(() => [
    { icon: "⌂", label: "Go to Home", hint: "", action: () => go({ page: "home" }) },
    { icon: "◆", label: "About me", hint: "", action: () => go({ page: "about" }) },
    { icon: "▲", label: "Projects", hint: "", action: () => go({ page: "work" }) },
    { icon: "■", label: "Tech stack", hint: "", action: () => go({ page: "stack" }) },
    { icon: "✉", label: "Contact", hint: "", action: () => go({ page: "contact" }) },
    ...PROJECTS.map((p) => ({ icon: "→", label: `Open: ${p.title}`, hint: p.num, action: () => go({ page: "project", id: p.id }) })),
    { icon: "⌥", label: `Switch to ${lang === "es" ? "English" : "Español"}`, hint: "", action: () => setLang(lang === "es" ? "en" : "es") },
    { icon: "↗", label: "Open GitHub", hint: "", action: () => window.open(AGUSTIN.githubUrl, "_blank", "noopener") },
    { icon: "↗", label: "Open LinkedIn", hint: "", action: () => window.open(AGUSTIN.linkedinUrl, "_blank", "noopener") },
    { icon: "@", label: "Copy email", hint: "", action: () => navigator.clipboard?.writeText(AGUSTIN.email) },
  ], [lang, go, setLang]);

  const filtered = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (open) { setQ(""); setIdx(0); setTimeout(() => inputRef.current?.focus(), 50); }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(i + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)); }
      if (e.key === "Enter") { filtered[idx]?.action(); onClose(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, idx, filtered, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-1000 flex animate-fade-up-fast items-start justify-center bg-black/60 px-3 pt-[12vh] backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-160 max-w-full overflow-hidden border border-line2 bg-bg2 font-mono shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          aria-label="Command"
          aria-controls="cmd-list"
          aria-activedescendant={filtered[idx] ? `cmd-${idx}` : undefined}
          className="border-0 border-b border-line bg-transparent px-5 py-4.5 text-base"
          placeholder="Type a command..."
          value={q}
          onChange={(e) => { setQ(e.target.value); setIdx(0); }}
        />
        <div id="cmd-list" role="listbox" className="nb max-h-100 overflow-y-auto">
          {filtered.length === 0 && <div className="p-5 text-[13px] text-muted">No results</div>}
          {filtered.map((c, i) => (
            <div
              key={i}
              id={`cmd-${i}`}
              role="option"
              aria-selected={i === idx}
              onClick={() => { c.action(); onClose(); }}
              onMouseEnter={() => setIdx(i)}
              className={`flex cursor-pointer items-center gap-3 border-l-2 px-5 py-2.5 text-sm ${i === idx ? "border-green bg-bg3" : "border-transparent"}`}
            >
              <span className="w-4.5 text-green">{c.icon}</span>
              <span>{c.label}</span>
              <span className="ml-auto text-[11px] text-muted">{c.hint}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-line px-5 py-2.5 text-[10px] text-muted">
          <span><span className="text-green">↑↓</span> navigate</span>
          <span><span className="text-green">↵</span> select</span>
          <span><span className="text-green">esc</span> close</span>
          <span className="ml-auto">{filtered.length} results</span>
        </div>
      </div>
    </div>
  );
}
