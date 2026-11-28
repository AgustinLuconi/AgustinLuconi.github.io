export const AGUSTIN = {
  name: "Agustín Luconi",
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
    category: { es: "Sistema interno · Desktop", en: "Internal system · Desktop" },
    role: {
      es: "Fullstack · Arquitectura · UI",
      en: "Fullstack · Architecture · UI",
    },
    summary: {
      es: "Aplicación de escritorio para gestionar las operaciones de una casa de cambio: compra y venta multi-divisa, contabilidad de doble entrada, arqueo y cierre de caja.",
      en: "Desktop application to manage the operations of an exchange house: multi-currency buy and sell, double-entry bookkeeping, cash count and day closing.",
    },
    problem: {
      es: "Una casa de cambio mueve varias monedas todos los días y necesita saber, en cualquier momento, cuánto tiene de cada una, a qué costo y que la caja cierre.",
      en: "An exchange house moves several currencies every day and needs to know, at any time, how much it holds of each, at what cost, and that the cash balances.",
    },
    solution: {
      es: "Un sistema de doble entrada donde cada operación genera sus movimientos contables, con costo promedio ponderado por moneda, arqueo, cierre de caja diario y registro de auditoría.",
      en: "A double-entry system where every operation generates its accounting entries, with weighted average cost per currency, cash count, daily closing and an audit log.",
    },
    stack: [
      "C#",
      ".NET 8",
      "Avalonia UI",
      "PostgreSQL",
      "Entity Framework Core",
      "xUnit",
      "Docker",
      "QuestPDF",
    ],
    highlights: {
      es: [
        {
          t: "Contabilidad de doble entrada",
          d: "Cada operación genera sus movimientos de débito y crédito",
        },
        {
          t: "Costo promedio ponderado",
          d: "Seguimiento del precio promedio de cada moneda",
        },
        {
          t: "Arqueo y cierre de caja",
          d: "Ajustes automáticos por diferencias y bloqueo del día cerrado",
        },
        {
          t: "Auditoría",
          d: "Cada modificación queda registrada en un log de auditoría",
        },
      ],
      en: [
        {
          t: "Double-entry bookkeeping",
          d: "Every operation generates its debit and credit entries",
        },
        {
          t: "Weighted average cost",
          d: "Average price tracking for each currency",
        },
        {
          t: "Cash count and day closing",
          d: "Automatic adjustments for differences and closed-day lock",
        },
        {
          t: "Audit trail",
          d: "Every change is recorded in an audit log",
        },
      ],
    },
    stats: [
      { k: "Platform", v: "Desktop" },
      { k: "Runtime", v: ".NET 8" },
      { k: "Database", v: "PostgreSQL" },
      { k: "Version", v: "1.6" },
    ],
    color: "#D4A574",
    hue: "#ffb86b",
    repo: null,
    demo: null,
  },
  {
    id: "a-cuanto-esta",
    num: "02",
    title: "¿A cuánto está?",
    year: "2026",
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
    id: "myburgers-pos",
    num: "03",
    title: "MyBurgers POS",
    year: "2026",
    category: { es: "App móvil + web", en: "Mobile + web app" },
    role: { es: "Fullstack · UX · Mobile", en: "Fullstack · UX · Mobile" },
    summary: {
      es: "Punto de venta y gestión para un negocio de comida: ventas, menú, inventario de ingredientes, costeo de recetas y reportes, como PWA y app nativa.",
      en: "Point of sale and management for a food business: sales, menu, ingredient inventory, recipe costing and reports, as a PWA and native app.",
    },
    problem: {
      es: "Un negocio de comida necesita registrar ventas, controlar el stock de ingredientes y saber cuánto cuesta cada plato, todo desde el celular.",
      en: "A food business needs to record sales, track ingredient stock and know what each dish costs, all from a phone.",
    },
    solution: {
      es: "Una app mobile-first con punto de venta, catálogo, inventario, recetas con costeo y reportes de ventas en PDF, sincronizada en tiempo real con Firestore.",
      en: "A mobile-first app with point of sale, catalog, inventory, recipes with costing and PDF sales reports, synced in real time with Firestore.",
    },
    stack: [
      "React",
      "TypeScript",
      "Firebase",
      "Tailwind CSS",
      "Vite",
      "Capacitor",
      "Recharts",
      "jsPDF",
    ],
    highlights: {
      es: [
        {
          t: "Punto de venta",
          d: "Carrito, clientes y medios de pago: efectivo, transferencia y MercadoPago",
        },
        {
          t: "Inventario de ingredientes",
          d: "Stock por categoría y unidad de medida",
        },
        {
          t: "Recetas y costeo",
          d: "Calculadora de costos de cada receta",
        },
        {
          t: "Tiempo real y reportes",
          d: "Datos sincronizados con Firestore, gráficos y exportación a PDF",
        },
      ],
      en: [
        {
          t: "Point of sale",
          d: "Cart, clients and payment methods: cash, transfer and MercadoPago",
        },
        {
          t: "Ingredient inventory",
          d: "Stock by category and unit of measure",
        },
        {
          t: "Recipes and costing",
          d: "Cost calculator for every recipe",
        },
        {
          t: "Real time and reports",
          d: "Data synced with Firestore, charts and PDF export",
        },
      ],
    },
    stats: [
      { k: "Frontend", v: "React 19" },
      { k: "Backend", v: "Firebase" },
      { k: "Native", v: "Capacitor" },
      { k: "Version", v: "1.7" },
    ],
    color: "#6B8E4E",
    hue: "#7cff6b",
    repo: null,
    demo: null,
  },
  {
    id: "peso-argentino",
    num: "04",
    title: "Peso Argentino",
    year: "2026",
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
      gallery: [
        {
          src: "shots/peso-argentino-mercados.webp",
          es: "Mercados y renta fija: panel líder de BYMA con precio, variación, RSI y rango de 52 semanas.",
          en: "Markets and fixed income: BYMA leading panel with price, change, RSI and 52-week range.",
        },
        {
          src: "shots/peso-argentino-politico.webp",
          es: "Análisis político: índices de gobernabilidad y radar de inversiones del RIGI.",
          en: "Political analysis: governability indices and RIGI investment radar.",
        },
        {
          src: "shots/peso-argentino-feed.webp",
          es: "Intelligence Feed: noticias financieras con síntesis ejecutiva e impacto en los activos.",
          en: "Intelligence Feed: financial news with an executive summary and asset impact.",
        },
        {
          src: "shots/peso-argentino-arbitraje.webp",
          es: "Herramientas: simuladores de canje cable y de arbitraje cripto con costo efectivo.",
          en: "Tools: cable swap and crypto arbitrage simulators with effective cost.",
        },
      ],
    },
  },
];

