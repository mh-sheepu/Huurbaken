"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function PrivacyClient() {
  const { t } = useApp();

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="border-b border-hairline bg-alabaster bg-architectural-grid py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone transition-colors hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.nav.home}</span>
          </Link>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
            {t.privacy.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {t.privacy.title}
          </h1>
          <p className="mt-2 text-xs font-medium text-stone">
            {t.privacy.lastUpdated}
          </p>
          <p className="mt-5 text-base leading-relaxed text-stone">
            {t.privacy.lead}
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-10">
            {t.privacy.sections.map((section, idx) => (
              <div
                key={idx}
                className="border-b border-hairline pb-8 last:border-b-0"
              >
                <h2 className="text-xl font-bold text-navy">
                  {section.heading}
                </h2>
                <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-stone sm:text-base">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink sm:text-base">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Data Controller Contact Card */}
          <div className="mt-12 rounded-xl border border-hairline bg-alabaster p-7">
            <div className="flex items-center gap-2.5 text-navy">
              <ShieldCheck className="h-5 w-5 text-forest" />
              <h3 className="text-lg font-bold">{t.privacy.contactBox.title}</h3>
            </div>
            <p className="mt-3 text-sm font-semibold text-navy">
              {t.privacy.contactBox.entity}
            </p>
            <p className="mt-1 text-sm text-stone">
              {t.privacy.contactBox.address}
            </p>
            <a
              href={`mailto:${t.privacy.contactBox.email}`}
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-copper hover:underline"
            >
              <Mail className="h-4 w-4" />
              <span>{t.privacy.contactBox.email}</span>
            </a>
            <p className="mt-5 border-t border-hairline pt-4 text-xs leading-relaxed text-stone">
              {t.privacy.contactBox.note}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
