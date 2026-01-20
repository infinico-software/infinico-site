import { Metadata } from "next";
import { Locale, LOCALES } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";
import { WorkHighlightsSection, CTASection } from "@/components/sections";
import { ServiceJsonLd, ProfessionalServiceJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";

interface WorkPageProps {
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
  const t = getTranslations(locale as Locale);

  return {
    title: t.work.title,
    description: t.work.subtitle,
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { locale } = await params;
  const validLocale = locale as Locale;

  return (
    <>
      <ServiceJsonLd locale={validLocale} />
      <ProfessionalServiceJsonLd locale={validLocale} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: `https://infinicosoftware.com/${locale}` },
          { name: "Work", url: `https://infinicosoftware.com/${locale}/work` },
        ]}
      />
      <div className="pt-8 lg:pt-16" />
      <WorkHighlightsSection locale={validLocale} showAll />
      <CTASection locale={validLocale} />
    </>
  );
}
