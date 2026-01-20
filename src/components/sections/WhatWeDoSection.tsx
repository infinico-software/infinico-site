import { Locale } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";

interface WhatWeDoSectionProps {
  locale: Locale;
}

export function WhatWeDoSection({ locale }: WhatWeDoSectionProps) {
  const t = getTranslations(locale);

  const icons = [
    // Product Engineering
    <svg
      key="0"
      className="h-8 w-8"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
      />
    </svg>,
    // Platform Development
    <svg
      key="1"
      className="h-8 w-8"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z"
      />
    </svg>,
    // Technical Leadership
    <svg
      key="2"
      className="h-8 w-8"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605"
      />
    </svg>,
  ];

  return (
    <section className="relative py-24 lg:py-32 bg-black">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/[0.02] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4">
            {t.whatWeDo.title}
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            {t.whatWeDo.subtitle}
          </p>
        </div>

        {/* Services grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {t.whatWeDo.items.map((item, index) => (
            <article
              key={index}
              className="group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] transition-all duration-500 hover:border-cyan-500/20 hover:bg-white/[0.04]"
            >
              {/* Icon */}
              <div className="mb-6 inline-flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-cyan-400 group-hover:from-cyan-500/20 group-hover:to-violet-500/20 transition-all duration-300">
                {icons[index]}
              </div>

              <h3 className="text-xl font-semibold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-white/50 leading-relaxed">{item.desc}</p>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-bl from-cyan-500/5 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
