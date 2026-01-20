"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { LanguageSwitch } from "./LanguageSwitch";
import { getLocaleFromPath, getTranslations } from "@/lib/i18n";
import { useState, useEffect } from "react";

export function Header() {
  const pathname = usePathname();
  const locale = getLocaleFromPath(pathname);
  const t = getTranslations(locale);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      // Save current scroll position and lock body
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.overflow = "hidden";
    } else {
      // Restore scroll position
      const scrollY = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || "0") * -1);
      }
    }

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const navItems = [
    { href: `/${locale}`, label: t.nav.home },
    { href: `/${locale}/work`, label: t.nav.work },
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === `/${locale}`) {
      return pathname === `/${locale}` || pathname === `/${locale}/`;
    }
    return pathname.startsWith(href);
  };

  const isHomePage = pathname === `/${locale}` || pathname === `/${locale}/`;

  const handleLogoClick = (e: React.MouseEvent) => {
    if (isHomePage && isScrolled) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    // If not on home page, let Link handle navigation normally
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${isScrolled ? "border-b border-white/10 bg-black/80 shadow-lg shadow-black/20 backdrop-blur-md" : ""} `}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo - responsive sizing */}
          <Link
            href={`/${locale}`}
            className="group z-50 flex items-center gap-2"
            onClick={handleLogoClick}
          >
            <Image
              src="/logo.png"
              alt="Infinico"
              width={200}
              height={56}
              className="h-10 w-auto transition-all sm:h-12 md:h-14"
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex md:items-center md:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-sm font-medium transition-colors duration-200 ${isActive(item.href) ? "text-white" : "text-white/60 hover:text-white"} `}
              >
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute right-0 -bottom-px left-0 h-px bg-gradient-to-r from-cyan-400 to-violet-400" />
                )}
              </Link>
            ))}
            <LanguageSwitch />
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="z-50 p-2 text-white/60 transition-colors hover:text-white md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6 transition-transform duration-300"
              style={{
                transform: isMobileMenuOpen ? "rotate(90deg)" : "rotate(0deg)",
              }}
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile menu panel */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-72 max-w-[85vw] transform border-l border-white/10 bg-black/95 backdrop-blur-xl transition-transform duration-300 ease-out md:hidden ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"} `}
      >
        <div className="flex h-full flex-col px-6 pt-20 pb-8">
          {/* Close button */}
          <button
            type="button"
            className="absolute top-5 right-5 p-2 text-white/60 transition-colors hover:text-white"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Navigation */}
          <nav className="flex flex-col gap-1">
            {navItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`rounded-xl px-4 py-4 text-base font-medium transition-all duration-200 ${
                  isActive(item.href)
                    ? "border border-white/10 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-white"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                } `}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Divider */}
          <div className="my-6 border-t border-white/10" />

          {/* Language switch */}
          <div className="px-4">
            <LanguageSwitch />
          </div>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Brand in footer of mobile menu */}
          <div className="border-t border-white/10 px-4 pt-6">
            <Image
              src="/logo.png"
              alt="Infinico"
              width={100}
              height={28}
              className="h-7 w-auto opacity-50"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