export const STACK = [
  {
    cat: "Languages",
    color: "var(--color-green)",
    items: ["JavaScript", "TypeScript", "Python", "Dart", "Java", "C#", "HTML", "CSS"],
  },
  {
    cat: "Frontend & mobile",
    color: "var(--color-blue)",
    items: ["React", "Tailwind CSS", "Flutter", "Capacitor"],
  },
  {
    cat: "Backend",
    color: "var(--color-amber)",
    items: ["Node.js", "Express", "FastAPI", "SQLModel", "REST APIs", "JWT auth"],
  },
  {
    cat: "Databases",
    color: "var(--color-pink)",
    items: ["PostgreSQL", "MySQL", "SQLite", "SQL", "Prisma", "Firebase", "Supabase"],
  },
  {
    cat: "Tools & deploy",
    color: "var(--color-purple)",
    items: ["Git", "GitHub", "Vercel", "Docker", "Render", "Railway"],
  },
  {
    cat: "Integrations & AI",
    color: "var(--color-green)",
    items: ["WhatsApp", "Gemini", "AI coding tools"],
  },
  {
    cat: "BPM & automation",
    color: "var(--color-blue)",
    items: ["Sayges", "Bonisoft", "Process modeling"],
  },
  {
    cat: "Design & methods",
    color: "var(--color-amber)",
    items: ["OOP", "UML", "Scrum", "Clean Architecture"],
  },
];

