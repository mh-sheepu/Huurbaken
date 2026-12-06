"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Compass, Landmark, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

const pillarIcons = [Landmark, ShieldCheck, Compass];

export function AboutClient() {
  const { locale, t } = useApp();

  return (
    <div className="flex flex-col">
      {/* Header Band */}
      <section className="relative overflow-hidden border-b border-hairline bg-alabaster py-16 sm:py-22">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/hero-dutch-residential.jpg"
            alt={
              locale === "nl"
                ? "Nederlandse woonarchitectuur"
                : "Dutch residential architecture"
            }
            fill
            sizes="100vw"
            className="object-cover object-center opacity-18"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-alabaster via-alabaster/94 to-alabaster/78" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-navy/15 bg-surface px-3.5 py-1.5 text-xs font-semibold text-navy">
              <span className="h-2 w-2 rounded-full bg-forest" />
              <span>{t.about.crossBorderBadge}</span>
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              {t.about.eyebrow}
            </p>
            <h1 className="mt-3 text-[1.9rem] font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
              {t.about.title}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-stone sm:text-lg">
              {t.about.lead}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story + Buy-and-Hold Philosophy */}
      <section className="bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                {t.about.storyTitle}
              </h2>

              <div className="mt-6 overflow-hidden rounded-xl border border-hairline bg-alabaster shadow-2xs">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/about-portfolio.jpg"
                    alt={
                      locale === "nl"
                        ? "Langetermijn residentieel wooncomplex in DACH en Benelux"
                        : "Long-term residential apartment ensemble in DACH and Benelux"
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-navy">
                    <Building2 className="h-5 w-5 text-copper" />
                    <span className="font-heading text-sm font-bold uppercase tracking-wider">
                      Bestandshalter Mandate
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone">
                    Frankfurt am Main · Amsterdam · Randstad &amp; Benelux
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-4 border-t border-hairline pt-5">
                    <div>
                      <div className="font-heading text-2xl font-bold text-navy tabular-nums">
                        €180M+
                      </div>
                      <div className="text-xs text-stone">DACH &amp; Benelux</div>
                    </div>
                    <div>
                      <div className="font-heading text-2xl font-bold text-forest tabular-nums">
                        100%
                      </div>
                      <div className="text-xs text-stone">Buy-and-Hold</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-stone lg:col-span-7">
              {t.about.storyParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Three Institutional Pillars */}
          <div className="mt-20 border-t border-hairline pt-16">
            <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {t.about.pillarsTitle}
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {t.about.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-hairline bg-alabaster/65 p-7"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-alabaster">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-navy">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-stone">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Acquisition Criteria */}
      <section className="border-t border-hairline bg-alabaster py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              {t.about.criteriaEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
              {t.about.criteriaTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone">
              {t.about.criteriaSubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {t.about.criteria.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-hairline bg-surface p-7 shadow-2xs"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-copper">
                  {item.label}
                </span>
                <div className="mt-2 font-heading text-xl font-bold text-navy tabular-nums">
                  {item.value}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-16 rounded-xl bg-navy p-8 text-alabaster sm:p-12 bg-navy-grid">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  {t.about.ctaTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-alabaster/80 sm:text-base">
                  {t.about.ctaSubtitle}
                </p>
              </div>
              <Link
                href="/#waardebepaling"
                className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-md bg-copper px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-copper-hover md:w-auto"
              >
                <span>{t.about.ctaButton}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
