import { useEffect, useRef, useState } from "react";
import { AGUSTIN, PROJECTS, STACK } from "../data";
import { useLang, useRoute } from "../context";

const PAGES = ["home", "about", "work", "stack", "contact"];

export default function InteractiveTerminal() {
  const [lines, setLines] = useState([
    { out: "Welcome to agustin@portfolio — v2.0.26" },
    { out: "Type 'help' to see available commands." },
    { out: "" },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const { go } = useRoute();
  const { setLang } = useLang();

  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight; }, [lines]);

  const run = (cmd) => {
    const c = cmd.trim().toLowerCase();
    const next = [...lines, { prompt: true, cmd }];
    const add = (o) => next.push({ out: o });

    if (c === "help") {
      add("available commands:");
      add("  help             — this message");
      add("  whoami           — who I am");
      add("  ls projects      — list projects");
      add("  cat <project>    — project details");
      add("  skills           — tech stack");
      add("  contact          — contact info");
      add("  goto <page>      — navigate (home/about/work/stack/contact)");
      add("  lang <es|en>     — switch language");
      add("  clear            — clear terminal");
      add("  sudo hire_me     — ಠ_ಠ");
    } else if (c === "whoami") {
      add("agustin_luconi");
      add("  software development student · Mendoza, AR");
      add("  looking for a first junior developer role.");
    } else if (c === "ls projects" || c === "ls") {
      PROJECTS.forEach((p) => add(`  drwxr-xr-x  ${p.num}  ${p.year}  ${p.id}/  ${p.title}`));
    } else if (c.startsWith("cat ")) {
      const target = c.slice(4).trim();
      const p = PROJECTS.find((x) => x.id === target || x.id.includes(target));
      if (p) {
        add(`# ${p.title} (${p.year})`); add(p.summary.es); add(`stack: ${p.stack.join(", ")}`); add("opening project...");
        setTimeout(() => go({ page: "project", id: p.id }), 400);
      } else add(`cat: ${target}: no such project`);
    } else if (c === "skills") {
      STACK.forEach((s) => add(`[${s.cat}] ${s.items.map((x) => x.n).join(", ")}`));
    } else if (c === "contact") {
      add(`  email    : ${AGUSTIN.email}`);
      add(`  linkedin : ${AGUSTIN.linkedin}`);
      add(`  github   : ${AGUSTIN.github}`);
    } else if (c.startsWith("goto ")) {
      const page = c.slice(5).trim();
      if (PAGES.includes(page)) { add(`navigating to ${page}...`); setTimeout(() => go({ page }), 300); }
      else add(`goto: unknown page '${page}'`);
    } else if (c.startsWith("lang ")) {
      const l = c.slice(5).trim();
      if (["es", "en"].includes(l)) { setLang(l); add(`language: ${l}`); }
      else add("lang: use 'es' or 'en'");
    } else if (c === "clear") { setLines([]); setInput(""); return; }
    else if (c === "sudo hire_me") { add("Permission granted. ❤"); add("opening contact form..."); setTimeout(() => go({ page: "contact" }), 400); }
    else if (c !== "") add(`command not found: ${c}. Try 'help'.`);

    setLines(next);
    setInput("");
  };

  return (
    <div className="flex h-90 min-w-0 flex-col border border-line2 bg-bg2 font-mono text-xs shadow-[0_12px_60px_rgba(0,0,0,0.5),0_0_0_1px_rgba(124,255,107,0.1)] lg:h-110">
      <div className="flex items-center gap-2 border-b border-line bg-bg3 px-3.5 py-2.5">
        <span className="size-2.75 rounded-full bg-[#ff5f56]" />
        <span className="size-2.75 rounded-full bg-[#ffbd2e]" />
        <span className="size-2.75 rounded-full bg-[#27c93f]" />
        <span className="ml-2.5 truncate text-[11px] text-muted">agustin@portfolio: ~</span>
        <span className="ml-auto text-[10px] text-green">● LIVE</span>
      </div>
      <div ref={bodyRef} onClick={() => inputRef.current?.focus()} className="nb flex-1 cursor-text overflow-auto p-3.5 leading-[1.6]">
        {lines.map((l, i) => l.prompt ? (
          <div key={i}><span className="text-green">➜</span> <span className="text-blue">~</span> {l.cmd}</div>
        ) : (
          <div key={i} className="whitespace-pre text-muted">{l.out}</div>
        ))}
        <div className="flex items-center">
          <span className="text-green">➜</span>&nbsp;<span className="text-blue">~</span>&nbsp;
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") run(input); }}
            aria-label="terminal"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            className="min-w-0 flex-1 border-0 bg-transparent p-0 text-[length:inherit]"
          />
          <span className="animate-blink text-green">█</span>
        </div>
      </div>
    </div>
  );
}
