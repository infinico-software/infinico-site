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
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzE0MTQxNCIvPjwvc3ZnPg==";

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-cyan-500/20 hover:bg-white/[0.04] hover:shadow-2xl hover:shadow-cyan-500/10 ${featured ? "" : ""} `}
    >
      {/* Project Image - handles both logos and screenshots */}
      {project.image && (
        <div
          className={`relative w-full overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 ${isLogoProject ? "aspect-[3/1]" : "aspect-[2.5/1]"} `}
        >
          {/* Subtle grid pattern background */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Gradient accent for logo projects */}
          {isLogoProject && (
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-violet-500/5" />
          )}

          {isLogoProject ? (
            // Logo display - compact, positioned top-right with elegant styling
            <div className="absolute inset-0 flex items-center justify-end p-6 sm:p-8">
              <div className="relative h-10 w-28 sm:h-12 sm:w-32 md:h-14 md:w-36">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  quality={95}
                  placeholder="blur"
                  blurDataURL={blurPlaceholder}
                  className="object-contain object-right transition-all duration-500 group-hover:scale-105 group-hover:drop-shadow-[0_0_25px_rgba(34,211,238,0.4)]"
                  sizes="150px"
                />
              </div>
            </div>
          ) : (
            // Screenshot display - full coverage with elegant frame
            <div className="absolute inset-0 p-3 sm:p-4">
              <div className="relative h-full w-full overflow-hidden rounded-lg shadow-2xl ring-1 ring-white/10">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  quality={95}
                  placeholder="blur"
                  blurDataURL={blurPlaceholder}
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </div>
          )}

          {/* Gradient overlay - subtle for logos, stronger for screenshots */}
          <div
            className={`pointer-events-none absolute inset-0 ${
              isLogoProject
                ? "bg-gradient-to-t from-black/60 via-transparent to-transparent"
                : "bg-gradient-to-t from-black/80 via-black/20 to-transparent"
            } `}
          />
        </div>
      )}

      {/* Content */}
      <div className={`relative ${featured ? "p-6 sm:p-8 lg:p-10" : "p-5 sm:p-6 lg:p-8"}`}>
        {/* Gradient accent on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="relative">
          {/* Header */}
          <div className="mb-4">
            <h3
              className={`font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-400 ${featured ? "text-xl sm:text-2xl lg:text-3xl" : "text-lg sm:text-xl lg:text-2xl"} `}
            >
              {project.title}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm sm:gap-3">
              <span className="font-medium text-cyan-400">{project.role[locale]}</span>
              <span className="text-white/20">·</span>
              <span className="text-white/50">{project.scope[locale]}</span>
            </div>
          </div>

          {/* Description */}
          <p
            className={`leading-relaxed text-white/60 ${featured ? "text-sm sm:text-base lg:text-lg" : "text-sm lg:text-base"} `}
          >
            {project.description[locale]}
          </p>

          {/* Highlights - only for featured */}
          {featured && project.highlights?.[locale]?.length > 0 && (
            <ul className="mt-5 grid gap-2">
              {project.highlights[locale].map((highlight, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-white/50">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
                  {highlight}
                </li>
              ))}
            </ul>
          )}

          {/* Tech stack - always show if available */}
          {project.tech && project.tech.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-white/50 transition-colors duration-300 group-hover:bg-cyan-500/10 group-hover:text-cyan-400/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Link with external icon */}
          <div className="mt-6">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 text-sm font-medium text-white transition-all duration-300 hover:gap-3 hover:text-cyan-400"
            >
              {t.work.visitSite}
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
