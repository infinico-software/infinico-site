import { Metadata } from "next";
import { Locale, LOCALES } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";
import { WorkHighlightsSection, CTASection } from "@/components/sections";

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

  return (
    <>
      <div className="pt-8 lg:pt-16" />
      <WorkHighlightsSection locale={locale as Locale} showAll />
      <CTASection locale={locale as Locale} />
    </>
  );
}