export const SERVICES = [
  {
    id: "fullstack",
    icon: "◆",
    color: "var(--color-green)",
    title: { es: "Web y mobile", en: "Web and mobile" },
    desc: {
      es: "Aplicaciones web y mobile con React, Node.js y Flutter.",
      en: "Web and mobile applications with React, Node.js and Flutter.",
    },
  },
  {
    id: "systems",
    icon: "▲",
    color: "var(--color-blue)",
    title: { es: "Backend y datos", en: "Backend and data" },
    desc: {
      es: "APIs REST con FastAPI y Express, autenticación con JWT, bases de datos relacionales y scraping.",
      en: "REST APIs with FastAPI and Express, JWT authentication, relational databases and scraping.",
    },
  },
  {
    id: "interfaces",
    icon: "●",
    color: "var(--color-pink)",
    title: { es: "BPM y automatización", en: "BPM and automation" },
    desc: {
      es: "Modelado de procesos y automatización de tareas con Sayges y Bonisoft, con documentación para el equipo.",
      en: "Process modeling and task automation with Sayges and Bonisoft, documented for the team.",
    },
  },
  {
    id: "data",
    icon: "■",
    color: "var(--color-amber)",
    title: { es: "Integraciones e IA", en: "Integrations and AI" },
    desc: {
      es: "Integraciones con WhatsApp e inteligencia artificial, como el copiloto con Gemini de Peso Argentino.",
      en: "WhatsApp and artificial intelligence integrations, like the Gemini copilot in Peso Argentino.",
    },
  },
];

export const TIMELINE = [
  {
    year: "2024",
    title: {
      es: "Tecnicatura en Desarrollo de Software",
      en: "Software Development degree",
    },
    desc: {
      es: "Empiezo la carrera en el IES Rosario Vera Peñaloza.",
      en: "I start the degree at IES Rosario Vera Peñaloza.",
    },
  },
  {
    year: "2025",
    title: {
      es: "Pasantía en la Municipalidad de San Carlos",
      en: "Internship at the San Carlos Municipality",
    },
    desc: {
      es: "Modelado y automatización de procesos con BPM: Sayges y Bonisoft.",
      en: "Process modeling and automation with BPM: Sayges and Bonisoft.",
    },
  },
  {
    year: "2025",
    title: { es: "Sistema de casa de cambio", en: "Exchange house system" },
    desc: {
      es: "App de escritorio con C#, Avalonia y PostgreSQL.",
      en: "Desktop app with C#, Avalonia and PostgreSQL.",
    },
  },
  {
    year: "2026",
    title: { es: "Proyectos web y mobile", en: "Web and mobile projects" },
    desc: {
      es: "¿A cuánto está?, MyBurgers POS y Peso Argentino.",
      en: "¿A cuánto está?, MyBurgers POS and Peso Argentino.",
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
    t: { es: "Clean Architecture", en: "Clean Architecture" },
    d: {
      es: "Separar el dominio de los detalles. Lo apliqué en el backend hexagonal de Peso Argentino.",
      en: "Keep the domain apart from the details. I applied it in Peso Argentino's hexagonal backend.",
    },
  },
  {
    n: "02",
    t: { es: "POO y UML", en: "OOP and UML" },
    d: {
      es: "Modelar antes de programar: clases, diagramas y responsabilidades claras.",
      en: "Model before coding: classes, diagrams and clear responsibilities.",
    },
  },
  {
    n: "03",
    t: { es: "Scrum y metodologías ágiles", en: "Scrum and agile methods" },
    d: {
      es: "Trabajar en iteraciones cortas y con el equipo, entregando de a poco.",
      en: "Work in short iterations with the team, delivering in small steps.",
    },
  },
  {
    n: "04",
    t: { es: "Documentar y automatizar", en: "Document and automate" },
    d: {
      es: "En mi pasantía documenté cada automatización con instructivos y reportes para asegurar la continuidad.",
      en: "In my internship I documented every automation with guides and reports to keep operations running.",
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
  interactiveDemo: { es: "Demo interactiva", en: "Interactive demo" },
  name: { es: "Nombre", en: "Name" },
  message: { es: "Mensaje", en: "Message" },
  subject: { es: "Asunto", en: "Subject" },
  send: { es: "Enviar", en: "Send" },
  sending: { es: "Enviando...", en: "Sending..." },
  sent: { es: "¡Enviado!", en: "Sent!" },
};

// PDF del CV, servido desde /public.
export const CV_URL = "/CV_Agustin_Luconi.pdf";

export const TIMELINE_HASHES = [
  "a3f2b9e",
  "b71c40d",
  "c95e1a2",
  "d08f37b",
  "e4a6c15",
];
