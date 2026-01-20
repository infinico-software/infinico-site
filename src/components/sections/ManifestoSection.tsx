import { Locale } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

interface ManifestoSectionProps {
  locale: Locale;
}

export function ManifestoSection({ locale }: ManifestoSectionProps) {
  const t = getTranslations(locale);

  return (
    <section className="relative bg-black py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <AnimateOnScroll animation="slideUp" duration={600}>
          <div className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.manifesto.title}
            </h2>
          </div>
        </AnimateOnScroll>

        {/* Manifesto grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.manifesto.items.map((item, index) => (
            <AnimateOnScroll key={index} animation="slideUp" delay={index * 100} duration={500}>
              <article className="group relative h-full rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]">
                {/* Number */}
                <span className="absolute top-4 right-4 text-5xl font-bold text-white/5">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative">
                  <h3 className="mb-3 text-xl font-semibold text-white transition-colors group-hover:text-cyan-400">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/50">{item.desc}</p>
                </div>

                {/* Hover accent */}
                <div className="absolute right-6 bottom-0 left-6 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </article>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
