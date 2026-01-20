import { Locale, PROJECTS } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";
import { CaseCard } from "@/components/CaseCard";
import { CTAButton } from "@/components/CTAButton";

interface WorkHighlightsSectionProps {
  locale: Locale;
  showAll?: boolean;
}

export function WorkHighlightsSection({
  locale,
  showAll = false,
}: WorkHighlightsSectionProps) {
  const t = getTranslations(locale);
  const projects = showAll ? PROJECTS : PROJECTS.filter((p) => p.featured);

  return (
    <section className="relative py-24 lg:py-32 bg-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            {t.work.title}
          </h2>
          <p className="text-lg text-white/50 max-w-2xl">{t.work.subtitle}</p>
        </div>

        {/* Projects grid */}
        <div className="grid gap-8 lg:gap-10">
          {projects.map((project) => (
            <CaseCard
              key={project.slug}
              project={project}
              locale={locale}
              featured
            />
          ))}
        </div>

        {/* View all link */}
        {!showAll && (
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
        )}
      </div>
    </section>
  );
}
