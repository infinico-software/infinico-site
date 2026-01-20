"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams();
  const locale = (params?.locale as string) || "en";

  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Page error:", error);
  }, [error]);

  const content = {
    en: {
      title: "Something went wrong",
      subtitle: "We apologize for the inconvenience. Please try again.",
      tryAgain: "Try again",
      goHome: "Go home",
    },
    es: {
      title: "Algo salió mal",
      subtitle: "Disculpa las molestias. Por favor, intenta de nuevo.",
      tryAgain: "Intentar de nuevo",
      goHome: "Ir al inicio",
    },
  };

  const t = content[locale as keyof typeof content] || content.en;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="animate-pulse-slow absolute -top-1/2 -left-1/2 h-full w-full rounded-full bg-gradient-to-br from-red-500/10 via-transparent to-transparent blur-3xl" />
        <div className="animate-pulse-slow animation-delay-2000 absolute -right-1/2 -bottom-1/2 h-full w-full rounded-full bg-gradient-to-tl from-orange-500/10 via-transparent to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 max-w-md text-center">
        {/* Error icon */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 animate-pulse rounded-full bg-red-400/30 blur-xl" />
            <svg
              className="relative h-20 w-20 text-red-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
              />
            </svg>
          </div>
        </div>

        <h1 className="mb-4 text-2xl font-bold text-white sm:text-3xl">{t.title}</h1>
        <p className="mb-10 leading-relaxed text-white/60">{t.subtitle}</p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]"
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
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
              />
            </svg>
            {t.tryAgain}
          </button>

          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-medium text-white transition-all duration-300 hover:border-white/40 hover:bg-white/5"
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
                d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
              />
            </svg>
            {t.goHome}
          </Link>
        </div>

        {/* Error digest for debugging */}
        {error.digest && <p className="mt-8 text-xs text-white/20">Error ID: {error.digest}</p>}
      </div>
    </main>
  );
}
