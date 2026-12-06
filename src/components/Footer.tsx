"use client";

import React from "react";
import Link from "next/link";
import { Building2, Clock, Mail, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { HuurbakenLogo } from "@/components/HuurbakenLogo";

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="border-t border-navy/10 bg-navy text-alabaster bg-navy-grid">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-5">
            <Link href="/" className="inline-block">
              <HuurbakenLogo variant="light" className="h-9 w-auto" />
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-alabaster/75">
              {t.footer.description}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-alabaster/15 bg-alabaster/5 px-3.5 py-1.5 text-xs font-medium text-alabaster/90">
              <ShieldCheck className="h-3.5 w-3.5 text-copper" />
              <span>{t.footer.originBadge}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-alabaster/55">
              {t.footer.navTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-alabaster/80 transition-colors hover:text-white"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/#werkwijze"
                  className="text-alabaster/80 transition-colors hover:text-white"
                >
                  {t.nav.howItWorks}
                </Link>
              </li>
              <li>
                <Link
                  href="/over-ons"
                  className="text-alabaster/80 transition-colors hover:text-white"
                >
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href="/transacties"
                  className="text-alabaster/80 transition-colors hover:text-white"
                >
                  {t.nav.transactions}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-alabaster/55">
              {t.footer.legalTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="text-alabaster/80 transition-colors hover:text-white"
                >
                  {t.nav.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href="/#waardebepaling"
                  className="text-alabaster/80 transition-colors hover:text-white"
                >
                  {t.nav.cta}
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-alabaster/80 transition-colors hover:text-white"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-alabaster/55">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-alabaster/80">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                <a
                  href={`mailto:${t.footer.directDesk}`}
                  className="hover:text-white transition-colors"
                >
                  {t.footer.directDesk}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                <span>{t.footer.offices}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-copper" />
                <span className="text-alabaster/70">{t.footer.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Hairline */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-alabaster/12 pt-8 text-xs text-alabaster/55 sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
