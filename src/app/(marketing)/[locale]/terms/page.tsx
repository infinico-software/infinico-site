import { Metadata } from "next";
import Link from "next/link";
import { Locale, LOCALES, COMPANY } from "@/config/runtime";
import { notFound } from "next/navigation";

interface TermsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const titles = {
    en: "Terms of Service",
    es: "Términos de Servicio",
  };

  return {
    title: titles[locale as Locale] || titles.en,
    robots: {
      index: true,
      follow: true,
    },
  };
}

const content = {
  en: {
    title: "Terms of Service",
    lastUpdated: "Last updated: January 2026",
    intro: `Welcome to ${COMPANY.name}. By accessing or using our website and services, you agree to be bound by these Terms of Service. Please read them carefully.`,
    sections: [
      {
        title: "1. Acceptance of Terms",
        content: `By accessing and using this website (https://${COMPANY.domain}), you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by these terms, please do not use this website.`,
      },
      {
        title: "2. Services",
        content: `${COMPANY.name} provides software development, product engineering, and technical consulting services. The specific terms of any project or engagement will be defined in separate agreements with clients.

Our services include but are not limited to:
• Product Engineering & Development
• Web Platform Development
• Technical Leadership & Consulting
• Project Management`,
      },
      {
        title: "3. Intellectual Property",
        content: `All content on this website, including but not limited to text, graphics, logos, images, and software, is the property of ${COMPANY.name} and is protected by copyright and other intellectual property laws.

You may not:
• Reproduce, distribute, or modify any content without prior written consent
• Use our trademarks or branding without authorization
• Reverse engineer or extract source code from our website`,
      },
      {
        title: "4. User Conduct",
        content: `When using our website or services, you agree to:
        
• Provide accurate information when contacting us
• Not attempt to interfere with the proper functioning of the website
• Not use the website for any unlawful purpose
• Not attempt to gain unauthorized access to our systems`,
      },
      {
        title: "5. Limitation of Liability",
        content: `${COMPANY.name} provides this website and its contents on an "as is" basis. We make no representations or warranties of any kind, express or implied, regarding:
        
• The accuracy or completeness of the content
• The availability or uninterrupted access to the website
• The absence of viruses or other harmful components

To the fullest extent permitted by law, ${COMPANY.name} shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of this website.`,
      },
      {
        title: "6. Third-Party Links",
        content: `Our website may contain links to third-party websites. These links are provided for convenience only. We do not endorse, control, or assume responsibility for the content or practices of any third-party websites.`,
      },
      {
        title: "7. Privacy",
        content: `Your use of our website is also governed by our Privacy Policy, which describes how we collect, use, and protect your personal information. Please review our Privacy Policy for more details.`,
      },
      {
        title: "8. Modifications",
        content: `We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to this website. Your continued use of the website after any changes constitutes acceptance of the new terms.`,
      },
      {
        title: "9. Governing Law",
        content: `These Terms of Service shall be governed by and construed in accordance with the laws of Uruguay, without regard to its conflict of law provisions.`,
      },
      {
        title: "10. Contact",
        content: `If you have any questions about these Terms of Service, please contact us at:

**Email**: ${COMPANY.email}
**Website**: https://${COMPANY.domain}`,
      },
    ],
  },
  es: {
    title: "Términos de Servicio",
    lastUpdated: "Última actualización: Enero 2026",
    intro: `Bienvenido a ${COMPANY.name}. Al acceder o usar nuestro sitio web y servicios, aceptas estar sujeto a estos Términos de Servicio. Por favor, léelos cuidadosamente.`,
    sections: [
      {
        title: "1. Aceptación de Términos",
        content: `Al acceder y usar este sitio web (https://${COMPANY.domain}), aceptas y acuerdas estar sujeto a los términos y disposiciones de este acuerdo. Si no estás de acuerdo con estos términos, por favor no uses este sitio web.`,
      },
      {
        title: "2. Servicios",
        content: `${COMPANY.name} proporciona servicios de desarrollo de software, ingeniería de producto y consultoría técnica. Los términos específicos de cualquier proyecto o contratación se definirán en acuerdos separados con los clientes.

Nuestros servicios incluyen pero no se limitan a:
• Ingeniería y Desarrollo de Producto
• Desarrollo de Plataformas Web
• Liderazgo Técnico y Consultoría
• Gestión de Proyectos`,
      },
      {
        title: "3. Propiedad Intelectual",
        content: `Todo el contenido de este sitio web, incluyendo pero no limitado a texto, gráficos, logos, imágenes y software, es propiedad de ${COMPANY.name} y está protegido por derechos de autor y otras leyes de propiedad intelectual.

No puedes:
• Reproducir, distribuir o modificar ningún contenido sin consentimiento previo por escrito
• Usar nuestras marcas comerciales o branding sin autorización
• Hacer ingeniería inversa o extraer código fuente de nuestro sitio web`,
      },
      {
        title: "4. Conducta del Usuario",
        content: `Al usar nuestro sitio web o servicios, aceptas:
        
• Proporcionar información precisa cuando nos contactes
• No intentar interferir con el funcionamiento adecuado del sitio web
• No usar el sitio web para ningún propósito ilegal
• No intentar obtener acceso no autorizado a nuestros sistemas`,
      },
      {
        title: "5. Limitación de Responsabilidad",
        content: `${COMPANY.name} proporciona este sitio web y su contenido "tal cual". No hacemos representaciones ni garantías de ningún tipo, expresas o implícitas, respecto a:
        
• La precisión o completitud del contenido
• La disponibilidad o acceso ininterrumpido al sitio web
• La ausencia de virus u otros componentes dañinos

En la máxima medida permitida por la ley, ${COMPANY.name} no será responsable de ningún daño indirecto, incidental, especial o consecuente que surja de tu uso de este sitio web.`,
      },
      {
        title: "6. Enlaces de Terceros",
        content: `Nuestro sitio web puede contener enlaces a sitios web de terceros. Estos enlaces se proporcionan solo por conveniencia. No respaldamos, controlamos ni asumimos responsabilidad por el contenido o las prácticas de ningún sitio web de terceros.`,
      },
      {
        title: "7. Privacidad",
        content: `Tu uso de nuestro sitio web también está regido por nuestra Política de Privacidad, que describe cómo recopilamos, usamos y protegemos tu información personal. Por favor, revisa nuestra Política de Privacidad para más detalles.`,
      },
      {
        title: "8. Modificaciones",
        content: `Nos reservamos el derecho de modificar estos Términos de Servicio en cualquier momento. Los cambios serán efectivos inmediatamente después de publicarse en este sitio web. Tu uso continuado del sitio web después de cualquier cambio constituye la aceptación de los nuevos términos.`,
      },
      {
        title: "9. Ley Aplicable",
        content: `Estos Términos de Servicio se regirán e interpretarán de acuerdo con las leyes de Uruguay, sin tener en cuenta sus disposiciones sobre conflicto de leyes.`,
      },
      {
        title: "10. Contacto",
        content: `Si tienes alguna pregunta sobre estos Términos de Servicio, contáctanos en:

**Email**: ${COMPANY.email}
**Sitio web**: https://${COMPANY.domain}`,
      },
    ],
  },
};

export default async function TermsPage({ params }: TermsPageProps) {
  const { locale } = await params;

  if (!LOCALES.includes(locale as Locale)) {
    notFound();
  }

  const t = content[locale as Locale] || content.en;

  return (
    <main className="min-h-screen bg-black py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <Link href={`/${locale}`} className="text-white/50 transition-colors hover:text-white">
            Home
          </Link>
          <span className="mx-2 text-white/30">/</span>
          <span className="text-white/70">{t.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-12">
          <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{t.title}</h1>
          <p className="text-white/50">{t.lastUpdated}</p>
        </header>

        {/* Intro */}
        <p className="mb-12 text-lg leading-relaxed text-white/70">{t.intro}</p>

        {/* Sections */}
        <div className="space-y-10">
          {t.sections.map((section, index) => (
            <section key={index}>
              <h2 className="mb-4 text-xl font-semibold text-white">{section.title}</h2>
              <div className="leading-relaxed whitespace-pre-line text-white/60">
                {section.content}
              </div>
            </section>
          ))}
        </div>

        {/* Back link */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            {locale === "es" ? "Volver al inicio" : "Back to home"}
          </Link>
        </div>
      </div>
    </main>
  );
}
