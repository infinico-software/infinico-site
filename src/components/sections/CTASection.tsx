import { Locale } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";
import { CTAButton } from "@/components/CTAButton";

interface CTASectionProps {
  locale: Locale;
}

export function CTASection({ locale }: CTASectionProps) {
  const t = getTranslations(locale);

  return (
    <section className="relative py-24 lg:py-32 bg-black">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
        {/* Gradient background */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-96 w-96 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="relative">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
            {t.cta.title}
          </h2>
          <p className="text-lg text-white/50 mb-10 max-w-xl mx-auto">
            {t.cta.subtitle}
          </p>
          <CTAButton href={`/${locale}/contact`} variant="primary">
            {t.cta.button}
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
                d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75"
              />
            </svg>
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
