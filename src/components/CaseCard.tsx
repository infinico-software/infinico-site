import Image from "next/image";
import { Project, Locale } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";

interface CaseCardProps {
  project: Project;
  locale: Locale;
  featured?: boolean;
}

export function CaseCard({ project, locale, featured = false }: CaseCardProps) {
  const t = getTranslations(locale);
  const isLogoProject = project.image?.includes("logo");

  // Base64 blur placeholder for smooth loading
  const blurPlaceholder =
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzBhMGEwYSIvPjwvc3ZnPg==";

  // For logo projects, use a simpler layout with logo in top-right
  if (isLogoProject) {
    return (
      <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent p-6 transition-all duration-500 hover:border-white/[0.15] hover:shadow-2xl hover:shadow-cyan-500/5 sm:p-8 lg:p-10">
        {/* Inner glow effect on hover */}
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5" />
        </div>

        {/* Scope badge */}
        <div className="relative mb-4">
          <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs font-medium tracking-wider text-white/50 uppercase">
            {project.scope[locale]}
          </span>
        </div>

        {/* Logo positioned in top-right */}
        {project.image && (
          <div className="absolute top-6 right-6 sm:top-8 sm:right-8 lg:top-10 lg:right-10">
            <div className="relative h-14 w-36 sm:h-16 sm:w-44 lg:h-20 lg:w-52">
              <Image
                src={project.image}
                alt={project.title}
                fill
                quality={95}
                placeholder="blur"
                blurDataURL={blurPlaceholder}
                className="object-contain object-right transition-all duration-500 group-hover:drop-shadow-[0_0_25px_rgba(34,211,238,0.25)]"
                sizes="220px"
              />
            </div>
          </div>
        )}

        {/* Content */}
        <div className="relative max-w-2xl">
          {/* Role */}
          <p className="mb-2 text-sm font-medium text-cyan-400">{project.role[locale]}</p>

          {/* Description */}
          <p className="mb-6 leading-relaxed text-white/60 lg:text-lg">
            {project.description[locale]}
          </p>

          {/* Highlights */}
          {featured && project.highlights?.[locale]?.length > 0 && (
            <ul className="mb-6 grid gap-2">
              {project.highlights[locale].map((highlight, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-white/50">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/70"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {highlight}
                </li>
              ))}
            </ul>
          )}

          {/* Tech stack */}
          {project.tech && project.tech.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/50 transition-all duration-300 group-hover:border-white/[0.12] group-hover:text-white/70"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* CTA Link */}
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-all duration-300 hover:gap-3 hover:text-cyan-400"
          >
            {t.work.visitSite}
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
          </a>
        </div>
      </article>
    );
  }

  // For screenshot projects - horizontal layout with contained mockup
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.03] to-transparent transition-all duration-500 hover:border-white/[0.15] hover:shadow-2xl hover:shadow-cyan-500/5">
      {/* Inner glow effect on hover */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5" />
      </div>

      <div className="relative flex flex-col lg:flex-row">
        {/* Content Section */}
        <div className="flex-1 p-6 sm:p-8 lg:p-10">
          {/* Scope badge */}
          <div className="mb-4">
            <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs font-medium tracking-wider text-white/50 uppercase">
              {project.scope[locale]}
            </span>
          </div>

          {/* Title */}
          <h3 className="mb-3 text-2xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-400 sm:text-3xl">
            {project.title}
          </h3>

          {/* Role */}
          <p className="mb-4 text-sm font-medium text-cyan-400">{project.role[locale]}</p>

          {/* Description */}
          <p className="mb-6 max-w-xl leading-relaxed text-white/60 lg:text-lg">
            {project.description[locale]}
          </p>

          {/* Highlights */}
          {featured && project.highlights?.[locale]?.length > 0 && (
            <ul className="mb-6 grid gap-2">
              {project.highlights[locale].map((highlight, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-white/50">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/70"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {highlight}
                </li>
              ))}
            </ul>
          )}

          {/* Tech stack */}
          {project.tech && project.tech.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-white/50 transition-all duration-300 group-hover:border-white/[0.12] group-hover:text-white/70"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* CTA Link */}
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-all duration-300 hover:gap-3 hover:text-cyan-400"
          >
            {t.work.visitSite}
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
          </a>
        </div>

        {/* Screenshot Section - Clean contained mockup */}
        {project.image && (
          <div className="relative flex items-center justify-center bg-gradient-to-br from-neutral-900/50 to-neutral-950/50 p-6 sm:p-8 lg:w-[380px] lg:p-10">
            {/* Subtle pattern */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.03) 1px, transparent 0)",
                backgroundSize: "16px 16px",
              }}
            />

            {/* Browser mockup */}
            <div className="relative w-full max-w-[260px] overflow-hidden rounded-lg border border-white/[0.08] bg-neutral-900 shadow-2xl">
              {/* Browser chrome */}
              <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-neutral-800/80 px-3 py-2">
                <div className="h-2 w-2 rounded-full bg-white/20" />
                <div className="h-2 w-2 rounded-full bg-white/20" />
                <div className="h-2 w-2 rounded-full bg-white/20" />
                <div className="ml-2 flex-1 truncate rounded-sm bg-white/[0.06] px-2 py-0.5 text-[9px] text-white/30">
                  {project.url.replace("https://", "").replace("www.", "")}
                </div>
              </div>
              {/* Screenshot - smaller aspect ratio to avoid cutting */}
              <div className="relative aspect-[16/10]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  quality={95}
                  placeholder="blur"
                  blurDataURL={blurPlaceholder}
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="260px"
                />
              </div>
            </div>

            {/* Gradient overlay from left */}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/20 to-transparent lg:w-12" />
          </div>
        )}
      </div>
    </article>
  );
}
