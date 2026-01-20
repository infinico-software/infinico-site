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
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <AnimateOnScroll animation="slideUp" duration={600}>
          <div className="mb-16">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.work.title}
            </h2>
            <p className="max-w-2xl text-lg text-white/50">{t.work.subtitle}</p>
          </div>
        </AnimateOnScroll>

        {/* Projects grid */}
        <div className="grid gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <AnimateOnScroll
              key={project.slug}
              animation="slideUp"
              delay={index * 150}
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
