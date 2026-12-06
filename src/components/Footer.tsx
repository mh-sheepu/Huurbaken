"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Check,
  Clock,
  Copy,
  Mail,
  Phone,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { HuurbakenLogo } from "@/components/HuurbakenLogo";

const AUTHOR_NAME = "Mahmudul Hasan";
const AUTHOR_ROLE = "Senior Web Developer";
const AUTHOR_PHONE = "+8801679347056";

export function Footer() {
  const { t } = useApp();
  const [authorModalOpen, setAuthorModalOpen] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    if (!authorModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAuthorModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [authorModalOpen]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(AUTHOR_PHONE);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      <footer className="border-t border-navy/10 bg-navy text-alabaster">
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
                <li>
                  <Link
                    href="/contact"
                    className="text-alabaster/80 transition-colors hover:text-white"
                  >
                    {t.nav.contact}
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
                <li>
                  <Link
                    href="/brand"
                    className="text-alabaster/80 transition-colors hover:text-white"
                  >
                    {t.footer.brandKitLink}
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
                    className="transition-colors hover:text-white"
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
            <p className="leading-relaxed">
              {t.footer.copyright} {t.footer.builtByPrefix}{" "}
              <button
                type="button"
                onClick={() => setAuthorModalOpen(true)}
                className="inline cursor-pointer font-medium text-alabaster/85 transition-colors hover:text-copper focus:outline-none focus-visible:ring-2 focus-visible:ring-copper/60 rounded-xs"
              >
                {AUTHOR_NAME}
              </button>
            </p>
            <p>{t.footer.disclaimer}</p>
          </div>
        </div>
      </footer>

      {/* Author Contact Popup Modal */}
      <AnimatePresence>
        {authorModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setAuthorModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="author-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/70 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="card-institutional relative w-full max-w-md overflow-hidden rounded-xl border border-hairline bg-surface text-ink"
            >
              {/* Top Navy Accent Strip */}
              <div className="flex items-center justify-between bg-navy px-6 py-4 text-alabaster">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-copper">
                  <span className="h-[2px] w-4 bg-copper" />
                  <span>{t.footer.authorModal.eyebrow}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setAuthorModalOpen(false)}
                  aria-label={t.footer.authorModal.closeLabel}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-alabaster/70 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Body */}
              <div className="space-y-4 p-6">
                <div className="flex items-start gap-3.5 rounded-lg border border-hairline bg-alabaster/70 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy text-alabaster">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-stone">
                      {t.footer.authorModal.nameLabel}
                    </div>
                    <h3
                      id="author-modal-title"
                      className="mt-0.5 font-heading text-lg font-bold text-navy"
                    >
                      {AUTHOR_NAME}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-copper">
                      {AUTHOR_ROLE}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-lg border border-hairline bg-alabaster/70 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest text-white">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-stone">
                      {t.footer.authorModal.phoneLabel}
                    </div>
                    <a
                      href={`tel:${AUTHOR_PHONE}`}
                      className="mt-0.5 block font-mono text-base font-semibold text-navy tabular-nums transition-colors hover:text-copper"
                    >
                      {AUTHOR_PHONE}
                    </a>
                  </div>
                </div>

                <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                  <a
                    href={`tel:${AUTHOR_PHONE}`}
                    className="btn-cta inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-copper px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{t.footer.authorModal.callAction}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-hairline bg-surface px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-alabaster"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="h-4 w-4 text-forest" />
                        <span>{t.footer.authorModal.copiedPhone}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-stone" />
                        <span>{t.footer.authorModal.copyPhone}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
