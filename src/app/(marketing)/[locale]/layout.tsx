import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import { Locale, LOCALES, COMPANY } from "@/config/runtime";

interface LocaleLayoutProps {
  children: React.ReactNode;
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
    en: "Infinico Software | Software engineered for speed",
    es: "Infinico Software | Software diseñado para ser rápido",
  };

  const descriptions = {
    en: "We build products and platforms that feel instant. Because performance is a feature.",
    es: "Creamos productos y plataformas que responden al momento. Porque la performance es parte del producto.",
  };

  return {
    title: {
      default: titles[locale as Locale] || titles.en,
      template: `%s | ${COMPANY.name}`,
    },
    description: descriptions[locale as Locale] || descriptions.en,
    metadataBase: new URL(`https://${COMPANY.domain}`),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        es: "/es",
      },
    },
    openGraph: {
      title: titles[locale as Locale] || titles.en,
      description: descriptions[locale as Locale] || descriptions.en,
      url: `https://${COMPANY.domain}/${locale}`,
      siteName: COMPANY.name,
      locale: locale === "es" ? "es_UY" : "en_US",
      type: "website",
      images: [
        {
          url: "/api/og",
          width: 1200,
          height: 630,
          alt: titles[locale as Locale] || titles.en,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[locale as Locale] || titles.en,
      description: descriptions[locale as Locale] || descriptions.en,
      images: ["/api/og"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  // Validate locale
  if (!LOCALES.includes(locale as Locale)) {
    notFound();
  }

  const skipToContentLabel = locale === "es" ? "Saltar al contenido" : "Skip to content";

  return (
    <>
      {/* Skip Navigation for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-black focus:outline-none"
      >
        {skipToContentLabel}
      </a>
      <ScrollProgress />
      <Header />
      <main id="main-content" className="min-h-screen pt-20">
        {children}
      </main>
      <Footer locale={locale as Locale} />
      <BackToTop />
    </>
  );
}
