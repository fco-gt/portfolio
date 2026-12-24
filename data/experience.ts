export type Locale = "es" | "en";

type LocalizedText = Record<Locale, string>;

export interface ExperienceEntry {
  company: string;
  position: LocalizedText;
  period: LocalizedText;
  location: string;
  modalities: string[];
  description: LocalizedText;
  achievements: Record<Locale, string[]>;
  technologies: string[];
  current?: boolean;
}

export function localize<T>(values: Record<Locale, T>, locale: string): T {
  return values[locale === "en" ? "en" : "es"];
}

/**
 * Single source of truth for the experience timeline.
 * To add or update a role, edit one entry here; UI strings live in messages/*.json.
 */
export const experience: ExperienceEntry[] = [
  {
    company: "Redpine Solutions SpA",
    position: {
      es: "Ingeniero de Software",
      en: "Software Engineer",
    },
    period: {
      es: "Ago 2026 — Presente",
      en: "Aug 2026 — Present",
    },
    location: "Santiago, Chile",
    modalities: ["Híbrido", "Full Time"],
    description: {
      es: "Desarrollo full stack de plataformas web con portales para distintos roles, una API en Node.js e integraciones con servicios externos.",
      en: "Full stack development of web platforms with role-based portals, a Node.js API, and integrations with external services.",
    },
    achievements: {
      es: [
        "Diseñé e implementé flujos de procesamiento asíncrono por lotes (hasta 30 elementos por solicitud), con reintentos granulares y tolerancia a fallos por registro.",
        "Construí módulos de flujos de aprobación y gestión documental con control de acceso basado en roles y trazabilidad de cambios.",
        "Integré servicios externos y almacenamiento en S3 con manejo de errores, monitoreo y alertas ante fallos de comunicación.",
        "Desarrollé interfaces en React con tablas filtrables, filas expandibles y formularios por pasos, consumiendo la API con TanStack Query.",
      ],
      en: [
        "Designed and implemented asynchronous batch processing flows (up to 30 items per request), with granular retries and per-record fault tolerance.",
        "Built approval workflow and document management modules with role-based access control and change traceability.",
        "Integrated external services and S3 storage with error handling, monitoring, and alerts for communication failures.",
        "Built React interfaces with filterable tables, expandable rows, and step-by-step forms backed by TanStack Query.",
      ],
    },
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "TanStack Query",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "AWS S3",
      "Jest",
      "Git",
      "GitHub",
    ],
    current: true,
  },
  {
    company: "Sellfyn SpA",
    position: {
      es: "Desarrollador Full Stack (Orientado a Backend)",
      en: "Full Stack Developer (Backend Oriented)",
    },
    period: {
      es: "Ene 2026 — May 2026",
      en: "Jan 2026 — May 2026",
    },
    location: "Santiago, Chile",
    modalities: ["Remoto", "Contrato por proyecto"],
    description: {
      es: "Participé en el diseño y desarrollo de un SaaS de gestión de ventas e inventario con Next.js, Supabase y PostgreSQL.",
      en: "Designed and developed a sales and inventory management SaaS using Next.js, Supabase, and PostgreSQL.",
    },
    achievements: {
      es: [
        "Definí el stack inicial del producto priorizando velocidad de desarrollo, bajo costo operativo y mantenibilidad",
        "Optimicé consultas y flujos de datos en PostgreSQL/Supabase, reduciendo tiempos de carga de ~3s a menos de 0.5s",
        "Implementé autenticación JWT, protección de rutas y cookies seguras en Next.js",
        "Integré Transbank OneClick Mall para suscripciones y automatización de pagos recurrentes",
      ],
      en: [
        "Defined the initial product stack prioritizing development speed, low operational cost, and maintainability",
        "Optimized PostgreSQL/Supabase queries and data flows, reducing load times from ~3s to under 0.5s",
        "Implemented JWT authentication, route protection, and secure cookies in Next.js",
        "Integrated Transbank OneClick Mall for subscriptions and recurring payment automation",
      ],
    },
    technologies: ["Next.js", "Supabase", "PostgreSQL", "TypeScript", "JWT"],
  },
  {
    company: "Max and Beresford Orthodontists",
    position: {
      es: "Desarrollador Web (Consultoría presencial)",
      en: "Web Developer (On-site Consultancy)",
    },
    period: {
      es: "Sep 2025 — Oct 2025",
      en: "Sep 2025 — Oct 2025",
    },
    location: "Auckland, New Zealand",
    modalities: ["Hibrido", "Consultoría"],
    description: {
      es: "Consultoría presencial en Auckland — relevé requerimientos directamente con el equipo de TI y la dirección del cliente, operando completamente autónomo en inglés.",
      en: "On-site consultancy — gathered requirements directly with the client's IT team and management, operating fully autonomously in English.",
    },
    achievements: {
      es: [
        "Consultoría presencial en Auckland operando completamente autónomo en inglés con interacción directa con el cliente",
        "Desarrollé mejoras de UI priorizando accesibilidad, logrando un incremento del 15% en interacción de usuarios",
        "Optimicé el frontend alcanzando una mejora del 25% en Core Web Vitals y tiempos de carga de activos",
      ],
      en: [
        "On-site consultancy in Auckland operating completely autonomously in English with direct client interaction",
        "Developed UI improvements prioritizing accessibility, achieving a 15% increase in user interaction",
        "Optimized frontend achieving a 25% improvement in Core Web Vitals and asset load times",
      ],
    },
    technologies: ["JavaScript", "HTML", "CSS", "Accessibility", "SEO"],
  },
  {
    company: "Psiquesanacion",
    position: {
      es: "Desarrollador Full Stack (Orientado a Backend)",
      en: "Full Stack Developer (Backend Oriented)",
    },
    period: {
      es: "Jun 2025 — Ago 2025",
      en: "Jun 2025 — Aug 2025",
    },
    location: "Santiago, Chile",
    modalities: ["Remoto", "Freelance"],
    description: {
      es: "Diseñé e implementé un sistema de gestión y publicación de contenidos con Node.js, MongoDB y Astro.",
      en: "Designed and implemented a content management and publishing system with Node.js, MongoDB, and Astro.",
    },
    achievements: {
      es: [
        "Diseñé APIs REST para consumo desacoplado desde un frontend en Astro",
        "Integré Cloudinary para almacenamiento, transformación y entrega optimizada de imágenes",
        "Implementé autenticación y control de acceso basado en JWT para operaciones administrativas",
        "Configuré pipelines de despliegue automatizado con GitHub Actions para estandarizar CI/CD",
        "Desarrollé el frontend en Astro alcanzando puntuaciones superiores a 90/100 en rendimiento y SEO técnico",
      ],
      en: [
        "Designed REST APIs for decoupled consumption from an Astro frontend",
        "Integrated Cloudinary for optimized image storage, transformation, and delivery",
        "Implemented JWT-based authentication and access control for administrative operations",
        "Set up automated deployment pipelines with GitHub Actions for CI/CD standardization",
        "Built the Astro frontend achieving 90+/100 Lighthouse scores in performance and SEO",
      ],
    },
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "Cloudinary",
      "Astro",
      "GitHub Actions",
    ],
  },
  {
    company: "BrandBits Agency",
    position: {
      es: "Práctica Profesional — Desarrollo Web",
      en: "Professional Internship — Web Development",
    },
    period: {
      es: "Feb 2025 — May 2025",
      en: "Feb 2025 — May 2025",
    },
    location: "Santiago, Chile",
    modalities: ["Hibrido", "Practica profesional"],
    description: {
      es: "Participé en el mantenimiento y mejora de funcionalidades web existentes, colaborando en nuevas características y corrección de incidencias.",
      en: "Participated in maintenance and improvement of existing web platforms, collaborating on new features and bug fixes.",
    },
    achievements: {
      es: [
        "Participé en el mantenimiento y mejora de funcionalidades web existentes, colaborando en nuevas características y corrección de incidencias",
        "Integré APIs de terceros y webhooks para automatizar flujos internos y sincronización de datos entre servicios",
        "Trabajé junto a equipos de diseño y marketing en la implementación de funcionalidades alineadas con requerimientos de producto y UX",
      ],
      en: [
        "Maintained and improved existing web functionalities, collaborating on new features and bug fixes",
        "Integrated third-party APIs and webhooks to automate internal flows and data synchronization",
        "Worked alongside design and marketing teams on product-aligned feature implementation",
      ],
    },
    technologies: ["HTML", "JavaScript", "APIs", "Webhooks"],
  },
  {
    company: "Otec AGIS SpA",
    position: {
      es: "Desarrollador Full Stack (Orientado a Backend)",
      en: "Full Stack Developer (Backend Oriented)",
    },
    period: {
      es: "Sep 2024 — Ene 2025",
      en: "Sep 2024 — Jan 2025",
    },
    location: "Santiago, Chile",
    modalities: ["Remoto", "Contrato por proyecto"],
    description: {
      es: "Implementé integraciones backend con la API REST de WooCommerce para sincronización de productos, pedidos y usuarios.",
      en: "Implemented backend integrations with WooCommerce REST API for product, order, and user synchronization.",
    },
    achievements: {
      es: [
        "Implementé integraciones backend con la API REST de WooCommerce para sincronización de productos, pedidos y usuarios entre servicios",
        "Desarrollé endpoints protegidos con JWT para flujos de autenticación y autorización en integraciones internas",
        "Optimicé procesos de sincronización usando paginación, batching y estrategias de retry para consistencia de datos",
        "Configuré pipelines CI/CD para automatizar despliegues y reducir errores operacionales asociados a procesos manuales",
      ],
      en: [
        "Implemented WooCommerce REST API integrations for product, order, and user sync between services",
        "Developed JWT-protected endpoints for authentication and authorization flows in internal integrations",
        "Optimized sync processes using pagination, batching, and retry strategies for data consistency",
        "Set up CI/CD pipelines to automate deployments and reduce operational errors from manual processes",
      ],
    },
    technologies: ["Node.js", "WooCommerce API", "SQL", "JWT", "CI/CD"],
  },
];
