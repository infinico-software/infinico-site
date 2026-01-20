import { Locale, PROJECTS } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";
import { CaseCard } from "@/components/CaseCard";
import { CTAButton } from "@/components/CTAButton";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

interface WorkHighlightsSectionProps {
  locale: Locale;
  showAll?: boolean;
}

export function WorkHighlightsSection({ locale, showAll = false }: WorkHighlightsSectionProps) {
  const t = getTranslations(locale);
  const projects = showAll ? PROJECTS : PROJECTS.filter((p) => p.featured);

  return (
    <section className="relative bg-black py-24 lg:py-32">
      {/* Subtle background accent */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-500/5 to-violet-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <AnimateOnScroll animation="slideUp" duration={600}>
          <div className="mb-16 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium tracking-wider text-white/40 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              {locale === "es" ? "Portafolio" : "Portfolio"}
            </div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {t.work.title}
            </h2>
            <p className="text-lg text-white/50 lg:text-xl">{t.work.subtitle}</p>
          </div>
        </AnimateOnScroll>

        {/* Projects grid */}
        <div className="grid gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <AnimateOnScroll
              key={project.slug}
              animation="slideUp"
              delay={index * 100}
              duration={600}
            >
              <CaseCard project={project} locale={locale} featured />
            </AnimateOnScroll>
          ))}
        </div>

        {/* View all link */}
        {!showAll && (
          <AnimateOnScroll animation="fadeIn" delay={400} duration={600}>
            <div className="mt-12 text-center">
              <CTAButton href={`/${locale}/work`} variant="secondary">
                {t.work.allWork}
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
          </AnimateOnScroll>
        )}
      </div>
    </section>
  );
}
