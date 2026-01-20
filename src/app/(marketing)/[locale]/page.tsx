import { Locale } from "@/config/runtime";
import {
  HeroSection,
  ManifestoSection,
  WhatWeDoSection,
  WorkHighlightsSection,
  BuiltFastSection,
  CTASection,
} from "@/components/sections";
import StatsSection from "@/components/StatsSection";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  return (
    <>
      <HeroSection locale={locale as Locale} />
      <ManifestoSection locale={locale as Locale} />
      <StatsSection locale={locale as Locale} />
      <WhatWeDoSection locale={locale as Locale} />
      <WorkHighlightsSection locale={locale as Locale} />
      <BuiltFastSection locale={locale as Locale} />
      <CTASection locale={locale as Locale} />
    </>
  );
}
