import Link from "next/link";
import { Project, Locale } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";

interface CaseCardProps {
  project: Project;
  locale: Locale;
  featured?: boolean;
}

export function CaseCard({ project, locale, featured = false }: CaseCardProps) {
  const t = getTranslations(locale);

  return (
    <article
      className={`
        group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02]
        transition-all duration-500 hover:border-white/10 hover:bg-white/[0.04]
        ${featured ? "p-8 lg:p-10" : "p-6 lg:p-8"}
      `}
    >
      {/* Gradient accent on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative">
        {/* Header */}
        <div className="mb-6">
          <h3
            className={`
              font-semibold tracking-tight text-white
              ${featured ? "text-2xl lg:text-3xl" : "text-xl lg:text-2xl"}
            `}
          >
            {project.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
            <span className="text-cyan-400">{project.role[locale]}</span>
            <span className="text-white/20">·</span>
            <span className="text-white/50">{project.scope[locale]}</span>
          </div>
        </div>

        {/* Description */}
        <p
          className={`
            text-white/60 leading-relaxed
            ${featured ? "text-base lg:text-lg" : "text-sm lg:text-base"}
          `}
        >
          {project.description[locale]}
        </p>

        {/* Highlights */}
        {featured && project.highlights[locale].length > 0 && (
          <ul className="mt-6 grid gap-2">
            {project.highlights[locale].map((highlight, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-sm text-white/50"
              >
                <span className="mt-1.5 h-1 w-1 rounded-full bg-cyan-400 shrink-0" />
                {highlight}
              </li>
            ))}
          </ul>
        )}

        {/* Tech stack */}
        {featured && project.tech && project.tech.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 text-xs font-medium text-white/40 bg-white/5 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Link */}
        <div className="mt-8">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-2 text-sm font-medium text-white
              transition-colors duration-200 hover:text-cyan-400
              group/link
            "
          >
            {t.work.visitSite}
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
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
          </a>
        </div>
      </div>
    </article>
  );
}
