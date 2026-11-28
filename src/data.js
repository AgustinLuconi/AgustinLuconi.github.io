export const AGUSTIN = {
  name: "Agustin Luconi",
  handle: "agustin.luconi",
  email: "agusluconi06@gmail.com",
  linkedin: "linkedin.com/in/agustin-luconi",
  linkedinUrl: "https://www.linkedin.com/in/agustin-luconi",
  github: "github.com/AgustinLuconi",
  githubUrl: "https://github.com/AgustinLuconi",
  location: "Mendoza, AR",
  tz: "GMT-3",
};

export const PROJECTS = [
  {
    id: "casa-cambio",
    num: "01",
    title: "Sistema Casa de Cambio",
    year: "2025",
    category: { es: "Sistema interno · ERP", en: "Internal system · ERP" },
    role: {
      es: "Fullstack · Arquitectura · UI",
      en: "Fullstack · Architecture · UI",
    },
    summary: {
      es: "Plataforma completa para gestionar las operaciones diarias de una casa de cambio: compra/venta multi-divisa, cuentas de clientes, arqueo y reportes.",
      en: "Full platform for managing daily operations of an exchange house: multi-currency buy/sell, client accounts, cash closing and reports.",
    },
    problem: {
      es: "La operación se manejaba con planillas de Excel y cuadernos. Errores de arqueo, información perdida, imposible auditar.",
      en: "Operations were handled with spreadsheets and notebooks. Balancing errors, lost info, impossible to audit.",
    },
    solution: {
      es: "Un sistema de doble entrada con trazabilidad total, multi-usuario, multi-divisa y reportes en tiempo real.",
      en: "A double-entry system with full traceability, multi-user, multi-currency and real-time reports.",
    },
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Tailwind",
      "Docker",
    ],
    highlights: {
      es: [
        {
          t: "Multi-divisa en tiempo real",
          d: "USD, EUR, BRL, CLP con cotizaciones actualizadas",
        },
        {
          t: "Arqueo automatizado",
          d: "Cierre de caja diario con diferencias auditadas",
        },
        {
          t: "Trazabilidad completa",
          d: "Cada operación registrada con usuario, IP y timestamp",
        },
        {
          t: "Reportes en vivo",
          d: "Dashboard del dueño con métricas del día",
        },
      ],
      en: [
        {
          t: "Real-time multi-currency",
          d: "USD, EUR, BRL, CLP with live rates",
        },
        {
          t: "Automated closing",
          d: "Daily cash closing with audited differences",
        },
        {
          t: "Full audit trail",
          d: "Every op logged with user, IP and timestamp",
        },
        { t: "Live reports", d: "Owner dashboard with today's metrics" },
      ],
    },
    stats: [
      { k: "OPS/day", v: "~450" },
      { k: "Currencies", v: "4" },
      { k: "Users", v: "8" },
      { k: "Uptime", v: "99.9%" },
    ],
    color: "#D4A574",
    hue: "#ffb86b",
    repo: "https://github.com/AgustinLuconi",
    demo: null,
  },
  {
    id: "a-cuanto-esta",
    num: "02",
    title: "¿A cuánto está?",
    year: "2025",
    category: { es: "Web app pública", en: "Public web app" },
    role: {
      es: "Fullstack · Producto · Scraping",
      en: "Fullstack · Product · Scraping",
    },
    summary: {
      es: "Comparador de precios de 9 cadenas de supermercados argentinos, con historial de precios y contexto de inflación y dólar.",
      en: "Price comparator for 9 Argentine supermarket chains, with price history and inflation and dollar context.",
    },
    problem: {
      es: "En Argentina los precios cambian todo el tiempo y cada supermercado tiene su propio catálogo. Comparar una canasta entre cadenas es lento y no se ve cómo evolucionó.",
      en: "In Argentina prices change constantly and every supermarket has its own catalog. Comparing a basket across chains is slow and you can't see how it evolved.",
    },
    solution: {
      es: "Scraping de las APIs de cada cadena, productos unificados por código de barras y un historial de precios junto a la inflación y la cotización del dólar.",
      en: "Scraping of each chain's APIs, products matched by barcode, and a price history alongside inflation and the dollar rate.",
    },
    stack: ["React", "FastAPI", "SQLAlchemy", "PostgreSQL", "Swagger", "Vercel"],
    highlights: {
      es: [
        {
          t: "9 cadenas de supermercados",
          d: "Precios de cada cadena en un solo buscador",
        },
        {
          t: "Matching por código de barras",
          d: "El mismo producto unificado entre cadenas",
        },
        {
          t: "Historial y contexto económico",
          d: "Evolución de precios junto a inflación y dólar",
        },
        {
          t: "API REST documentada",
          d: "13 endpoints documentados con Swagger",
        },
      ],
      en: [
        {
          t: "9 supermarket chains",
          d: "Every chain's prices in a single search",
        },
        {
          t: "Barcode matching",
          d: "The same product unified across chains",
        },
        {
          t: "History and economic context",
          d: "Price evolution next to inflation and the dollar",
        },
        {
          t: "Documented REST API",
          d: "13 endpoints documented with Swagger",
        },
      ],
    },
    stats: [
      { k: "Chains", v: "9" },
      { k: "Products", v: "7.4k+" },
      { k: "Categories", v: "17" },
      { k: "Endpoints", v: "13" },
    ],
    color: "#4A6FA5",
    hue: "#5eb4ff",
    repo: "https://github.com/AgustinLuconi/A_Cuanto_Esta",
    demo: "https://a-cuanto-esta-eight.vercel.app/",
    shots: {
      desktop: "shots/a-cuanto-esta-desktop.png",
      mobile: "shots/a-cuanto-esta-mobile.png",
    },
  },
  {
    id: "control-comida",
    num: "03",
    title: "Control de Comida",
    year: "2025",
    category: { es: "App móvil + web", en: "Mobile + web app" },
    role: { es: "Fullstack · UX · Mobile", en: "Fullstack · UX · Mobile" },
    summary: {
      es: "Stock, ventas, recetas y costeo para comercios de comida. Móvil offline-first + web sincronizadas.",
      en: "Stock, sales, recipes and costing for food businesses. Offline-first mobile + synced web.",
    },
    problem: {
      es: "Un comercio de comida no sabe cuál es su margen real. Pierde plata en mermas, no sabe qué reponer.",
      en: "A food business doesn't know its real margin. Loses money on waste, doesn't know what to restock.",
    },
    solution: {
      es: "Recetas con costeo automático, stock que se descuenta en cada venta, alertas de reposición.",
      en: "Recipes with auto-costing, stock that deducts on every sale, restock alerts.",
    },
    stack: [
      "React Native",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Node.js",
      "Expo",
    ],
    highlights: {
      es: [
        { t: "Offline-first", d: "La cocina no siempre tiene internet" },
        { t: "Costeo automático", d: "Cambiás un insumo, se recalcula todo" },
        { t: "Sync móvil/web", d: "Mozos en el teléfono, dueño en la PC" },
        { t: "Alertas de stock", d: "Push notification cuando falta algo" },
      ],
      en: [
        { t: "Offline-first", d: "Kitchens don't always have wifi" },
        {
          t: "Auto costing",
          d: "Change one ingredient, all recipes recompute",
        },
        { t: "Mobile/web sync", d: "Waiters on phones, owner on PC" },
        { t: "Stock alerts", d: "Push notifications when low" },
      ],
    },
    stats: [
      { k: "Platforms", v: "iOS/And/Web" },
      { k: "Recipes", v: "Unlimited" },
      { k: "Offline", v: "Full" },
      { k: "Sync", v: "Real-time" },
    ],
    color: "#6B8E4E",
    hue: "#7cff6b",
    repo: "https://github.com/AgustinLuconi",
    demo: null,
  },
  {
    id: "stock-control",
    num: "04",
    title: "Stock Control App",
    year: "2024",
    category: { es: "Herramienta de análisis", en: "Analysis tool" },
    role: { es: "Fullstack · Data viz", en: "Fullstack · Data viz" },
    summary: {
      es: "Watchlists de acciones, comparativas y análisis técnico con indicadores en vivo.",
      en: "Stock watchlists, comparisons and technical analysis with live indicators.",
    },
    problem: {
      es: "Las plataformas gratis tienen UI saturada. Quería algo limpio para monitorear pocos activos bien.",
      en: "Free platforms have cluttered UI. I wanted something clean to monitor a few assets well.",
    },
    solution: {
      es: "Watchlists personales, comparación lado a lado, cálculo de indicadores del lado del cliente.",
      en: "Personal watchlists, side-by-side comparison, client-side indicator calc.",
    },
    stack: ["React", "TypeScript", "D3.js", "Node.js", "Redis", "Express"],
    highlights: {
      es: [
        { t: "Datos en vivo", d: "WebSocket a múltiples proveedores" },
        { t: "Indicadores técnicos", d: "SMA, EMA, RSI, MACD, Bollinger" },
        { t: "Comparación multi-activo", d: "Hasta 8 tickers superpuestos" },
        { t: "Exportable", d: "CSV, PNG, JSON de cualquier vista" },
      ],
      en: [
        { t: "Live data", d: "WebSocket to multiple providers" },
        { t: "Technical indicators", d: "SMA, EMA, RSI, MACD, Bollinger" },
        { t: "Multi-asset compare", d: "Up to 8 overlaid tickers" },
        { t: "Exportable", d: "CSV, PNG, JSON of any view" },
      ],
    },
    stats: [
      { k: "Indicators", v: "12" },
      { k: "Providers", v: "3" },
      { k: "Tickers", v: "~200" },
      { k: "Latency", v: "<300ms" },
    ],
    color: "#C44536",
    hue: "#ff6b6b",
    repo: "https://github.com/AgustinLuconi",
    demo: null,
  },
  {
    id: "peso-argentino",
    num: "05",
    title: "Peso Argentino",
    year: "2025",
    category: { es: "Herramienta de análisis", en: "Analysis tool" },
    role: {
      es: "Fullstack · Arquitectura · IA",
      en: "Fullstack · Architecture · AI",
    },
    summary: {
      es: "Monitor económico y financiero de Argentina: dólar en vivo, mercado de capitales, bonos soberanos y estadísticas del BCRA e INDEC.",
      en: "Economic and financial monitor for Argentina: live dollar, capital markets, sovereign bonds and BCRA and INDEC statistics.",
    },
    problem: {
      es: "Los datos macroeconómicos y financieros del país están repartidos entre muchas fuentes, y juntarlos para entender el panorama lleva tiempo.",
      en: "The country's macroeconomic and financial data is spread across many sources, and putting it together to see the big picture takes time.",
    },
    solution: {
      es: "Un solo panel con cotizaciones en vivo y datos oficiales, un copiloto con IA para consultarlos, reportes en PDF y un briefing diario por correo.",
      en: "A single dashboard with live quotes and official data, an AI copilot to query it, PDF reports and a daily email briefing.",
    },
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Express", "Gemini"],
    highlights: {
      es: [
        { t: "Dólar en vivo", d: "Cotizaciones actualizadas en tiempo real" },
        {
          t: "Mercado de capitales y bonos",
          d: "Seguimiento de bonos soberanos",
        },
        { t: "Estadísticas oficiales", d: "Datos del BCRA y del INDEC" },
        { t: "Copiloto con IA", d: "Consultas sobre los datos con Gemini" },
      ],
      en: [
        { t: "Live dollar", d: "Real-time updated quotes" },
        { t: "Capital markets & bonds", d: "Sovereign bond tracking" },
        { t: "Official statistics", d: "BCRA and INDEC data" },
        { t: "AI copilot", d: "Ask questions about the data with Gemini" },
      ],
    },
    stats: [
      { k: "Modules", v: "8" },
      { k: "Backend", v: "Hexagonal" },
      { k: "AI", v: "Gemini" },
      { k: "Reports", v: "PDF" },
    ],
    color: "#8E6BB0",
    hue: "#c792ff",
    repo: "https://github.com/AgustinLuconi/Peso_Argentino",
    demo: "https://peso-argentino-delta.vercel.app/",
    shots: {
      desktop: "shots/peso-argentino-desktop.png",
      mobile: "shots/peso-argentino-mobile.png",
    },
  },
];

