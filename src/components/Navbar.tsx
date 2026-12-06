"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { HuurbakenLogo } from "@/components/HuurbakenLogo";

export function Navbar() {
  const { locale, setLocale, t } = useApp();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "/", label: t.nav.home, match: "/" },
    { href: "/#werkwijze", label: t.nav.howItWorks, match: "/#werkwijze" },
    { href: "/over-ons", label: t.nav.about, match: "/over-ons" },
    { href: "/transacties", label: t.nav.transactions, match: "/transacties" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-all duration-200 ${
        scrolled
          ? "border-hairline bg-surface/95 shadow-[0_2px_16px_-6px_rgba(15,36,57,0.12)]"
          : "border-hairline/80 bg-alabaster/92"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-copper/60"
          onClick={() => setMobileOpen(false)}
        >
          <HuurbakenLogo variant="dark" className="h-8 w-auto sm:h-9" />
        </Link>

        {/* Desktop Nav (1024px+) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex xl:gap-8"
        >
          {navItems.map((item) => {
            const isActive =
              item.match === "/"
                ? pathname === "/"
                : pathname === item.match;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 whitespace-nowrap text-sm font-medium transition-colors ${
                  isActive
                    ? "font-semibold text-navy"
                    : "text-stone hover:text-navy"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-0 -bottom-[3px] left-0 h-[2px] rounded-full bg-copper" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right Controls (1024px+) */}
        <div className="hidden items-center gap-3.5 lg:flex xl:gap-4">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex shrink-0 items-center rounded-md border border-hairline bg-surface p-0.5 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => setLocale("nl")}
              aria-pressed={locale === "nl"}
              className={`cursor-pointer rounded px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors ${
                locale === "nl"
                  ? "bg-navy text-alabaster"
                  : "text-stone hover:text-navy"
              }`}
            >
              NL
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`cursor-pointer rounded px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors ${
                locale === "en"
                  ? "bg-navy text-alabaster"
                  : "text-stone hover:text-navy"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/#waardebepaling"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-copper px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-copper-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper"
          >
            <span>{t.nav.cta}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Phone & Tablet Controls (<1024px) */}
        <div className="flex items-center gap-2.5 sm:gap-3 lg:hidden">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-md border border-hairline bg-surface p-0.5"
          >
            <button
              type="button"
              onClick={() => setLocale("nl")}
              aria-pressed={locale === "nl"}
              className={`cursor-pointer rounded px-2 py-1 text-xs font-semibold ${
                locale === "nl"
                  ? "bg-navy text-alabaster"
                  : "text-stone"
              }`}
            >
              NL
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`cursor-pointer rounded px-2 py-1 text-xs font-semibold ${
                locale === "en"
                  ? "bg-navy text-alabaster"
                  : "text-stone"
              }`}
            >
              EN
            </button>
          </div>

          <Link
            href="/#waardebepaling"
            onClick={() => setMobileOpen(false)}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-md bg-copper px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-copper-hover sm:inline-flex"
          >
            <span>{t.nav.cta}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-hairline bg-surface text-navy"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-hairline bg-surface lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
              {navItems.map((item) => {
                const isActive =
                  item.match === "/"
                    ? pathname === "/"
                    : pathname === item.match;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-md px-3 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-alabaster font-semibold text-navy"
                        : "text-navy hover:bg-alabaster"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/privacy"
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-3 py-3 text-base font-medium text-stone hover:bg-alabaster hover:text-navy"
              >
                {t.nav.privacy}
              </Link>
              <div className="pt-3 sm:hidden">
                <Link
                  href="/#waardebepaling"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-copper px-4 py-3 text-sm font-semibold text-white hover:bg-copper-hover"
                >
                  <span>{t.nav.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
