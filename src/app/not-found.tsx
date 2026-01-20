import Link from "next/link";
import { DEFAULT_LOCALE } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";

// Creative Zero SVG - A stylized "0" with infinity symbol inside
function CreativeZero() {
  return (
    <div className="animate-float relative h-24 w-16 sm:h-28 sm:w-20 md:h-32 md:w-24">
      {/* Glow effects */}
      <div className="absolute inset-0 animate-pulse rounded-full bg-cyan-400/40 blur-xl" />
      <div className="animation-delay-2000 absolute inset-0 animate-pulse rounded-full bg-violet-400/30 blur-2xl" />

      <svg
        viewBox="0 0 60 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative h-full w-full drop-shadow-[0_0_20px_rgba(34,211,238,0.6)]"
      >
        <defs>
          {/* Animated gradient for the zero outline */}
          <linearGradient id="zeroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22d3ee">
              <animate
                attributeName="stop-color"
                values="#22d3ee;#a78bfa;#22d3ee"
                dur="3s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="50%" stopColor="#a78bfa">
              <animate
                attributeName="stop-color"
                values="#a78bfa;#22d3ee;#a78bfa"
                dur="3s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="100%" stopColor="#22d3ee">
              <animate
                attributeName="stop-color"
                values="#22d3ee;#a78bfa;#22d3ee"
                dur="3s"
                repeatCount="indefinite"
              />
            </stop>
          </linearGradient>

          {/* Gradient for infinity symbol */}
          <linearGradient id="infinityGradient" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>

        {/* Outer zero shape - elegant oval */}
        <ellipse
          cx="30"
          cy="45"
          rx="24"
          ry="38"
          stroke="url(#zeroGradient)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />

        {/* Inner infinity symbol - horizontal, centered */}
        <path
          d="M18 45 C18 40, 24 36, 30 45 C36 54, 42 50, 42 45 C42 40, 36 36, 30 45 C24 54, 18 50, 18 45"
          stroke="url(#infinityGradient)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        >
          {/* Subtle animation for the infinity */}
          <animate
            attributeName="stroke-dasharray"
            values="0,100;100,0"
            dur="2s"
            repeatCount="indefinite"
          />
        </path>
      </svg>
    </div>
  );
}

export default function NotFound() {
  const t = getTranslations(DEFAULT_LOCALE);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6">
      {/* Animated background gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="animate-pulse-slow absolute -top-1/2 -left-1/2 h-full w-full rounded-full bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent blur-3xl" />
        <div className="animate-pulse-slow animation-delay-2000 absolute -right-1/2 -bottom-1/2 h-full w-full rounded-full bg-gradient-to-tl from-violet-500/10 via-transparent to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 text-center">
        {/* Creative 4 0 4 with custom SVG zero */}
        <div className="mb-10 flex items-center justify-center gap-2 sm:gap-4 md:gap-6">
          {/* First 4 */}
          <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-7xl font-bold text-transparent sm:text-8xl md:text-9xl">
            4
          </span>

          {/* Custom Creative Zero with infinity inside */}
          <CreativeZero />

          {/* Second 4 */}
          <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-7xl font-bold text-transparent sm:text-8xl md:text-9xl">
            4
          </span>
        </div>

        <h1 className="mb-4 text-2xl font-bold text-white sm:text-3xl">{t.notFound.title}</h1>
        <p className="mx-auto mb-10 max-w-md leading-relaxed text-white/60">
          {t.notFound.subtitle}
        </p>

        <Link
          href={`/${DEFAULT_LOCALE}`}
          className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]"
        >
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
              d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
            />
          </svg>
          {t.notFound.back}
        </Link>
      </div>
    </main>
  );
}
