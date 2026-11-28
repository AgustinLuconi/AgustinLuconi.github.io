import { useEffect, useState } from "react";
import { UI } from "../data";
import { useRoute, useT } from "../context";
import { LangToggle } from "./ui";

const ITEMS = [
  { k: "home", label: UI.navHome, num: "00" },
  { k: "about", label: UI.navAbout, num: "01" },
  { k: "work", label: UI.navWork, num: "02" },
  { k: "stack", label: UI.navStack, num: "03" },
  { k: "contact", label: UI.navContact, num: "04" },
];

export default function Nav({ onOpenCmd }) {
  const { route, go } = useRoute();
  const t = useT();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [route]);

  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <button
          onClick={() => go({ page: "home" })}
          className="flex items-center gap-2.5 border-0 bg-transparent font-mono text-sm font-bold text-fg"
        >
          <span className="animate-blink-slow text-green">▊</span>
          <span className="glitch-hover" data-text="agustin.luconi">
            agustin<span className="text-muted">.</span>luconi
          </span>
        </button>

        <div className="hidden gap-6 font-mono text-xs md:flex">
          {ITEMS.map((item) => (
            <button
              key={item.k}
              onClick={() => go({ page: item.k })}
              className={`border-0 bg-transparent p-0 ${route.page === item.k ? "text-green" : "text-fg"}`}
            >
              <span className="text-muted">{item.num}.</span> {t(item.label).toLowerCase()}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenCmd}
            aria-label="Command palette"
            className="hidden items-center gap-2 border border-line bg-bg2 px-2.5 py-1.25 font-mono text-[11px] text-muted sm:flex"
          >
            <span className="text-green">⌘</span> K
          </button>
          <LangToggle />
          <button onClick={() => go({ page: "contact" })} className="btn-primary hidden px-3 py-1.75 text-[11px] sm:inline-flex">
            <span>$</span> hire_me
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="flex size-9 items-center justify-center border border-line bg-bg2 font-mono text-base text-fg md:hidden"
          >
            {open ? "×" : "≡"}
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-fade-up-fast border-t border-line bg-bg2 px-4 py-2 font-mono text-sm md:hidden">
          {ITEMS.map((item) => (
            <button
              key={item.k}
              onClick={() => go({ page: item.k })}
              className={`block w-full border-0 border-b border-line bg-transparent py-3 text-left last:border-b-0 ${route.page === item.k ? "text-green" : "text-fg"}`}
            >
              <span className="text-muted">{item.num}.</span> {t(item.label).toLowerCase()}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
