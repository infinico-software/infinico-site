// ============================================================================
// RUNTIME CONFIGURATION - Single source of truth for all configurable data
// ============================================================================

export type Locale = "en" | "es";

export const LOCALES: Locale[] = ["en", "es"];
export const DEFAULT_LOCALE: Locale = "en";

// Profile type for team members
export interface Profile {
  slug: string;
  name: string;
  role: { en: string; es: string };
  email: string;
  phone: string; // International format without +
  whatsapp: string; // International format without +
  wechatId?: string; // Optional - only show WeChat button if present
  wechatQrImage?: string; // Path to WeChat QR image
  linkedin?: string;
  twitter?: string;
  github?: string;
  image?: string; // Profile photo path
  vcard: {
    firstName: string;
    lastName: string;
    organization: string;
    title: { en: string; es: string };
    website: string;
  };
}

// Project/Case type
export interface Project {
  slug: string;
  title: string;
  role: { en: string; es: string };
  scope: { en: string; es: string };
  description: { en: string; es: string };
  highlights: { en: string[]; es: string[] };
  tech?: string[];
  url: string;
  image?: string;
  featured: boolean;
}

// ============================================================================
// TEAM PROFILES
// ============================================================================

export const PROFILES: Record<string, Profile> = {
  martin: {
    slug: "martin",
    name: "Martin Bernheim",
    role: {
      en: "Founder & CEO",
      es: "Fundador & CEO",
    },
    email: "martin@infinicosoftware.com",
    phone: "59899260028",
    whatsapp: "59899260028",
    wechatId: "wxid-mbinf42-b",
    linkedin: "https://www.linkedin.com/in/martin-b-782307137",
    image: "/martin.jpg",
    vcard: {
      firstName: "Martin",
      lastName: "Bernheim",
      organization: "Infinico Software",
      title: { en: "Founder & CEO", es: "Fundador & CEO" },
      website: "https://infinicosoftware.com",
    },
  },
  felipe: {
    slug: "felipe",
    name: "Felipe Osano",
    role: {
      en: "Project Lead",
      es: "Líder de Proyectos",
    },
    email: "felipe@infinicosoftware.com",
    phone: "59891441007",
    whatsapp: "59891441007",
    // wechatId not set - button will be hidden until added
    linkedin: "https://www.linkedin.com/in/felipe-osano-875594187/",
    image: "/felipe.jpg",
    vcard: {
      firstName: "Felipe",
      lastName: "Osano",
      organization: "Infinico Software",
      title: { en: "Project Lead", es: "Líder de Proyectos" },
      website: "https://infinicosoftware.com",
    },
  },
};

// ============================================================================
// PROJECTS / CASES
// ============================================================================

export const PROJECTS: Project[] = [
  {
    slug: "nexo",
    title: "Nexo",
    role: {
      en: "Product Engineering",
      es: "Ingeniería de Producto",
    },
    scope: {
      en: "Bank Reconciliations Platform",
      es: "Plataforma de Conciliaciones Bancarias",
    },
    description: {
      en: "We built Nexo from the ground up—a reconciliations platform that processes thousands of transactions in seconds. Designed for speed, reliability, and scale.",
      es: "Construimos Nexo desde cero—una plataforma de conciliaciones que procesa miles de transacciones en segundos. Diseñada para velocidad, confiabilidad y escala.",
    },
    highlights: {
      en: [
        "Full product engineering ownership",
        "Real-time transaction processing",
        "99.9% uptime architecture",
        "Sub-second reconciliation matching",
      ],
      es: [
        "Ownership completo de ingeniería de producto",
        "Procesamiento de transacciones en tiempo real",
        "Arquitectura con 99.9% uptime",
        "Matching de conciliaciones en menos de un segundo",
      ],
    },
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Vercel"],
    url: "https://nexo.infinicosoftware.com",
    image: "/logonexo.png",
    featured: true,
  },
  {
    slug: "usados-seleccionados",
    title: "Usados Seleccionados",
    role: {
      en: "Web Platform",
      es: "Plataforma Web",
    },
    scope: {
      en: "Performance & Conversion",
      es: "Performance y Conversión",
    },
    description: {
      en: "Werner Bernheim's premium used car platform. We engineered the web experience for maximum performance and conversion—fast loads, smooth UX, and measurable results.",
      es: "La plataforma premium de autos usados de Werner Bernheim. Diseñamos la experiencia web para máxima performance y conversión—cargas rápidas, UX fluida, y resultados medibles.",
    },
    highlights: {
      en: [
        "95+ Lighthouse performance score",
        "Optimized for mobile-first browsing",
        "Fast inventory search and filtering",
        "Conversion-focused UX design",
      ],
      es: [
        "95+ en score de performance Lighthouse",
        "Optimizado para navegación mobile-first",
        "Búsqueda y filtrado rápido de inventario",
        "Diseño UX enfocado en conversión",
      ],
    },
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    url: "https://usadosseleccionados.uy",
    image: "/usadosseleccionados-screen.png",
    featured: true,
  },
  {
    slug: "buscars",
    title: "BUSCARS",
    role: {
      en: "Project Leadership",
      es: "Liderazgo de Proyecto",
    },
    scope: {
      en: "Stakeholders & Delivery with ASCOMA",
      es: "Stakeholders y Delivery con ASCOMA",
    },
    description: {
      en: "We led the project and stakeholder management for BUSCARS with ASCOMA. Our role: strategy, coordination, and delivery oversight—ensuring the vision became reality.",
      es: "Lideramos el proyecto y la gestión de stakeholders para BUSCARS con ASCOMA. Nuestro rol: estrategia, coordinación y supervisión del delivery—asegurando que la visión se hiciera realidad.",
    },
    highlights: {
      en: [
        "Strategic project leadership",
        "Stakeholder management with ASCOMA",
        "Delivery coordination and oversight",
        "Vision-to-execution alignment",
      ],
      es: [
        "Liderazgo estratégico del proyecto",
        "Gestión de stakeholders con ASCOMA",
        "Coordinación y supervisión del delivery",
        "Alineación visión-ejecución",
      ],
    },
    url: "https://buscars.uy",
    image: "/buscars-screen.png",
    featured: true,
  },
];

// ============================================================================
// COMPANY INFO
// ============================================================================

export const COMPANY = {
  name: "Infinico Software",
  domain: "infinicosoftware.com",
  email: "hello@infinicosoftware.com",
  socials: {
    linkedin: "", // Add when available
    github: "",
    twitter: "",
  },
} as const;

// ============================================================================
// VALID QR SLUGS - for redirect validation
// ============================================================================

export const VALID_QR_SLUGS = Object.keys(PROFILES);

// Helper to check if a slug is valid
export function isValidQrSlug(slug: string): boolean {
  return VALID_QR_SLUGS.includes(slug);
}
