import { Metadata } from "next";
import { Locale, LOCALES } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";
import { CTASection } from "@/components/sections";

interface AboutPageProps {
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
    title: t.about.title,
    description: t.about.mission.text,
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            {t.about.title}
          </h1>
          <p className="text-xl text-white/60 max-w-3xl leading-relaxed">
            {t.about.approach.text}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 bg-black">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            {/* Mission */}
            <div className="relative p-8 lg:p-10 rounded-2xl border border-white/5 bg-white/[0.02]">
              <div className="absolute -top-4 left-8 px-4 py-1 bg-black">
                <span className="text-sm font-medium text-cyan-400 uppercase tracking-wider">
                  {t.about.mission.title}
                </span>
              </div>
              <p className="text-lg text-white/70 leading-relaxed mt-4">
                {t.about.mission.text}
              </p>
            </div>

            {/* Vision */}
            <div className="relative p-8 lg:p-10 rounded-2xl border border-white/5 bg-white/[0.02]">
              <div className="absolute -top-4 left-8 px-4 py-1 bg-black">
                <span className="text-sm font-medium text-violet-400 uppercase tracking-wider">
                  {t.about.vision.title}
                </span>
              </div>
              <p className="text-lg text-white/70 leading-relaxed mt-4">
                {t.about.vision.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-16 lg:py-24 bg-black">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-12">
            {t.about.principles.title}
          </h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.about.principles.items.map((principle, index) => (
              <div
                key={index}
                className="group flex items-start gap-4 p-6 rounded-xl border border-white/5 bg-white/[0.02] transition-all duration-300 hover:border-cyan-500/20 hover:bg-white/[0.04]"
              >
                <span className="shrink-0 flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-cyan-400 text-sm font-bold">
                  {index + 1}
                </span>
                <p className="text-white/70">{principle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection locale={locale as Locale} />
    </>
  );
}
