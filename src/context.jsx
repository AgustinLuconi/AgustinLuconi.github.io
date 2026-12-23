import { createContext, useCallback, useContext, useEffect, useState } from "react";

export const LangCtx = createContext({ lang: "es", setLang: () => {} });
export const RouteCtx = createContext({ route: { page: "home" }, go: () => {} });

export const useLang = () => useContext(LangCtx);
export const useRoute = () => useContext(RouteCtx);

/** t({es, en}) → texto en el idioma activo */
export function useT() {
  const { lang } = useLang();
  return (obj) => (!obj ? "" : typeof obj === "string" ? obj : obj[lang] ?? obj.es ?? "");
}

const PAGES = ["about", "work", "stack", "contact"];

function parseHash() {
  const [page, id] = window.location.hash.replace(/^#\/?/, "").split("/");
  if (page === "project" && id) return { page, id };
  if (PAGES.includes(page)) return { page };
  return { page: "home" };
}

export const routeHref = (r) =>
  r.page === "home" ? "#/" : r.page === "project" ? `#/project/${r.id}` : `#/${r.page}`;

export function Providers({ children }) {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem("lang") || "es"; } catch { return "es"; }
  });
  const [route, setRoute] = useState(parseHash);

  const setLang = useCallback((l) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch { /* sin storage */ }
    document.documentElement.lang = l;
  }, []);

  // El idioma guardado también tiene que quedar en <html lang> desde la primera carga
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const go = useCallback((r) => { window.location.hash = routeHref(r); }, []);

  return (
    <LangCtx.Provider value={{ lang, setLang }}>
      <RouteCtx.Provider value={{ route, go }}>{children}</RouteCtx.Provider>
    </LangCtx.Provider>
  );
}
