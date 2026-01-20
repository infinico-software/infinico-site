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
    en: "Infinico Software — Software engineered for speed",
    es: "Infinico Software — Software diseñado para ser rápido",
  };

  const descriptions = {
    en: "We build products and platforms that feel instant—because performance is a feature.",
    es: "Creamos productos y plataformas que responden al momento—porque la performance es parte del producto.",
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

  return (
    <>
      <ScrollProgress />
      <Header />
      <main className="min-h-screen pt-20">{children}</main>
      <Footer locale={locale as Locale} />
      <BackToTop />
    </>
  );
}
