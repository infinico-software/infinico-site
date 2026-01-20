import { Locale } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";

interface ManifestoSectionProps {
  locale: Locale;
}

export function ManifestoSection({ locale }: ManifestoSectionProps) {
  const t = getTranslations(locale);

  return (
    <section className="relative py-24 lg:py-32 bg-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t.manifesto.title}
          </h2>
        </div>

        {/* Manifesto grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.manifesto.items.map((item, index) => (
            <article
              key={index}
              className="group relative p-6 rounded-2xl border border-white/5 bg-white/[0.02] transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]"
            >
              {/* Number */}
              <span className="text-5xl font-bold text-white/5 absolute top-4 right-4">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative">
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Hover accent */}
              <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