export const STACK = [
  {
    cat: "Frontend",
    color: "var(--color-green)",
    items: [
      { n: "React", lvl: 5 },
      { n: "Next.js", lvl: 5 },
      { n: "TypeScript", lvl: 5 },
      { n: "Tailwind", lvl: 5 },
      { n: "React Native", lvl: 4 },
    ],
  },
  {
    cat: "Backend",
    color: "var(--color-blue)",
    items: [
      { n: "Node.js", lvl: 5 },
      { n: "Express", lvl: 5 },
      { n: "Python", lvl: 4 },
      { n: "REST APIs", lvl: 5 },
      { n: "WebSockets", lvl: 4 },
    ],
  },
  {
    cat: "Database",
    color: "var(--color-amber)",
    items: [
      { n: "PostgreSQL", lvl: 5 },
      { n: "Prisma", lvl: 5 },
      { n: "Redis", lvl: 4 },
      { n: "SQL", lvl: 5 },
    ],
  },
  {
    cat: "Design",
    color: "var(--color-pink)",
    items: [
      { n: "Figma", lvl: 5 },
      { n: "UI Design", lvl: 5 },
      { n: "Design Systems", lvl: 4 },
    ],
  },
  {
    cat: "DevOps",
    color: "var(--color-purple)",
    items: [
      { n: "Git", lvl: 5 },
      { n: "Docker", lvl: 4 },
      { n: "Linux", lvl: 4 },
      { n: "Vercel", lvl: 5 },
      { n: "CI/CD", lvl: 4 },
    ],
  },
];

