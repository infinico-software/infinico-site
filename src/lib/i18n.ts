import { Locale, DEFAULT_LOCALE, LOCALES } from "@/config/runtime";

// ============================================================================
// TRANSLATIONS DICTIONARY
// ============================================================================

export const translations = {
  en: {
    // Navigation
    nav: {
      home: "Home",
      work: "Work",
      about: "About",
      contact: "Contact",
    },

    // Hero
    hero: {
      title: "Software engineered for speed.",
      subtitle:
        "We design and build products that respond instantly. Because exceptional performance defines exceptional software.",
      cta: "See our work",
    },

    // Manifesto
    manifesto: {
      title: "How we think",
      items: [
        { title: "Speed is strategy", desc: "Fast software wins. Every time." },
        {
          title: "Less noise, more value",
          desc: "Every feature must justify its existence.",
        },
        {
          title: "Quality scales",
          desc: "Technical debt is a choice we refuse to make.",
        },
        {
          title: "Systems over features",
          desc: "We build foundations, not quick fixes.",
        },
      ],
    },

    // What we do
    whatWeDo: {
      title: "What we do",
      subtitle: "Engineering that moves fast",
      items: [
        {
          title: "Product Engineering",
          desc: "End-to-end product development with obsessive attention to performance.",
        },
        {
          title: "Platform Development",
          desc: "Scalable systems built for speed, reliability, and growth.",
        },
        {
          title: "Technical Leadership",
          desc: "Strategy, architecture, and delivery oversight for complex projects.",
        },
      ],
    },

    // Work
    work: {
      title: "Selected Work",
      subtitle: "Projects that showcase our craft",
      viewCase: "View case",
      allWork: "View all work",
      role: "Role",
      scope: "Scope",
      highlights: "Highlights",
      tech: "Technology",
      visitSite: "Visit site",
    },

    // Built to be fast
    builtFast: {
      title: "Built to be fast",
      subtitle:
        "Performance isn't an afterthought. It's the foundation. Every decision we make prioritizes speed.",
      stats: [
        { value: "95+", label: "Lighthouse score" },
        { value: "<1s", label: "Time to interactive" },
        { value: "0", label: "Layout shifts" },
      ],
    },

    // CTA
    cta: {
      title: "Ready to build something fast?",
      subtitle: "Let's talk about your next project.",
      button: "Get in touch",
    },

    // About
    about: {
      title: "About Infinico",
      mission: {
        title: "Mission",
        text: "To build software that respects users' time. Every millisecond matters.",
      },
      vision: {
        title: "Vision",
        text: "A world where slow software is unacceptable. Where performance is the default, not the exception.",
      },
      approach: {
        title: "Our approach",
        text: "We're engineers who care about craft. We don't just ship code. We ship experiences. Fast, reliable, beautiful experiences.",
      },
      principles: {
        title: "Principles",
        items: [
          "Performance is a feature, not a metric",
          "Simple beats complex",
          "Ship early, iterate fast",
          "Measure everything",
          "Technical debt is unacceptable",
        ],
      },
    },

    // Contact
    contact: {
      title: "Let's talk",
      subtitle:
        "Have a project in mind? We'd love to hear about it. Reach out and let's build something fast together.",
      form: {
        name: "Name",
        email: "Email",
        message: "Message",
        send: "Send message",
        sending: "Sending...",
        success: "Message sent! We'll be in touch soon.",
        error: "Something went wrong. Please try again.",
      },
      or: "Or reach out directly",
      email: "Email us",
    },

    // Profile pages (linktree)
    profile: {
      scheduleCall: "Schedule a call",
      addContact: "Add to contacts",
      whatsapp: "WhatsApp",
      wechat: "WeChat",
      wechatCopy: "Tap to copy ID",
      wechatCopied: "Copied!",
      email: "Send email",
      backToSite: "Visit infinicosoftware.com",
    },

    // Footer
    footer: {
      rights: "All rights reserved.",
      built: "Built for speed.",
    },

    // 404
    notFound: {
      title: "Page not found",
      subtitle: "The page you're looking for doesn't exist or has been moved.",
      back: "Go home",
    },
  },

  es: {
    // Navigation
    nav: {
      home: "Inicio",
      work: "Trabajo",
      about: "Nosotros",
      contact: "Contacto",
    },

    // Hero
    hero: {
      title: "Software diseñado para ser rápido.",
      subtitle:
        "Diseñamos y construimos productos que responden al instante. Porque el rendimiento excepcional define al software excepcional.",
      cta: "Ver nuestro trabajo",
    },

    // Manifesto
    manifesto: {
      title: "Cómo pensamos",
      items: [
        {
          title: "La velocidad es estrategia",
          desc: "El software rápido gana. Siempre.",
        },
        {
          title: "Menos ruido, más valor",
          desc: "Cada funcionalidad debe justificar su existencia.",
        },
        {
          title: "La calidad escala",
          desc: "La deuda técnica es una elección que no tomamos.",
        },
        {
          title: "Sistemas sobre funcionalidades",
          desc: "Construimos fundaciones sólidas, no soluciones temporales.",
        },
      ],
    },

    // What we do
    whatWeDo: {
      title: "Qué hacemos",
      subtitle: "Ingeniería que impulsa resultados",
      items: [
        {
          title: "Ingeniería de Producto",
          desc: "Desarrollo de producto end-to-end con atención obsesiva a la performance.",
        },
        {
          title: "Desarrollo de Plataformas",
          desc: "Sistemas escalables construidos para velocidad, confiabilidad y crecimiento.",
        },
        {
          title: "Liderazgo Técnico",
          desc: "Estrategia, arquitectura y supervisión del delivery para proyectos complejos.",
        },
      ],
    },

    // Work
    work: {
      title: "Trabajo Seleccionado",
      subtitle: "Proyectos que muestran nuestra artesanía",
      viewCase: "Ver caso",
      allWork: "Ver todo el trabajo",
      role: "Rol",
      scope: "Alcance",
      highlights: "Destacados",
      tech: "Tecnología",
      visitSite: "Visitar sitio",
    },

    // Built to be fast
    builtFast: {
      title: "Construido para ser rápido",
      subtitle:
        "La performance no es un pensamiento posterior. Es la fundación. Cada decisión que tomamos prioriza la velocidad.",
      stats: [
        { value: "95+", label: "Score Lighthouse" },
        { value: "<1s", label: "Tiempo a interactivo" },
        { value: "0", label: "Cambios de layout" },
      ],
    },

    // CTA
    cta: {
      title: "¿Listo para construir algo rápido?",
      subtitle: "Hablemos sobre tu próximo proyecto.",
      button: "Contactanos",
    },

    // About
    about: {
      title: "Sobre Infinico",
      mission: {
        title: "Misión",
        text: "Construir software que respete el tiempo de los usuarios. Cada milisegundo importa.",
      },
      vision: {
        title: "Visión",
        text: "Un mundo donde el software lento es inaceptable. Donde la performance es el estándar, no la excepción.",
      },
      approach: {
        title: "Nuestro enfoque",
        text: "Somos ingenieros que se preocupan por el oficio. No solo entregamos código. Entregamos experiencias. Experiencias rápidas, confiables y hermosas.",
      },
      principles: {
        title: "Principios",
        items: [
          "La performance es un feature, no una métrica",
          "Simple le gana a complejo",
          "Lanzar temprano, iterar rápido",
          "Medir todo",
          "La deuda técnica es inaceptable",
        ],
      },
    },

    // Contact
    contact: {
      title: "Hablemos",
      subtitle:
        "¿Tenés un proyecto en mente? Nos encantaría escucharlo. Escribinos y construyamos algo rápido juntos.",
      form: {
        name: "Nombre",
        email: "Email",
        message: "Mensaje",
        send: "Enviar mensaje",
        sending: "Enviando...",
        success: "¡Mensaje enviado! Te contactaremos pronto.",
        error: "Algo salió mal. Por favor intentá de nuevo.",
      },
      or: "O contactanos directamente",
      email: "Envianos un email",
    },

    // Profile pages (linktree)
    profile: {
      scheduleCall: "Agendar llamada",
      addContact: "Guardar contacto",
      whatsapp: "WhatsApp",
      wechat: "WeChat",
      wechatCopy: "Toca para copiar ID",
      wechatCopied: "¡Copiado!",
      email: "Enviar email",
      backToSite: "Visitar infinicosoftware.com",
    },

    // Footer
    footer: {
      rights: "Todos los derechos reservados.",
      built: "Construido para velocidad.",
    },

    // 404
    notFound: {
      title: "Página no encontrada",
      subtitle: "La página que buscas no existe o fue movida.",
      back: "Ir al inicio",
    },
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];

// Get translation function
export function getTranslations(locale: Locale) {
  return translations[locale] || translations[DEFAULT_LOCALE];
}

// Get locale from pathname
export function getLocaleFromPath(pathname: string): Locale {
  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0] as Locale;

  if (LOCALES.includes(firstSegment)) {
    return firstSegment;
  }

  return DEFAULT_LOCALE;
}

// Generate localized path
export function getLocalizedPath(path: string, locale: Locale): string {
  // Remove any existing locale prefix
  const cleanPath = path.replace(/^\/(en|es)/, "") || "/";
  return `/${locale}${cleanPath === "/" ? "" : cleanPath}`;
}
