import { useCallback, useEffect, useState } from "react";
import { Providers, useRoute } from "./context";
import { CustomCursor } from "./components/ui";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import CommandPalette from "./components/CommandPalette";
import HomePage from "./pages/Home";
import AboutPage from "./pages/About";
import WorkPage from "./pages/Work";
import StackPage from "./pages/Stack";
import ContactPage from "./pages/Contact";
import ProjectPage from "./pages/Project";

function Page() {
  const { route } = useRoute();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [route]);
  switch (route.page) {
    case "about": return <AboutPage />;
    case "work": return <WorkPage />;
    case "stack": return <StackPage />;
    case "contact": return <ContactPage />;
    case "project": return <ProjectPage key={route.id} id={route.id} />;
    default: return <HomePage />;
  }
}

function FloatingHint() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 8000);
    return () => clearTimeout(timer);
  }, []);
  if (!show) return null;
  return (
    <div className="fixed bottom-5 left-5 z-800 hidden animate-fade-up items-center gap-2.5 border border-line2 bg-bg2 px-3.5 py-2.5 font-mono text-xs shadow-[0_8px_24px_rgba(0,0,0,0.3)] md:flex">
      <span className="text-green">tip:</span>
      <span>press</span>
      <span className="border border-line2 px-1.5 py-0.5 text-[11px]">⌘K</span>
      <span className="text-muted">for commands</span>
      <button onClick={() => setShow(false)} aria-label="Close" className="ml-2 border-0 bg-transparent text-muted">×</button>
    </div>
  );
}

export default function App() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const closeCmd = useCallback(() => setCmdOpen(false), []);
  const openCmd = useCallback(() => setCmdOpen(true), []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCmdOpen(true); }
      if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) { e.preventDefault(); setCmdOpen(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Providers>
      <CustomCursor />
      <Nav onOpenCmd={openCmd} />
      <main><Page /></main>
      <Footer onOpenCmd={openCmd} />
      <CommandPalette open={cmdOpen} onClose={closeCmd} />
      <FloatingHint />
    </Providers>
  );
}