export const SERVICES = [
  {
    id: "fullstack",
    icon: "◆",
    color: "var(--color-green)",
    title: { es: "Desarrollo fullstack", en: "Fullstack development" },
    desc: {
      es: "Producto completo — DB, API, frontend e interfaz — con arquitectura pensada para escalar.",
      en: "End-to-end product — DB, API, frontend and UI — with architecture built to scale.",
    },
  },
  {
    id: "systems",
    icon: "▲",
    color: "var(--color-blue)",
    title: { es: "Sistemas internos", en: "Internal systems" },
    desc: {
      es: "Paneles, ERPs a medida, inventario. Herramientas que reemplazan planillas de Excel.",
      en: "Dashboards, custom ERPs, inventory. Tools that replace spreadsheets.",
    },
  },
  {
    id: "interfaces",
    icon: "●",
    color: "var(--color-pink)",
    title: { es: "Diseño de interfaces", en: "Interface design" },
    desc: {
      es: "Diseño e implementación: wireframes, prototipos, sistemas y código listo para producción.",
      en: "Design and implementation: wireframes, prototypes, systems and production-ready code.",
    },
  },
  {
    id: "data",
    icon: "■",
    color: "var(--color-amber)",
    title: { es: "Datos y APIs", en: "Data & APIs" },
    desc: {
      es: "Integraciones, scraping, pipelines y APIs propias. Normalización y visualización.",
      en: "Integrations, scraping, pipelines and custom APIs. Normalization and viz.",
    },
  },
];

