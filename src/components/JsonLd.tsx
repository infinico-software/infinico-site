import { COMPANY, PROFILES, PROJECTS, Locale } from "@/config/runtime";

// ============================================================================
// JSON-LD STRUCTURED DATA COMPONENTS
// ============================================================================

interface JsonLdProps {
  data: object;
}

function JsonLdScript({ data }: JsonLdProps) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

// ============================================================================
// ORGANIZATION SCHEMA
// ============================================================================

export function OrganizationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `https://${COMPANY.domain}/#organization`,
    name: COMPANY.name,
    url: `https://${COMPANY.domain}`,
    logo: {
      "@type": "ImageObject",
      url: `https://${COMPANY.domain}/logo.png`,
      width: 200,
      height: 56,
    },
    image: `https://${COMPANY.domain}/logo.png`,
    description:
      "We build products and platforms that feel instant. Because performance is a feature.",
    email: COMPANY.email,
    sameAs: [PROFILES.martin.linkedin, PROFILES.felipe.linkedin, PROFILES.martin.github].filter(
      Boolean,
    ),
    founder: Object.values(PROFILES).map((profile) => ({
      "@type": "Person",
      name: profile.name,
      jobTitle: profile.role.en,
      url: `https://${COMPANY.domain}/${profile.slug}`,
      sameAs: [profile.linkedin, profile.twitter, profile.github].filter(Boolean),
    })),
    contactPoint: {
      "@type": "ContactPoint",
      email: COMPANY.email,
      contactType: "customer service",
      availableLanguage: ["English", "Spanish"],
    },
  };

  return <JsonLdScript data={schema} />;
}

// ============================================================================
// WEBSITE SCHEMA
// ============================================================================

export function WebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `https://${COMPANY.domain}/#website`,
    url: `https://${COMPANY.domain}`,
    name: COMPANY.name,
    description:
      "Software engineered for speed. We build products and platforms that feel instant.",
    publisher: {
      "@id": `https://${COMPANY.domain}/#organization`,
    },
    inLanguage: ["en", "es"],
  };

  return <JsonLdScript data={schema} />;
}

// ============================================================================
// BREADCRUMB SCHEMA
// ============================================================================

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbJsonLdProps {
  items: BreadcrumbItem[];
}

export function BreadcrumbJsonLd({ items }: BreadcrumbJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return <JsonLdScript data={schema} />;
}

// ============================================================================
// PERSON SCHEMA (for team members)
// ============================================================================

interface PersonJsonLdProps {
  slug: string;
  locale?: Locale;
}

export function PersonJsonLd({ slug, locale = "en" }: PersonJsonLdProps) {
  const profile = PROFILES[slug];
  if (!profile) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `https://${COMPANY.domain}/${slug}/#person`,
    name: profile.name,
    jobTitle: profile.role[locale],
    url: `https://${COMPANY.domain}/${slug}`,
    email: profile.email,
    telephone: `+${profile.phone}`,
    image: profile.image ? `https://${COMPANY.domain}${profile.image}` : undefined,
    worksFor: {
      "@id": `https://${COMPANY.domain}/#organization`,
    },
    sameAs: [profile.linkedin, profile.twitter, profile.github].filter(Boolean),
  };

  return <JsonLdScript data={schema} />;
}

// ============================================================================
// SERVICE SCHEMA (for work/projects)
// ============================================================================

interface ServiceJsonLdProps {
  locale?: Locale;
}

export function ServiceJsonLd({ locale = "en" }: ServiceJsonLdProps) {
  const services = PROJECTS.map((project) => ({
    "@type": "Service",
    name: project.title,
    description: project.description[locale],
    provider: {
      "@id": `https://${COMPANY.domain}/#organization`,
    },
    url: project.url,
    serviceType: project.scope[locale],
  }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": services,
  };

  return <JsonLdScript data={schema} />;
}

// ============================================================================
// PROFESSIONAL SERVICE SCHEMA (main services page)
// ============================================================================

export function ProfessionalServiceJsonLd({ locale = "en" }: ServiceJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `https://${COMPANY.domain}/#service`,
    name: COMPANY.name,
    url: `https://${COMPANY.domain}`,
    logo: `https://${COMPANY.domain}/logo.png`,
    image: `https://${COMPANY.domain}/logo.png`,
    description:
      locale === "es"
        ? "Creamos productos y plataformas que responden al momento. Porque la performance es parte del producto."
        : "We build products and platforms that feel instant. Because performance is a feature.",
    priceRange: "$$$",
    email: COMPANY.email,
    areaServed: {
      "@type": "Place",
      name: "Worldwide",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software Development Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Product Engineering",
            description: "Full product engineering from concept to launch",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Web Platform Development",
            description: "High-performance web applications and platforms",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Project Leadership",
            description: "Strategic project and stakeholder management",
          },
        },
      ],
    },
  };

  return <JsonLdScript data={schema} />;
}
