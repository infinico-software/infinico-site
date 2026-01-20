import { Metadata } from "next";
import Link from "next/link";
import { Locale, LOCALES, COMPANY } from "@/config/runtime";
import { notFound } from "next/navigation";

interface PrivacyPageProps {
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
    en: "Privacy Policy",
    es: "Política de Privacidad",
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
    title: "Privacy Policy",
    lastUpdated: "Last updated: January 2026",
    intro: `At ${COMPANY.name}, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit our website or use our services.`,
    sections: [
      {
        title: "Information We Collect",
        content: `We may collect the following types of information:
        
• **Contact Information**: Name, email address, phone number when you contact us or submit a form.
• **Usage Data**: Information about how you interact with our website, including pages visited, time spent, and browser type.
• **Technical Data**: IP address, device information, and cookies for website functionality and analytics.`,
      },
      {
        title: "How We Use Your Information",
        content: `We use the information we collect to:
        
• Respond to your inquiries and provide customer support
• Improve our website and services
• Send you relevant updates about our services (with your consent)
• Analyze website usage to enhance user experience
• Comply with legal obligations`,
      },
      {
        title: "Data Protection",
        content: `We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes:
        
• Secure HTTPS encryption for all data transmission
• Regular security assessments and updates
• Limited access to personal data on a need-to-know basis`,
      },
      {
        title: "Cookies",
        content: `Our website uses cookies to enhance your browsing experience. Cookies are small text files stored on your device that help us:
        
• Remember your preferences
• Analyze website traffic and usage patterns
• Improve website functionality

You can control cookie settings through your browser preferences.`,
      },
      {
        title: "Third-Party Services",
        content: `We may use third-party services for analytics and website functionality. These services have their own privacy policies and may collect data independently. We currently use:
        
• Vercel Analytics for website performance monitoring
• No advertising or tracking cookies are used`,
      },
      {
        title: "Your Rights",
        content: `You have the right to:
        
• Access the personal data we hold about you
• Request correction of inaccurate data
• Request deletion of your data
• Withdraw consent for data processing
• Lodge a complaint with a data protection authority

To exercise these rights, please contact us at ${COMPANY.email}.`,
      },
      {
        title: "Contact Us",
        content: `If you have any questions about this Privacy Policy or our data practices, please contact us at:
        
**Email**: ${COMPANY.email}
**Website**: https://${COMPANY.domain}`,
      },
    ],
  },
  es: {
    title: "Política de Privacidad",
    lastUpdated: "Última actualización: Enero 2026",
    intro: `En ${COMPANY.name}, estamos comprometidos con proteger tu privacidad y asegurar la seguridad de tu información personal. Esta Política de Privacidad explica cómo recopilamos, usamos y protegemos tus datos cuando visitas nuestro sitio web o usas nuestros servicios.`,
    sections: [
      {
        title: "Información que Recopilamos",
        content: `Podemos recopilar los siguientes tipos de información:
        
• **Información de Contacto**: Nombre, dirección de email, número de teléfono cuando nos contactas o envías un formulario.
• **Datos de Uso**: Información sobre cómo interactúas con nuestro sitio web, incluyendo páginas visitadas, tiempo de permanencia y tipo de navegador.
• **Datos Técnicos**: Dirección IP, información del dispositivo y cookies para funcionalidad del sitio y análisis.`,
      },
      {
        title: "Cómo Usamos tu Información",
        content: `Usamos la información que recopilamos para:
        
• Responder a tus consultas y proporcionar soporte al cliente
• Mejorar nuestro sitio web y servicios
• Enviarte actualizaciones relevantes sobre nuestros servicios (con tu consentimiento)
• Analizar el uso del sitio web para mejorar la experiencia de usuario
• Cumplir con obligaciones legales`,
      },
      {
        title: "Protección de Datos",
        content: `Implementamos medidas técnicas y organizativas apropiadas para proteger tu información personal contra acceso no autorizado, alteración, divulgación o destrucción. Esto incluye:
        
• Encriptación HTTPS segura para toda transmisión de datos
• Evaluaciones y actualizaciones de seguridad regulares
• Acceso limitado a datos personales según necesidad`,
      },
      {
        title: "Cookies",
        content: `Nuestro sitio web usa cookies para mejorar tu experiencia de navegación. Las cookies son pequeños archivos de texto almacenados en tu dispositivo que nos ayudan a:
        
• Recordar tus preferencias
• Analizar el tráfico y patrones de uso del sitio
• Mejorar la funcionalidad del sitio web

Puedes controlar la configuración de cookies a través de las preferencias de tu navegador.`,
      },
      {
        title: "Servicios de Terceros",
        content: `Podemos usar servicios de terceros para análisis y funcionalidad del sitio web. Estos servicios tienen sus propias políticas de privacidad y pueden recopilar datos de forma independiente. Actualmente usamos:
        
• Vercel Analytics para monitoreo de rendimiento del sitio
• No se usan cookies de publicidad o rastreo`,
      },
      {
        title: "Tus Derechos",
        content: `Tienes derecho a:
        
• Acceder a los datos personales que tenemos sobre ti
• Solicitar la corrección de datos inexactos
• Solicitar la eliminación de tus datos
• Retirar el consentimiento para el procesamiento de datos
• Presentar una queja ante una autoridad de protección de datos

Para ejercer estos derechos, contáctanos en ${COMPANY.email}.`,
      },
      {
        title: "Contáctanos",
        content: `Si tienes alguna pregunta sobre esta Política de Privacidad o nuestras prácticas de datos, contáctanos en:
        
**Email**: ${COMPANY.email}
**Sitio web**: https://${COMPANY.domain}`,
      },
    ],
  },
};

export default async function PrivacyPage({ params }: PrivacyPageProps) {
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
              <div className="prose prose-invert prose-sm max-w-none leading-relaxed whitespace-pre-line text-white/60">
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