export const TIMELINE = [
  {
    year: "2024",
    title: { es: "Primer proyecto real", en: "First real project" },
    desc: {
      es: "Stock Control App — arranco con análisis financiero.",
      en: "Stock Control App — started with financial analysis.",
    },
  },
  {
    year: "2025",
    title: { es: "Sistema de casa de cambio", en: "Exchange house system" },
    desc: {
      es: "Primer sistema en producción con usuarios reales.",
      en: "First production system with real users.",
    },
  },
  {
    year: "2025",
    title: { es: "¿A cuánto está?", en: "How much is it?" },
    desc: {
      es: "Web app pública, scraping, datos a escala.",
      en: "Public web app, scraping, data at scale.",
    },
  },
  {
    year: "2025",
    title: { es: "Control de Comida (mobile)", en: "Food Control (mobile)" },
    desc: {
      es: "Primera app móvil, React Native.",
      en: "First mobile app, React Native.",
    },
  },
  {
    year: "2026",
    title: { es: "Buscando primer rol", en: "Looking for first role" },
    desc: {
      es: "Listo para sumarme a un equipo.",
      en: "Ready to join a team.",
    },
  },
];

export const PRINCIPLES = [
  {
    n: "01",
    t: {
      es: "El código se escribe una vez, se lee mil",
      en: "Code is written once, read a thousand times",
    },
    d: {
      es: "Prefiero código claro sobre código ingenioso. El próximo que lo lea — quizás yo — me lo agradece.",
      en: "I prefer clear code over clever code. Whoever reads it next — maybe me — will thank me.",
    },
  },
  {
    n: "02",
    t: { es: "Entender antes de construir", en: "Understand before you build" },
    d: {
      es: "El 80% del problema es entender qué se necesita. El otro 20% es escribir.",
      en: "80% of the problem is understanding what's needed. The other 20% is writing.",
    },
  },
  {
    n: "03",
    t: { es: "Datos primero", en: "Data first" },
    d: {
      es: "Si el modelo de datos es correcto, el resto fluye. Si está mal, ningún framework lo salva.",
      en: "If the data model is right, the rest flows. If it's wrong, no framework saves it.",
    },
  },
  {
    n: "04",
    t: { es: "Mostrar el producto", en: "Ship the product" },
    d: {
      es: "Un proyecto terminado y en producción vale diez prototipos perfectos en la carpeta.",
      en: "One finished and shipped project beats ten perfect prototypes sitting in a folder.",
    },
  },
];

