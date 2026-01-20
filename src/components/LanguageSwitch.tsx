"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale, LOCALES } from "@/config/runtime";
import { getLocalizedPath, getLocaleFromPath } from "@/lib/i18n";

export function LanguageSwitch() {
  const pathname = usePathname();
  const currentLocale = getLocaleFromPath(pathname);

  return (
    <div className="flex items-center gap-1 text-sm">
      {LOCALES.map((locale, index) => {
        const isActive = locale === currentLocale;
        const localizedPath = getLocalizedPath(
          pathname.replace(/^\/(en|es)/, ""),
          locale,
        );

        return (
          <span key={locale} className="flex items-center">
            {index > 0 && <span className="mx-1 text-white/30">/</span>}
            <Link
              href={localizedPath}
              className={`
                transition-colors duration-200
                ${
                  isActive
                    ? "text-white font-medium"
                    : "text-white/50 hover:text-white/80"
                }
              `}
              aria-current={isActive ? "page" : undefined}
            >
              {locale.toUpperCase()}
            </Link>
          </span>
        );
      })}
    </div>
  );
}
