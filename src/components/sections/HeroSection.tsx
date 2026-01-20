"use client";

import { Locale } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";
import { CTAButton } from "@/components/CTAButton";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const t = getTranslations(locale);

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black" />

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Floating gradient orbs with enhanced animation */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-cyan-500/15 to-blue-500/10 blur-3xl"
          style={{
            animation: "float 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute right-1/4 bottom-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-violet-500/15 to-purple-500/10 blur-3xl"
          style={{
            animation: "float 10s ease-in-out infinite reverse",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-400/10 to-violet-400/10 blur-2xl"
          style={{
            animation: "pulse-glow 4s ease-in-out infinite",
          }}
        />
      </div>

      {/* Animated lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
        <div
          className="absolute top-0 left-1/4 h-full w-px bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent"
          style={{
            animation: "line-move 3s ease-in-out infinite",
          }}
        />
        <div
          className="absolute top-0 right-1/3 h-full w-px bg-gradient-to-b from-transparent via-violet-500/50 to-transparent"
          style={{
            animation: "line-move 4s ease-in-out infinite 1s",
          }}
        />
      </div>

      {/* Main content area */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-6">
        <div className="mx-auto max-w-5xl text-center">
          {/* Badge with glow effect */}
          <AnimateOnScroll animation="fadeIn" duration={800}>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60 shadow-lg shadow-cyan-500/5 backdrop-blur-sm">
              <span className="relative h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative block h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="font-medium tracking-wide">Infinico Software</span>
            </div>
          </AnimateOnScroll>

          {/* Main headline with gradient text effect */}
          <AnimateOnScroll animation="slideUp" delay={200} duration={800}>
            <h1 className="text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="inline-block bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
                {t.hero.title}
              </span>
            </h1>
          </AnimateOnScroll>

          {/* Subtitle */}
          <AnimateOnScroll animation="slideUp" delay={400} duration={800}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/60 sm:text-xl">
              {t.hero.subtitle}
            </p>
          </AnimateOnScroll>

          {/* CTA buttons */}
          <AnimateOnScroll animation="slideUp" delay={600} duration={800}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <CTAButton href={`/${locale}/work`} variant="primary">
                {t.hero.cta}
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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
              <CTAButton href={`/${locale}/contact`} variant="secondary">
                {t.cta.button}
              </CTAButton>
            </div>
          </AnimateOnScroll>
        </div>
      </div>

      {/* Scroll indicator - positioned at the bottom of the section, not inside content */}
      <div className="relative z-10 flex justify-center pb-8">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-medium tracking-widest text-white/30 uppercase">
            {locale === "es" ? "Descubrí más" : "Discover more"}
          </span>
          <div className="relative h-12 w-6 rounded-full border border-white/20 p-1">
            <div
              className="h-2 w-2 rounded-full bg-white/60"
              style={{
                animation: "scroll-indicator 2s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-10px) translateX(-10px);
          }
          75% {
            transform: translateY(-30px) translateX(5px);
          }
        }

        @keyframes pulse-glow {
          0%,
          100% {
            opacity: 0.3;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.6;
            transform: translate(-50%, -50%) scale(1.2);
          }
        }

        @keyframes line-move {
          0%,
          100% {
            opacity: 0.2;
            transform: scaleY(0.5);
          }
          50% {
            opacity: 0.5;
            transform: scaleY(1);
          }
        }

        @keyframes scroll-indicator {
          0%,
          100% {
            transform: translateY(0);
            opacity: 1;
          }
          50% {
            transform: translateY(16px);
            opacity: 0.3;
          }
        }
      `}</style>
    </section>
  );
}