export const UI = {
  navHome: { es: "Inicio", en: "Home" },
  navAbout: { es: "Sobre mí", en: "About" },
  navWork: { es: "Proyectos", en: "Work" },
  navStack: { es: "Stack", en: "Stack" },
  navServices: { es: "Servicios", en: "Services" },
  navContact: { es: "Contacto", en: "Contact" },
  cta: { es: "Trabajemos juntos", en: "Let's work together" },
  downloadCV: { es: "Descargar CV", en: "Download CV" },
  viewProject: { es: "Ver proyecto", en: "View project" },
  back: { es: "Volver", en: "Back" },
  overview: { es: "Resumen", en: "Overview" },
  highlights: { es: "Destacados", en: "Highlights" },
  problem: { es: "El problema", en: "The problem" },
  solution: { es: "La solución", en: "The solution" },
  stats: { es: "Métricas", en: "Metrics" },
  stack: { es: "Stack técnico", en: "Tech stack" },
  next: { es: "Siguiente", en: "Next" },
  viewCode: { es: "Ver código", en: "View code" },
  liveDemo: { es: "Demo en vivo", en: "Live demo" },
  name: { es: "Nombre", en: "Name" },
  message: { es: "Mensaje", en: "Message" },
  subject: { es: "Asunto", en: "Subject" },
  send: { es: "Enviar", en: "Send" },
  sending: { es: "Enviando...", en: "Sending..." },
  sent: { es: "¡Enviado!", en: "Sent!" },
};

// Poné acá la URL del PDF (por ej. "/cv.pdf" si lo copiás a /public) y aparecen los botones de CV.
export const CV_URL = "/CV_Agustin_Luconi.pdf";

export const ALSO_COMFORTABLE = [
  "Jest",
  "Playwright",
  "GraphQL",
  "tRPC",
  "Zod",
  "Zustand",
  "Framer Motion",
  "Stripe",
  "AWS S3",
  "Supabase",
  "Socket.io",
  "PM2",
  "Nginx",
  "Cloudflare",
];

export const TIMELINE_HASHES = [
  "a3f2b9e",
  "b71c40d",
  "c95e1a2",
  "d08f37b",
  "e4a6c15",
];
