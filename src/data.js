export const AGUSTIN = {
  name: "Agustín Luconi",
  handle: "agustin.luconi",
  email: "agusluconi06@gmail.com",
  linkedin: "linkedin.com/in/agustin-luconi",
  linkedinUrl: "https://www.linkedin.com/in/agustin-luconi",
  github: "github.com/AgustinLuconi",
  githubUrl: "https://github.com/AgustinLuconi",
  sourceUrl: "https://github.com/AgustinLuconi/AgustinLuconi.github.io",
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
    thumb: "shots/casa-cambio-cuentas.webp",
    repo: "https://github.com/AgustinLuconi/Casa_de_Cambio_DEMO",
    demo: "https://agustinluconi.github.io/Casa_de_Cambio_DEMO/",
    embed: { url: "https://agustinluconi.github.io/Casa_de_Cambio_DEMO/", minWidth: 1024 },
    demoNote: {
      es: "Demo web de la aplicación de escritorio: corre en el navegador con datos ficticios, que se reinician al recargar. Entrá con cualquier usuario y contraseña. El repositorio incluye además la arquitectura real en C# y Avalonia, con servicios en memoria.",
      en: "Web demo of the desktop application: it runs in the browser with fictitious data that resets on reload. Sign in with any username and password. The repository also includes the real C# and Avalonia architecture, with in-memory services.",
    },
    shots: {
      gallery: [
        {
          src: "shots/casa-cambio-cuentas.webp",
          es: "Cuentas: listado por tipo (efectivo, clientes, generales) con saldos por moneda, filtros y acceso al detalle.",
          en: "Accounts: list by type (cash, clients, general) with balances per currency, filters and access to the detail.",
        },
        {
          src: "shots/casa-cambio-compra.webp",
          es: "Compra de divisa: formulario con cotización, cuenta que acredita y cuenta que debita.",
          en: "Currency purchase: form with exchange rate, crediting account and debiting account.",
        },
        {
          src: "shots/casa-cambio-movimientos.webp",
          es: "Movimientos y operaciones: libro de partida doble con filtros y exportación a PDF y Excel.",
          en: "Movements and operations: double-entry ledger with filters and PDF and Excel export.",
        },
        {
          src: "shots/casa-cambio-arqueo.webp",
          es: "Arqueo de caja: conteo físico por moneda; las diferencias generan ajustes de sobrante o faltante.",
          en: "Cash count: physical count per currency; differences generate surplus or shortage adjustments.",
        },
        {
          src: "shots/casa-cambio-cierre.webp",
          es: "Cierre de caja diario: resumen de compras y ventas, saldos y diferencias de arqueo.",
          en: "Daily cash closing: summary of purchases and sales, balances and count differences.",
        },
        {
          src: "shots/casa-cambio-posicion.webp",
          es: "Posición diaria: capital inicial y final por moneda, con la ganancia en USD recalculada al instante.",
          en: "Daily position: opening and closing capital per currency, with the USD profit recalculated instantly.",
        },
        {
          src: "shots/casa-cambio-compra-venta.webp",
          es: "Compra / Venta en una sola pantalla: ambas operaciones con cotización propia y cuenta de acreditación y débito.",
          en: "Buy / Sell in a single screen: both operations with their own rate and the account to credit and debit.",
        },
        {
          src: "shots/casa-cambio-credito-debito.webp",
          es: "Crédito / Débito: transferencias entre cuentas con cotización, sin pasar por una operación de cambio.",
          en: "Credit / Debit: transfers between accounts with an exchange rate, without a currency operation.",
        },
        {
          src: "shots/casa-cambio-reportes.webp",
          es: "Reportes: operaciones por fecha y saldos por cuenta, con exportación a CSV y PDF.",
          en: "Reports: operations by date and balances per account, exportable to CSV and PDF.",
        },
        {
          src: "shots/casa-cambio-configuracion.webp",
          es: "Configuración: tema claro/oscuro, monedas, cotizaciones del día y límites de deuda por divisa.",
          en: "Settings: light/dark theme, currencies, daily rates and per-currency debt limits.",
        },
      ],
    },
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
    thumb: "shots/a-cuanto-esta-desktop.webp",
    repo: "https://github.com/AgustinLuconi/A_Cuanto_Esta",
    demo: "https://a-cuanto-esta-eight.vercel.app/",
    shots: {
      desktop: "shots/a-cuanto-esta-desktop.webp",
      gallery: [
        {
          src: "shots/a-cuanto-esta-producto.webp",
          es: "Ficha de producto: precio por supermercado, comparación contra la inflación e historial de precios.",
          en: "Product page: price per supermarket, comparison against inflation and price history.",
        },
        {
          src: "shots/a-cuanto-esta-economia.webp",
          es: "Dashboard económico (modo oscuro): inflación, dólar blue y oficial, riesgo país y datos del INDEC.",
          en: "Economic dashboard (dark mode): inflation, blue and official dollar, country risk and INDEC data.",
        },
      ],
      mobile: "shots/a-cuanto-esta-mobile.webp",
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
          t: "Pedidos y presupuestos",
          d: "Pedidos con seña y saldo, y presupuestos para eventos que se convierten en pedidos",
        },
        {
          t: "Inventario y producción",
          d: "Stock de insumos por categoría, producción y reporte de compras",
        },
        {
          t: "Costeo, ganancia y reportes",
          d: "Margen objetivo, ganancia real con gastos y reportes de ventas en PDF",
        },
      ],
      en: [
        {
          t: "Point of sale",
          d: "Cart, clients and payment methods: cash, transfer and MercadoPago",
        },
        {
          t: "Orders and quotes",
          d: "Orders with deposit and balance, and event quotes that convert into orders",
        },
        {
          t: "Inventory and production",
          d: "Ingredient stock by category, production and purchase report",
        },
        {
          t: "Costing, profit and reports",
          d: "Target margin, real profit with expenses and PDF sales reports",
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
    thumb: "shots/myburgers-pos-inicio.webp",
    repo: "https://github.com/AgustinLuconi/Aplicacion_Venta_Comida_DEMO",
    demo: "https://agustinluconi.github.io/Aplicacion_Venta_Comida_DEMO/",
    embed: { url: "https://agustinluconi.github.io/Aplicacion_Venta_Comida_DEMO/?embed=1" },
    demoNote: {
      es: "Demo web de la aplicación real: la interfaz y la lógica de negocio son las de la app; los datos son ficticios y se guardan en memoria (al recargar vuelven al estado inicial). Entrá con cualquier email y contraseña. No incluye el backend de Firebase ni las apps nativas.",
      en: "Web demo of the real application: the interface and business logic are the app's own; the data is fictitious and kept in memory (it resets on reload). Sign in with any email and password. It does not include the Firebase backend or the native apps.",
    },
    shots: {
      phone: [
        { src: "shots/myburgers-pos-m-newsale.webp", es: "Nueva venta", en: "New sale" },
        { src: "shots/myburgers-pos-m-orders.webp", es: "Pedidos", en: "Orders" },
        { src: "shots/myburgers-pos-m-inventory.webp", es: "Inventario", en: "Inventory" },
        { src: "shots/myburgers-pos-m-menu.webp", es: "Menú", en: "Menu" },
        { src: "shots/myburgers-pos-m-cost.webp", es: "Costeo", en: "Costing" },
        { src: "shots/myburgers-pos-m-sales.webp", es: "Reportes", en: "Reports" },
      ],
      gallery: [
        {
          src: "shots/myburgers-pos-inicio.webp",
          es: "Inicio: ventas del día, últimos 7 días, pedidos pendientes y ganancia real.",
          en: "Home: today's sales, last 7 days, pending orders and real profit.",
        },
        {
          src: "shots/myburgers-pos-venta.webp",
          es: "Nueva venta: catálogo con búsqueda y categorías para armar el pedido.",
          en: "New sale: catalog with search and categories to build the order.",
        },
        {
          src: "shots/myburgers-pos-pedidos.webp",
          es: "Pedidos: encargos con seña y saldo pendiente, agrupados por fecha de entrega.",
          en: "Orders: commissions with deposit and outstanding balance, grouped by delivery date.",
        },
        {
          src: "shots/myburgers-pos-reportes.webp",
          es: "Reportes de ventas: ingresos, volumen, evolución en el tiempo y cobros pendientes.",
          en: "Sales reports: revenue, volume, trend over time and pending payments.",
        },
        {
          src: "shots/myburgers-pos-stock.webp",
          es: "Inventario de insumos: stock actual y precio por unidad, con producción y reporte de compras.",
          en: "Ingredient inventory: current stock and unit price, with production and purchase report.",
        },
        {
          src: "shots/myburgers-pos-costeo.webp",
          es: "Costeo de receta: margen objetivo, costo por unidad y precio sugerido.",
          en: "Recipe costing: target margin, unit cost and suggested price.",
        },
        {
          src: "shots/myburgers-pos-menu.webp",
          es: "Catálogo de menú: productos con precio y margen de ganancia calculado por plato.",
          en: "Menu catalog: products with price and per-dish profit margin.",
        },
        {
          src: "shots/myburgers-pos-recetario.webp",
          es: "Recetario: procedimientos e ingredientes, con tiempo de preparación y porciones.",
          en: "Recipes: procedures and ingredients, with preparation time and servings.",
        },
      ],
    },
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
    thumb: "shots/peso-argentino-dashboard.webp",
    repo: "https://github.com/AgustinLuconi/Peso_Argentino",
    demo: "https://peso-argentino-delta.vercel.app/",
    shots: {
      desktop: "shots/peso-argentino-desktop.webp",
      mobile: "shots/peso-argentino-mobile.webp",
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
        {
          src: "shots/peso-argentino-dashboard.webp",
          es: "Dashboard principal: cotizaciones del dólar (oficial, libre, MEP, contado con liqui, cripto, tarjeta) con compra, venta y spread.",
          en: "Main dashboard: dollar quotes (official, blue, MEP, CCL, crypto, card) with buy, sell and spread.",
        },
        {
          src: "shots/peso-argentino-curva-lecaps.webp",
          es: "Curva de Lecaps y Boncaps: TEM, TNA y TEA por vencimiento, con liquidez inmediata y spread real contra el REM.",
          en: "Lecaps and Boncaps curve: monthly, nominal and effective rates by maturity, with immediate liquidity and real spread vs. the REM survey.",
        },
        {
          src: "shots/peso-argentino-al30.webp",
          es: "Análisis del AL30: paridad, TIR, duration y calculadora de rendimiento y flujo de fondos hasta 2030.",
          en: "AL30 analysis: parity, IRR, duration and a yield and cash-flow calculator through 2030.",
        },
        {
          src: "shots/peso-argentino-copiloto.webp",
          es: "Copiloto financiero con IA: consultas sobre macro, bonos soberanos, carry trade y régimen RIGI, con preguntas sugeridas.",
          en: "AI financial copilot: questions about macro, sovereign bonds, carry trade and the RIGI regime, with suggested prompts.",
        },
      ],
    },
  },
  {
    id: "sistema-comercial",
    num: "05",
    title: "Sistema de Gestión Comercial",
    year: "2026",
    status: "in_development",
    category: { es: "SaaS multi-comercio · En desarrollo", en: "Multi-tenant SaaS · In development" },
    role: {
      es: "Fullstack · Arquitectura · Backend",
      en: "Fullstack · Architecture · Backend",
    },
    summary: {
      es: "Sistema de gestión para comercios argentinos: catálogo con stock, proveedores, clientes y caja, pensado como producto multi-comercio con roles y, más adelante, facturación electrónica de ARCA y cobros con Mercado Pago.",
      en: "Management system for Argentine shops: catalog with stock, suppliers, customers and cash register, designed as a multi-tenant product with roles and, later, ARCA electronic invoicing and Mercado Pago payments.",
    },
    problem: {
      es: "Un comercio chico suele llevar el stock, los proveedores y los clientes en planillas sueltas, y cada dato queda desconectado de los demás.",
      en: "A small shop usually keeps stock, suppliers and customers in loose spreadsheets, and each piece of data stays disconnected from the rest.",
    },
    solution: {
      es: "Un backend multi-comercio donde cada comercio ve solo sus datos (aislamiento por Row-Level Security en PostgreSQL), con usuarios y roles de administrador y cajero, y un frontend que oculta costos y proveedores al cajero.",
      en: "A multi-tenant backend where each shop sees only its own data (Row-Level Security isolation in PostgreSQL), with admin and cashier roles, and a frontend that hides costs and suppliers from the cashier.",
    },
    stack: [
      "React",
      "TypeScript",
      "TanStack Router",
      "Tailwind CSS",
      "FastAPI",
      "PostgreSQL",
      "Docker",
    ],
    highlights: {
      es: [
        {
          t: "Aislamiento por comercio",
          d: "Row-Level Security en PostgreSQL: cada comercio ve solo sus datos",
        },
        {
          t: "Stock como libro de movimientos",
          d: "Cada ajuste queda registrado, con pruebas de concurrencia",
        },
        {
          t: "Roles y permisos",
          d: "Administrador y cajero, con campos sensibles ocultos y validados en la API",
        },
        {
          t: "Validación fiscal",
          d: "CUIT con dígito verificador y condición frente al IVA",
        },
      ],
      en: [
        {
          t: "Per-shop isolation",
          d: "Row-Level Security in PostgreSQL: each shop sees only its own data",
        },
        {
          t: "Stock as a movement ledger",
          d: "Every adjustment is recorded, with concurrency tests",
        },
        {
          t: "Roles and permissions",
          d: "Admin and cashier, with sensitive fields hidden and enforced in the API",
        },
        {
          t: "Tax validation",
          d: "CUIT with check digit and VAT status",
        },
      ],
    },
    stats: [
      { k: "Backend", v: "FastAPI" },
      { k: "Tenancy", v: "RLS" },
      { k: "Screens", v: "9" },
      { k: "Status", v: "Stage 1" },
    ],
    color: "#2F9E8A",
    hue: "#4fd6bd",
    thumb: "shots/sistema-comercial-productos.webp",
    repo: "https://github.com/AgustinLuconi/Sistema_Gestion_Comercial",
    shots: {
      gallery: [
        {
          src: "shots/sistema-comercial-productos.webp",
          es: "Productos: precio de costo y de venta, stock mínimo con alerta de stock bajo, categoría y proveedor, conectado a la API.",
          en: "Products: cost and sale price, minimum stock with a low-stock alert, category and supplier, connected to the API.",
        },
        {
          src: "shots/sistema-comercial-proveedores.webp",
          es: "Proveedores: contacto, CUIT validado y términos de pago.",
          en: "Suppliers: contact, validated CUIT and payment terms.",
        },
        {
          src: "shots/sistema-comercial-clientes.webp",
          es: "Clientes: documento (DNI o CUIT) y condición frente al IVA, con búsqueda y filtros.",
          en: "Customers: document (DNI or CUIT) and VAT status, with search and filters.",
        },
        {
          src: "shots/sistema-comercial-calculadora.webp",
          es: "Calculadora de precios: costo, percepciones de IIBB y Ganancias, margen e IVA para llegar al precio final.",
          en: "Price calculator: cost, IIBB and income tax withholdings, margin and VAT to reach the final price.",
        },
      ],
    },
  },
  {
    id: "gestion-restaurante",
    num: "06",
    title: "Gestión de Restaurante",
    year: "2026",
    status: "completed",
    category: { es: "Web app en tiempo real", en: "Real-time web app" },
    role: {
      es: "Fullstack · Backend · Tiempo real",
      en: "Fullstack · Backend · Real time",
    },
    summary: {
      es: "App web para manejar los pedidos de un restaurante de punta a punta: cliente, recepción, cocina y administración, con pantallas que se actualizan solas.",
      en: "Web app to run a restaurant's orders end to end: customer, front desk, kitchen and admin, with screens that update by themselves.",
    },
    problem: {
      es: "En un restaurante el pedido pasa por varias manos: el cliente, la caja, la cocina y otra vez la caja. Si cada uno lo anota por su lado, se pierden pedidos, se cobra mal y nadie sabe cuánto falta.",
      en: "In a restaurant an order passes through many hands: the customer, the register, the kitchen and back to the register. If each one writes it down separately, orders get lost, payments go wrong and nobody knows how long is left.",
    },
    solution: {
      es: "Un backend con FastAPI que define los estados del pedido y qué rol puede moverlo, y avisa por WebSocket a cada pantalla. Recepción cobra con vuelto y pagos parciales, cocina ve los tiempos con semáforo y el admin maneja stock, recetas, compras, caja y reportes.",
      en: "A FastAPI backend that defines the order states and which role can move each one, and notifies every screen over WebSocket. The front desk takes payments with change and partial payments, the kitchen sees times with a traffic light, and the admin manages stock, recipes, purchases, the cash register and reports.",
    },
    stack: ["React", "TypeScript", "Tailwind CSS", "FastAPI", "SQLModel", "PostgreSQL", "WebSockets", "Docker"],
    highlights: {
      es: [
        { t: "Tiempo real", d: "Cada pantalla recibe por WebSocket solo lo que le corresponde" },
        { t: "Estados y permisos", d: "Máquina de estados del pedido con reglas por rol e historial de cambios" },
        { t: "Caja y cobros", d: "Vuelto, pagos parciales, devoluciones y cierre de turno con arqueo" },
        { t: "Costos y stock", d: "Recetas que descuentan insumos, mermas, costo real contra teórico e ingeniería de menú" },
      ],
      en: [
        { t: "Real time", d: "Each screen gets only what it needs over WebSocket" },
        { t: "States and permissions", d: "Order state machine with per-role rules and change history" },
        { t: "Register and payments", d: "Change, partial payments, refunds and end-of-shift cash count" },
        { t: "Costs and stock", d: "Recipes that deduct ingredients, waste, actual vs. theoretical cost and menu engineering" },
      ],
    },
    stats: [
      { k: "Roles", v: "4" },
      { k: "Tests", v: "54" },
      { k: "Real time", v: "WS" },
      { k: "Database", v: "PG 18" },
    ],
    color: "#C2532E",
    hue: "#ff8a5c",
    thumb: "shots/gestion-restaurante-recepcion.webp",
    shots: {
      gallery: [
        {
          src: "shots/gestion-restaurante-recepcion.webp",
          es: "Recepción: pedidos por aceptar, en cocina y listos para entregar, con estado de pago y notas.",
          en: "Front desk: orders to accept, in the kitchen and ready to hand over, with payment status and notes.",
        },
        {
          src: "shots/gestion-restaurante-cobro.webp",
          es: "Cobro: efectivo, débito, crédito, transferencia o MercadoPago, con vuelto y pagos parciales.",
          en: "Payment: cash, debit, credit, transfer or MercadoPago, with change and partial payments.",
        },
        {
          src: "shots/gestion-restaurante-cocina.webp",
          es: "Cocina: pedidos por hacer y en preparación, con semáforo de tiempos y aclaraciones de cada plato.",
          en: "Kitchen: orders to do and in progress, with a time traffic light and notes for each dish.",
        },
        {
          src: "shots/gestion-restaurante-stock.webp",
          es: "Stock de insumos: mínimo por insumo, último costo y proveedor, con alerta cuando falta.",
          en: "Ingredient stock: minimum per item, last cost and supplier, with an alert when it runs low.",
        },
      ],
      phone: [
        { src: "shots/gestion-restaurante-m-menu-oscuro.webp", es: "Menú del cliente", en: "Customer menu" },
        { src: "shots/gestion-restaurante-m-menu-claro.webp", es: "Modo claro", en: "Light mode" },
      ],
    },
    privateNote: {
      es: "El código es privado. Las capturas son de la app con datos de prueba.",
      en: "The code is private. Screenshots show the app with test data.",
    },
  },
  {
    id: "babylon",
    num: "07",
    title: "Babylon",
    year: "2026",
    status: "in_development",
    category: { es: "Gestión académica · En desarrollo", en: "Academic management · In development" },
    role: {
      es: "Fullstack · Arquitectura · Integraciones",
      en: "Fullstack · Architecture · Integrations",
    },
    summary: {
      es: "Sistema de gestión académica para Babylon English Institute, un instituto de inglés real: legajos, asistencia, calificaciones, cuotas y documentos, con un acceso distinto para administración, secretaría, profesores y familias. Es mi proyecto final de carrera.",
      en: "Academic management system for Babylon English Institute, a real English school: student records, attendance, grades, fees and documents, with separate access for admin, office staff, teachers and families. It's my final degree project.",
    },
    problem: {
      es: "El instituto llevaba legajos en papel, notas y cuotas en varias planillas y los avisos a las familias por WhatsApp a mano. La información quedaba repartida y nadie la veía al día.",
      en: "The institute kept paper records, grades and fees in several spreadsheets, and sent notices to families on WhatsApp by hand. Information was scattered and nobody saw it up to date.",
    },
    solution: {
      es: "Un sistema con API en Express y Prisma, organizado por módulos con arquitectura hexagonal, y un frontend en React donde cada rol ve solo lo suyo. Suma avisos a las familias por WhatsApp y Telegram y un asistente con IA.",
      en: "A system with an Express and Prisma API, organized by modules with hexagonal architecture, and a React frontend where each role sees only its own data. It adds notices to families over WhatsApp and Telegram and an AI assistant.",
    },
    stack: ["React", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand", "Express", "Prisma", "PostgreSQL", "Docker"],
    highlights: {
      es: [
        { t: "Cuatro roles", d: "Administración, secretaría, profesores y familias, cada uno con su acceso" },
        { t: "Cuotas", d: "Control mensual de pagos con descuento automático por hermanos" },
        { t: "Avisos a las familias", d: "Mensajes por WhatsApp (API oficial vía YCloud) y por Telegram" },
        { t: "Asistente con IA", d: "Cadena de modelos de varios proveedores que pasa al siguiente si uno falla" },
      ],
      en: [
        { t: "Four roles", d: "Admin, office staff, teachers and families, each with its own access" },
        { t: "Fees", d: "Monthly payment tracking with an automatic sibling discount" },
        { t: "Notices to families", d: "Messages over WhatsApp (official API via YCloud) and Telegram" },
        { t: "AI assistant", d: "A chain of models from several providers that moves to the next one if one fails" },
      ],
    },
    stats: [
      { k: "Roles", v: "4" },
      { k: "Modules", v: "22" },
      { k: "Tests", v: "900+" },
      { k: "Backend", v: "Hexagonal" },
    ],
    color: "#3D6FB6",
    hue: "#7fb0ff",
    repo: "https://github.com/AgustinLuconi/Babylon",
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
      es: "¿A cuánto está?, MyBurgers POS, Peso Argentino, Sistema de Gestión Comercial, Gestión de Restaurante y Babylon, el sistema de gestión académica de un instituto de inglés.",
      en: "¿A cuánto está?, MyBurgers POS, Peso Argentino, Sistema de Gestión Comercial, Restaurant Management and Babylon, an academic management system for an English institute.",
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
  phoneView: { es: "en el celular", en: "on mobile" },
  interactiveDemo: { es: "Demo interactiva", en: "Interactive demo" },
  name: { es: "Nombre", en: "Name" },
  message: { es: "Mensaje", en: "Message" },
  subject: { es: "Asunto", en: "Subject" },
  send: { es: "Enviar", en: "Send" },
  openMail: { es: "abrir_mi_correo", en: "open_my_email" },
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
