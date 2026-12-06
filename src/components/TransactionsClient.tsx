"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  Clock,
  Info,
  MapPin,
  Wrench,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { TransactionItem } from "@/lib/i18n";

type FilterKey = "all" | TransactionItem["category"];

const transactionImages: Record<string, string> = {
  "utrecht-12-unit": "/images/property-multifamily.jpg",
  "rotterdam-6-unit": "/images/property-renovation.jpg",
  "haarlem-mixed-use": "/images/property-mixed-use.jpg",
  "eindhoven-portfolio": "/images/about-portfolio.jpg",
};

export function TransactionsClient() {
  const { t } = useApp();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const filterKeys: FilterKey[] = [
    "all",
    "multifamily",
    "residential",
    "mixed_use",
    "portfolio",
  ];

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return t.transactions.items;
    return t.transactions.items.filter((item) => item.category === activeFilter);
  }, [activeFilter, t.transactions.items]);

  return (
    <div className="flex flex-col">
      {/* Header Band */}
      <section className="relative overflow-hidden border-b border-hairline bg-alabaster py-14 sm:py-18 lg:py-20">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/property-multifamily.jpg"
            alt="Huurbaken residential acquisitions"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-18"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-alabaster via-alabaster/94 to-alabaster/78" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              <span className="h-[2px] w-5 bg-copper" />
              <span>{t.transactions.eyebrow}</span>
            </p>
            <h1 className="mt-3 text-[1.9rem] font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
              {t.transactions.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-stone sm:text-lg">
              {t.transactions.lead}
            </p>
          </div>

          {/* Transparent Illustrative Test Data Banner */}
          <div className="mt-8 flex items-start gap-3.5 rounded-lg border border-copper/35 bg-surface p-5 shadow-2xs">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
            <div>
              <p className="text-sm font-bold text-navy">
                {t.transactions.disclaimerTitle}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-stone sm:text-sm">
                {t.transactions.disclaimerText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar + Case Study Cards */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center gap-2.5">
            {filterKeys.map((key) => {
              const isActive = activeFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveFilter(key)}
                  className={`cursor-pointer rounded-md border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? "border-navy bg-navy text-alabaster shadow-2xs"
                      : "border-hairline bg-alabaster text-stone hover:border-navy/35 hover:text-navy"
                  }`}
                >
                  {t.transactions.filters[key]}
                </button>
              );
            })}
          </div>

          {/* Case Study Grid */}
          <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => {
                const imgSrc =
                  transactionImages[item.id] ?? "/images/property-multifamily.jpg";
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="group flex flex-col overflow-hidden rounded-xl border border-hairline bg-alabaster/60 shadow-2xs"
                  >
                    {/* Illustrative Case Architectural Photo */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy/10">
                      <Image
                        src={imgSrc}
                        alt={`${item.title} — ${item.city}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/10 to-transparent" />
                      <div className="absolute top-3.5 right-3.5">
                        <span className="rounded-full border border-white/25 bg-navy/85 px-3 py-1 text-[11px] font-semibold text-alabaster backdrop-blur-xs">
                          {t.transactions.labels.illustrativeTag}
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 left-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/95 px-3 py-1 text-xs font-semibold text-navy shadow-xs backdrop-blur-xs">
                          <MapPin className="h-3.5 w-3.5 text-copper" />
                          <span>
                            {item.city} · {item.region}
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <h2 className="text-xl font-bold leading-snug text-navy sm:text-2xl lg:min-h-[4rem]">
                          {item.title}
                        </h2>

                        {/* Key Metrics Grid (clean 2x2 so labels never wrap or misalign) */}
                        <dl className="mt-5 grid grid-cols-1 gap-x-5 gap-y-4 rounded-lg border border-hairline bg-surface p-4 text-xs min-[420px]:grid-cols-2">
                          <div>
                            <dt className="flex items-center gap-1.5 whitespace-nowrap text-stone">
                              <Building2 className="h-3.5 w-3.5 shrink-0 text-navy/60" />
                              <span>{t.transactions.labels.units}</span>
                            </dt>
                            <dd className="mt-1 text-sm font-semibold text-navy">
                              {item.units}
                            </dd>
                          </div>
                          <div>
                            <dt className="flex items-center gap-1.5 whitespace-nowrap text-stone">
                              <Clock className="h-3.5 w-3.5 shrink-0 text-copper" />
                              <span>{t.transactions.labels.closingSpeed}</span>
                            </dt>
                            <dd className="mt-1 text-sm font-semibold text-forest">
                              {item.closingSpeed}
                            </dd>
                          </div>
                          <div>
                            <dt className="flex items-center gap-1.5 whitespace-nowrap text-stone">
                              <Calendar className="h-3.5 w-3.5 shrink-0 text-navy/60" />
                              <span>{t.transactions.labels.yearBuilt}</span>
                            </dt>
                            <dd className="mt-1 text-sm font-semibold text-navy tabular-nums">
                              {item.yearBuilt}
                            </dd>
                          </div>
                          <div>
                            <dt className="flex items-center gap-1.5 whitespace-nowrap text-stone">
                              <Wrench className="h-3.5 w-3.5 shrink-0 text-navy/60" />
                              <span>{t.transactions.labels.condition}</span>
                            </dt>
                            <dd className="mt-1 text-sm font-semibold text-navy">
                              {item.condition}
                            </dd>
                          </div>
                        </dl>

                        <p className="mt-5 text-sm leading-relaxed text-stone">
                          {item.summary}
                        </p>
                      </div>

                      {/* Highlights */}
                      <ul className="mt-6 space-y-2 border-t border-hairline pt-5">
                        {item.highlights.map((hl, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-2.5 text-xs font-medium text-ink sm:text-sm"
                          >
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                              <Check className="h-2.5 w-2.5" />
                            </span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* CTA Banner */}
          <div className="mt-16 rounded-xl bg-navy p-8 text-alabaster sm:p-12">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  {t.transactions.ctaTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-alabaster/80 sm:text-base">
                  {t.transactions.ctaSubtitle}
                </p>
              </div>
              <Link
                href="/#waardebepaling"
                className="btn-cta btn-cta-on-navy inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-md bg-copper px-6 py-3.5 text-sm font-semibold text-white md:w-auto"
              >
                <span>{t.transactions.ctaButton}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
