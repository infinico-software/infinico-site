import { Locale } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";

interface BuiltFastSectionProps {
  locale: Locale;
}

export function BuiltFastSection({ locale }: BuiltFastSectionProps) {
  const t = getTranslations(locale);

  return (
    <section className="relative py-24 lg:py-32 bg-black overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-violet-500/5" />

      {/* Animated lines */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px w-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent animate-scan"
            style={{
              top: `${20 + i * 15}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
              {t.builtFast.title}
            </h2>
            <p className="text-lg text-white/50 leading-relaxed">
              {t.builtFast.subtitle}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            {t.builtFast.stats.map((stat, index) => (
              <div
                key={index}
                className="relative group p-6 rounded-2xl border border-white/5 bg-white/[0.02] text-center transition-all duration-300 hover:border-cyan-500/20"
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-br from-cyan-400 to-violet-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/40 uppercase tracking-wider">
                  {stat.label}
                </div>

                {/* Glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
