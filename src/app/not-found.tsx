import Link from "next/link";
import { DEFAULT_LOCALE } from "@/config/runtime";
import { getTranslations } from "@/lib/i18n";

export default function NotFound() {
  const t = getTranslations(DEFAULT_LOCALE);

  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="text-center">
        {/* 404 */}
        <div className="mb-8">
          <span className="text-8xl sm:text-9xl font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
            404
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          {t.notFound.title}
        </h1>
        <p className="text-white/60 mb-8 max-w-md mx-auto">
          {t.notFound.subtitle}
        </p>

        <Link
          href={`/${DEFAULT_LOCALE}`}
          className="
            inline-flex items-center gap-2 px-6 py-3
            bg-white text-black font-medium rounded-full
            hover:bg-cyan-400 transition-colors duration-300
          "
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
