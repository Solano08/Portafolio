// Todo el contenido editable del portafolio vive en este archivo.

export type ServiceId = "landing" | "web" | "ecommerce" | "app" | "ia" | "redesign";
export type ProjectCategory = "web" | "ecommerce" | "app" | "ia";
export type CoverKind = "landing" | "shop" | "dashboard" | "chat" | "listings" | "booking";
export type SocialIcon = "github" | "linkedin" | "instagram";

export const site = {
  name: "David Solano",
  firstName: "David",
  lastName: "Solano",
  role: "Desarrollador de Software",
  alias: "Vibe Coder",
  year: 2026,
  email: "hola@davidsolano.dev",
  /** Número en formato internacional, solo dígitos (ej. 573001234567). */
  whatsapp: "570000000000",
  location: "Remoto · Latinoamérica",
  available: true,
  responseTime: "menos de 24 h",
  /** Opcional: endpoint de Formspree / Web3Forms. Si está vacío, el formulario abre el correo. */
  formEndpoint: "",
  /** Opcional: ruta a tu foto (ej. "/david.jpg" dentro de /public). */
  photo: "",
  socials: [
    { label: "GitHub", href: "https://github.com/", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
    { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
  ] satisfies { label: string; href: string; icon: SocialIcon }[],
};

export type NavItem = { path: string; label: string; index: string; title: string };

export const navigation: NavItem[] = [
  { path: "/", label: "Inicio", index: "01", title: "Bienvenido" },
  { path: "/sobre-mi", label: "Sobre mí", index: "02", title: "Sobre mí" },
  { path: "/proyectos", label: "Proyectos", index: "03", title: "Proyectos" },
  { path: "/contacto", label: "Contacto", index: "04", title: "Contacto" },
];

/* ------------------------------------------------------------------ */
/* Inicio                                                              */
/* ------------------------------------------------------------------ */

export const hero = {
  tagline:
    "Creo páginas web y aplicaciones con inteligencia artificial. Tu idea, convertida en un producto digital moderno, rápido y listo para crecer.",
  pillars: [
    { title: "Páginas web", caption: "Landing · Corporativas", service: "web" },
    { title: "Tiendas online", caption: "E-commerce", service: "ecommerce" },
    { title: "Apps a medida", caption: "Web apps · SaaS", service: "app" },
    { title: "Soluciones con IA", caption: "Chatbots · Automatización", service: "ia" },
  ] satisfies { title: string; caption: string; service: ServiceId }[],
};

export type Service = {
  id: ServiceId;
  title: string;
  description: string;
  features: string[];
};

export const services: Service[] = [
  {
    id: "landing",
    title: "Landing pages",
    description: "Páginas de alto impacto diseñadas para convertir visitas en clientes desde el primer scroll.",
    features: ["Diseño a medida", "Animaciones", "SEO", "Formularios"],
  },
  {
    id: "web",
    title: "Sitios web",
    description: "La presencia digital completa de tu negocio: profesional, rápida y fácil de actualizar.",
    features: ["Multipágina", "Blog", "Responsive", "Analítica"],
  },
  {
    id: "ecommerce",
    title: "Tiendas online",
    description: "Vende 24/7 con catálogo, carrito, pagos en línea y un panel para gestionar tus pedidos.",
    features: ["Catálogo", "Pagos", "Inventario", "Envíos"],
  },
  {
    id: "app",
    title: "Aplicaciones web",
    description: "Plataformas, dashboards y SaaS con usuarios, base de datos y paneles de control.",
    features: ["Login", "Base de datos", "Dashboards", "APIs"],
  },
  {
    id: "ia",
    title: "Soluciones con IA",
    description: "Chatbots y automatizaciones que atienden a tus clientes y eliminan tareas repetitivas.",
    features: ["Chatbots", "Asistentes", "Automatización", "Integraciones"],
  },
  {
    id: "redesign",
    title: "Rediseño y optimización",
    description: "Moderniza tu sitio actual: mejor diseño, más velocidad y mejor posicionamiento en Google.",
    features: ["UI moderna", "Velocidad", "SEO técnico", "Accesibilidad"],
  },
];

export const process = [
  {
    title: "Descubrimiento",
    tag: "Llamada gratuita",
    description: "Hablamos de tu idea, tus objetivos y tu público. Defino alcance, tiempos y una propuesta clara.",
  },
  {
    title: "Diseño",
    tag: "Prototipo",
    description: "Creo la propuesta visual y un prototipo para validar la experiencia antes de construir.",
  },
  {
    title: "Desarrollo con IA",
    tag: "Vibe coding",
    description: "Construyo con IA de última generación y reviso cada detalle para garantizar calidad profesional.",
  },
  {
    title: "Lanzamiento",
    tag: "Soporte",
    description: "Publico tu proyecto con dominio, analítica y SEO, y te acompaño después de la entrega.",
  },
];

/* ------------------------------------------------------------------ */
/* Sobre mí                                                            */
/* ------------------------------------------------------------------ */

export const about = {
  heading: "Hola, soy David. Diseño y desarrollo la web del futuro *con IA*.",
  intro:
    "Soy desarrollador de software y vibe coder: combino criterio técnico, diseño y las herramientas de inteligencia artificial más avanzadas para crear sitios y aplicaciones web en tiempo récord.",
  story: [
    "Siempre me apasionó la tecnología y la idea de construir cosas desde cero. Cuando la inteligencia artificial cambió la forma de programar, encontré mi lugar: usar la IA como copiloto para crear productos digitales más rápido y con mejor calidad.",
    "Hoy ayudo a emprendedores, marcas y empresas a llevar sus ideas a internet: desde una landing page que vende, hasta aplicaciones completas con base de datos, pagos e inteligencia artificial integrada.",
    "Mi objetivo es simple: que tengas un producto digital del que te sientas orgulloso, sin procesos eternos ni presupuestos imposibles.",
  ],
  stats: [
    { value: 20, prefix: "+", suffix: "", label: "Proyectos entregados" },
    { value: 15, prefix: "+", suffix: "", label: "Clientes satisfechos" },
    { value: 24, prefix: "<", suffix: "h", label: "Tiempo de respuesta" },
    { value: 100, prefix: "", suffix: "%", label: "Código y accesos para ti" },
  ],
  vibe: {
    heading: "¿Qué es el *vibe coding*?",
    text: "Es una nueva forma de crear software: describo lo que tu proyecto necesita y trabajo junto a modelos de IA que escriben código a gran velocidad. Mi trabajo es dirigir, revisar, probar y pulir cada detalle. El resultado es software de calidad profesional, en menos tiempo y a un mejor precio.",
    steps: [
      { title: "Tú compartes la visión", description: "Me cuentas tu idea, tu negocio y lo que necesitas lograr." },
      { title: "La IA acelera el código", description: "Uso modelos de IA para construir en días lo que antes tomaba meses." },
      { title: "Yo dirijo y perfecciono", description: "Superviso la arquitectura, el diseño, la seguridad y cada detalle." },
    ],
  },
  benefits: [
    { title: "Velocidad", description: "Lanzamientos en semanas, no en meses." },
    { title: "Precio justo", description: "Menos horas de desarrollo, mejor inversión." },
    { title: "Calidad", description: "Código revisado y probado por un desarrollador." },
    { title: "Iteración", description: "Cambios rápidos mientras ves tu proyecto crecer." },
  ],
  stack: [
    { group: "Desarrollo", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Node.js", "HTML & CSS"] },
    { group: "Datos y backend", items: ["Supabase", "PostgreSQL", "Firebase", "APIs REST", "Stripe"] },
    { group: "IA y vibe coding", items: ["Cursor", "Claude", "ChatGPT", "v0", "Lovable", "GitHub Copilot"] },
    { group: "Diseño y deploy", items: ["Figma", "Framer Motion", "Vercel", "Netlify", "GitHub"] },
  ],
  principles: [
    { title: "Comunicación clara", description: "Sabrás en todo momento en qué punto está tu proyecto y qué sigue." },
    { title: "Diseño con propósito", description: "Cada elemento está pensado para que tu negocio crezca, no solo para verse bien." },
    { title: "Rendimiento primero", description: "Sitios rápidos, optimizados para móviles y para aparecer en Google." },
    { title: "Acompañamiento real", description: "Tu proyecto no termina en la entrega: te acompaño para que siga evolucionando." },
  ],
};

/* ------------------------------------------------------------------ */
/* Proyectos                                                           */
/* ------------------------------------------------------------------ */

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  year: number;
  summary: string;
  description: string;
  role: string;
  stack: string[];
  highlights: string[];
  service: ServiceId;
  url?: string;
  /** Opcional: captura real del proyecto (ej. "/proyectos/nebula.jpg" dentro de /public). */
  image?: string;
  cover: { kind: CoverKind; domain: string; accent: string; accent2: string };
};

export const projectCategories: { id: ProjectCategory | "all"; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "web", label: "Web" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "app", label: "Apps" },
  { id: "ia", label: "IA" },
];

export const categoryLabel: Record<ProjectCategory, string> = {
  web: "Sitio web",
  ecommerce: "E-commerce",
  app: "App web",
  ia: "Inteligencia artificial",
};

export const projects: Project[] = [
  {
    id: "nebula-studio",
    title: "Nébula Studio",
    category: "web",
    year: 2026,
    summary: "Landing page inmersiva para una agencia creativa.",
    description:
      "Una landing page con animaciones al hacer scroll, secciones de servicios y un formulario de contacto conectado al CRM de la agencia. Diseñada para transmitir creatividad y convertir visitas en reuniones.",
    role: "Diseño UI · Desarrollo · Animaciones",
    stack: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
    highlights: ["Animaciones fluidas a 60 fps", "Formulario conectado al CRM", "Optimizada para SEO y móviles"],
    service: "landing",
    cover: { kind: "landing", domain: "nebulastudio.co", accent: "#7b61ff", accent2: "#2a97ff" },
  },
  {
    id: "cafe-origen",
    title: "Café Origen",
    category: "ecommerce",
    year: 2026,
    summary: "Tienda online de café de especialidad.",
    description:
      "E-commerce completo con catálogo, suscripciones mensuales, pagos en línea y panel de pedidos. La marca pasó de vender solo por redes sociales a tener su propia tienda 24/7.",
    role: "E-commerce · Pasarela de pagos",
    stack: ["Next.js", "Stripe", "Supabase", "Tailwind CSS"],
    highlights: ["Pagos y suscripciones con Stripe", "Panel de pedidos e inventario", "Checkout en menos de 1 minuto"],
    service: "ecommerce",
    cover: { kind: "shop", domain: "cafeorigen.shop", accent: "#ffb224", accent2: "#c2622d" },
  },
  {
    id: "fittrack",
    title: "FitTrack Pro",
    category: "app",
    year: 2025,
    summary: "App web para entrenadores y sus clientes.",
    description:
      "Plataforma donde los entrenadores crean rutinas, registran el progreso de sus clientes y visualizan métricas en dashboards. Incluye autenticación, roles y reportes descargables.",
    role: "Producto · Full-stack",
    stack: ["Next.js", "TypeScript", "Supabase", "Recharts"],
    highlights: ["Roles de entrenador y cliente", "Dashboards en tiempo real", "Reportes en PDF"],
    service: "app",
    cover: { kind: "dashboard", domain: "app.fittrack.pro", accent: "#3ee08f", accent2: "#2a97ff" },
  },
  {
    id: "lexia",
    title: "LexIA",
    category: "ia",
    year: 2025,
    summary: "Asistente con IA para un despacho de abogados.",
    description:
      "Chatbot entrenado con la información del despacho que responde preguntas frecuentes, agenda consultas y deriva los casos complejos a un abogado. Atiende clientes las 24 horas.",
    role: "IA · Integraciones",
    stack: ["OpenAI", "Node.js", "Supabase", "WhatsApp API"],
    highlights: ["Respuestas basadas en documentos propios", "Agenda consultas automáticamente", "Integrado con WhatsApp"],
    service: "ia",
    cover: { kind: "chat", domain: "lexia.legal", accent: "#5ad6ff", accent2: "#2a5bff" },
  },
  {
    id: "horizonte",
    title: "Horizonte Inmobiliaria",
    category: "web",
    year: 2025,
    summary: "Portal inmobiliario con buscador y mapa.",
    description:
      "Sitio web con buscador de propiedades por filtros, mapa interactivo, fichas detalladas y contacto directo con asesores. Los asesores administran las propiedades desde un panel sencillo.",
    role: "Diseño · Desarrollo · CMS",
    stack: ["Next.js", "Mapbox", "Sanity", "Vercel"],
    highlights: ["Búsqueda por filtros y mapa", "Panel para asesores", "Carga ultra rápida de imágenes"],
    service: "web",
    cover: { kind: "listings", domain: "horizonte.homes", accent: "#2ad4c4", accent2: "#2a97ff" },
  },
  {
    id: "sonrisa",
    title: "Sonrisa Clínica Dental",
    category: "app",
    year: 2025,
    summary: "Sistema de reservas en línea para una clínica.",
    description:
      "Sistema de citas en línea con calendario en tiempo real, recordatorios automáticos y un panel para que la clínica gestione su agenda. Las inasistencias se redujeron gracias a los recordatorios.",
    role: "App web · Automatización",
    stack: ["React", "Supabase", "Resend", "Tailwind CSS"],
    highlights: ["Reservas 24/7", "Recordatorios automáticos", "Agenda para varios especialistas"],
    service: "app",
    cover: { kind: "booking", domain: "sonrisa.clinic", accent: "#8fd3ff", accent2: "#6f7bff" },
  },
];

/* ------------------------------------------------------------------ */
/* Contacto                                                            */
/* ------------------------------------------------------------------ */

export const contact = {
  heading: "Hablemos de tu *próximo* proyecto.",
  intro:
    "Cuéntame tu idea: te responderé en menos de 24 horas con los siguientes pasos y una propuesta clara, sin compromiso.",
  projectTypes: [
    { id: "landing", label: "Landing page" },
    { id: "web", label: "Sitio web" },
    { id: "ecommerce", label: "Tienda online" },
    { id: "app", label: "App web" },
    { id: "ia", label: "Solución con IA" },
    { id: "redesign", label: "Rediseño" },
    { id: "otro", label: "Otro" },
  ],
  budgets: ["Menos de $500", "$500 – $1.500", "$1.500 – $3.000", "Más de $3.000", "Por definir"],
  timelines: ["Lo antes posible", "En 1 mes", "En 2 – 3 meses", "Soy flexible"],
  nextSteps: [
    { title: "Te respondo", description: `En ${site.responseTime} recibes mi respuesta con preguntas clave.` },
    { title: "Llamada breve", description: "Agendamos 20 minutos para entender bien tu proyecto." },
    { title: "Propuesta clara", description: "Recibes alcance, tiempos y precio cerrado. Sin sorpresas." },
  ],
  faq: [
    {
      q: "¿Cuánto cuesta una página web?",
      a: "Depende del alcance. Una landing page tiene un costo muy accesible y un sitio completo o una app se cotizan según sus funcionalidades. Te envío una cotización detallada y sin compromiso en menos de 24 horas.",
    },
    {
      q: "¿Cuánto tiempo tarda mi proyecto?",
      a: "Gracias al desarrollo con IA, una landing page puede estar lista en pocos días y un sitio web completo en un par de semanas. Las aplicaciones a medida dependen de su complejidad; siempre te doy fechas claras desde el inicio.",
    },
    {
      q: "¿Qué es el vibe coding y es confiable?",
      a: "Es desarrollar apoyándome en inteligencia artificial para escribir código mucho más rápido. Yo diseño la arquitectura y reviso, pruebo y pulo todo: obtienes la velocidad de la IA con el criterio de un desarrollador.",
    },
    {
      q: "¿El sitio web será mío?",
      a: "Sí. Al finalizar te entrego el código, los accesos y el dominio a tu nombre. Tu proyecto te pertenece al 100%.",
    },
    {
      q: "¿Ofreces mantenimiento después de la entrega?",
      a: "Sí. Tengo planes de soporte mensual para actualizaciones, mejoras, copias de seguridad y monitoreo, para que no tengas que preocuparte por nada técnico.",
    },
    {
      q: "¿Cómo es la forma de pago?",
      a: "Trabajo con un anticipo para iniciar y el saldo contra entrega. Acordamos juntos el método de pago que te resulte más cómodo, también para clientes internacionales.",
    },
  ],
};
