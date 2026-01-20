import { Locale } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";
import { CTAButton } from "@/components/CTAButton";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const t = getTranslations(locale);

  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: "100px 100px",
        }}
      />

      {/* Gradient orbs */}
      <div className="animate-pulse-slow absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="animate-pulse-slow animation-delay-2000 absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Badge */}
        <AnimateOnScroll animation="fadeIn" duration={800}>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            <span>Infinico Software</span>
          </div>
        </AnimateOnScroll>

        {/* Main headline */}
        <AnimateOnScroll animation="slideUp" delay={200} duration={800}>
          <h1 className="text-4xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="inline-block">{t.hero.title}</span>
          </h1>
        </AnimateOnScroll>

        {/* Subtitle */}
        <AnimateOnScroll animation="slideUp" delay={400} duration={800}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60 sm:text-xl">
            {t.hero.subtitle}
          </p>
        </AnimateOnScroll>

        {/* CTA */}
        <AnimateOnScroll animation="slideUp" delay={600} duration={800}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CTAButton href={`/${locale}/work`} variant="primary">
              {t.hero.cta}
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
            <CTAButton href={`/${locale}/contact`} variant="secondary">
              {t.cta.button}
            </CTAButton>
          </div>
        </AnimateOnScroll>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="h-6 w-6 text-white/30"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>
    </section>
  );
}
