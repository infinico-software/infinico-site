import { Locale, COMPANY } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

interface CTASectionProps {
  locale: Locale;
}

export function CTASection({ locale }: CTASectionProps) {
  const t = getTranslations(locale);

  return (
    <section className="relative bg-black py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        {/* Gradient background */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-96 w-96 rounded-full bg-gradient-to-br from-cyan-500/20 to-violet-500/20 opacity-30 blur-3xl" />
        </div>

        <div className="relative">
          <AnimateOnScroll animation="slideUp" duration={600}>
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t.cta.title}
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll animation="slideUp" delay={150} duration={600}>
            <p className="mx-auto mb-10 max-w-xl text-lg text-white/50">{t.cta.subtitle}</p>
          </AnimateOnScroll>
          <AnimateOnScroll animation="slideUp" delay={300} duration={600}>
            <a
              href={`mailto:${COMPANY.email}`}
              className="
                inline-flex items-center justify-center gap-2 px-8 py-4
                text-base font-semibold rounded-full transition-all duration-300
                bg-white text-black
                hover:bg-cyan-400 hover:text-black hover:shadow-lg hover:shadow-cyan-400/25
                hover:scale-105 active:scale-[0.98]
                focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:ring-offset-2 focus:ring-offset-black
              "
            >
              {t.cta.button}
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
            </a>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
