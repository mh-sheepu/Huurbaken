"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileSpreadsheet,
  Home,
  KeyRound,
  Landmark,
  Leaf,
  Lock,
  Minus,
  Scale,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ValuationFlow } from "@/components/ValuationFlow";
import { TrustStrip } from "@/components/TrustStrip";
import { TrustBadges } from "@/components/TrustBadges";
import { StewardshipShowcase } from "@/components/StewardshipShowcase";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { Reveal } from "@/components/Reveal";
import type { PropertyTypeKey } from "@/lib/i18n";

const heroPropertyIcons: Record<
  PropertyTypeKey,
  React.ComponentType<{ className?: string }>
> = {
  apartment: Building,
  house: Home,
  multifamily: Building2,
  portfolio: Briefcase,
};

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  apartments: Home,
  multifamily: Building2,
  mixed: Landmark,
  renovation: Wrench,
};

const categoryImages: Record<string, { src: string; alt: { nl: string; en: string } }> = {
  apartments: {
    src: "/images/property-apartment.jpg",
    alt: {
      nl: "Verhuurd Nederlands appartementengebouw in warme baksteenarchitectuur",
      en: "Tenanted Dutch residential apartment facade in warm brickwork",
    },
  },
  multifamily: {
    src: "/images/property-multifamily.jpg",
    alt: {
      nl: "Jaren-30 meergezinswoning en beleggingspand in een rustige woonstraat",
      en: "1930s Dutch multi-family brick residential building on a quiet street",
    },
  },
  mixed: {
    src: "/images/property-mixed-use.jpg",
    alt: {
      nl: "Karakteristiek Nederlands winkel-woonpand in de binnenstad",
      en: "Historic Dutch inner-city mixed-use townhouse with apartments above",
    },
  },
  renovation: {
    src: "/images/property-renovation.jpg",
    alt: {
      nl: "Vooroorlogse Nederlandse boven- en benedenwoningen met onderhoudsopgave",
      en: "Pre-war Dutch brick row residences suitable for long-term stewardship",
    },
  },
};

const situationIcons = {
  tax: FileSpreadsheet,
  succession: Scale,
  retirement: KeyRound,
  esg: Leaf,
};

export function HomeClient() {
  const { locale, t, formData, startFromHeroPropertyType } = useApp();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedHeroType, setSelectedHeroType] = useState<PropertyTypeKey | "">(
    formData.propertyType || ""
  );

  const handleHeroTypeClick = (key: PropertyTypeKey) => {
    setSelectedHeroType(key);
    startFromHeroPropertyType(key);
  };

  return (
    <div className="flex flex-col">
      {/* HERO SECTION + EMBEDDED STEP 1 QUICK-START WIDGET */}
      <section className="relative overflow-hidden border-b border-hairline bg-alabaster">
        {/* Subtle Architectural Photography Backdrop */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/hero-dutch-residential.jpg"
            alt={
              locale === "nl"
                ? "Klassieke Nederlandse woonhuizen in baksteen langs een rustige straat"
                : "Classic Dutch brick residential townhouses along a quiet tree-lined street"
            }
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-25 sm:opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-alabaster via-alabaster/92 to-alabaster/72" />
          <div className="absolute inset-0 bg-gradient-to-b from-alabaster/40 via-transparent to-alabaster/80" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, x: -44 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-navy/15 bg-surface px-3 py-1.5 text-[11px] font-semibold leading-none text-navy shadow-2xs sm:px-3.5 sm:text-xs">
                <span className="h-2 w-2 shrink-0 rounded-full bg-forest" />
                <span className="truncate sm:hidden">{t.hero.badgeMobile}</span>
                <span className="hidden sm:inline">{t.hero.badge}</span>
              </div>

              <h1 className="mt-5 text-[1.9rem] font-bold leading-[1.14] tracking-tight text-navy sm:mt-6 sm:text-4xl md:text-5xl lg:text-[3.25rem]">
                {t.hero.headline}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone sm:mt-6 sm:text-lg">
                {t.hero.subheadline}
              </p>

              <ul className="mt-6 space-y-2.5 sm:mt-7">
                {t.hero.reassurance.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm font-medium text-ink sm:items-center"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest sm:mt-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#waardebepaling"
                  className="btn-cta inline-flex w-full items-center justify-center gap-2 rounded-md bg-copper px-6 py-3.5 text-sm font-semibold text-white shadow-xs sm:w-auto"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/transacties"
                  className="btn-cta-secondary inline-flex w-full items-center justify-center gap-2 rounded-md border border-hairline bg-surface px-5 py-3.5 text-sm font-semibold text-navy sm:w-auto"
                >
                  <span>{t.hero.secondaryCta}</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Embedded Step 1 Quick-Start Widget */}
            <motion.div
              initial={{ opacity: 0, x: 44 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.95, delay: 0.12, ease: [0.25, 0.1, 0.25, 1] }}
              className="lg:col-span-5"
            >
              <div className="card-institutional rounded-xl border border-hairline bg-surface p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-copper">
                    {t.hero.widgetEyebrow}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-forest/8 px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-forest" />
                    <span>48h</span>
                  </span>
                </div>

                <h2 className="mt-5 text-xl font-bold text-navy">
                  {t.hero.widgetTitle}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-stone">
                  {t.hero.widgetSubtitle}
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  {t.valuation.propertyTypes.map((type) => {
                    const Icon = heroPropertyIcons[type.key];
                    const isSelected =
                      (formData.propertyType || selectedHeroType) === type.key;
                    return (
                      <button
                        key={type.key}
                        type="button"
                        onClick={() => handleHeroTypeClick(type.key)}
                        className={`group flex cursor-pointer items-center justify-between rounded-lg border px-4 py-3.5 text-left transition-all ${
                          isSelected
                            ? "border-navy bg-navy/[0.04] ring-1 ring-navy/20"
                            : "border-hairline bg-alabaster/55 hover:border-navy/45 hover:bg-surface hover:shadow-2xs"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md transition-colors ${
                              isSelected
                                ? "bg-navy text-alabaster"
                                : "border border-hairline bg-surface text-navy group-hover:bg-navy group-hover:text-alabaster"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-navy">
                              {type.label}
                            </div>
                            <div className="text-xs text-stone">
                              {type.unitsHint}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-stone transition-transform group-hover:translate-x-0.5 group-hover:text-copper" />
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 space-y-2 border-t border-hairline pt-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-xs font-medium text-ink">
                    <Lock className="h-3.5 w-3.5 text-forest" />
                    <span>{t.hero.widgetFooter}</span>
                  </div>
                  <p className="text-[11px] text-stone">{t.hero.deskStatus}</p>
                </div>
              </div>

              <p className="mt-3.5 text-center text-[11px] font-medium tracking-wide text-stone">
                {t.hero.corridor}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP (CENTERED VIEWPORT ANIMATED COUNTERS) */}
      <TrustStrip />

      {/* HOW IT WORKS (3 STEPS) */}
      <section
        id="werkwijze"
        className="scroll-mt-24 bg-surface py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              <span className="h-[2px] w-5 bg-copper" />
              <span>{t.howItWorks.eyebrow}</span>
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl lg:text-4xl">
              {t.howItWorks.title}
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-stone sm:mt-4 sm:text-base">
              {t.howItWorks.subtitle}
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.howItWorks.steps.map((step, idx) => (
              <Reveal key={step.number} direction="up" delay={idx * 0.09} className="h-full">
                <div className="relative flex h-full flex-col rounded-xl border border-hairline bg-alabaster/65 p-7 transition-all hover:border-navy/25 hover:bg-alabaster">
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-3xl font-bold text-navy/25 tabular-nums">
                      {step.number}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-forest/20 bg-forest/8 px-3 py-1 text-xs font-semibold text-forest">
                      <Clock className="h-3 w-3" />
                      <span>{step.duration}</span>
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VISUAL SHOWCASE SECTION (BETWEEN HOW IT WORKS & SELLER SITUATIONS) */}
      <StewardshipShowcase />

      {/* TYPICAL LANDLORD SELLER SITUATIONS */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              <span className="h-[2px] w-5 bg-copper" />
              <span>{t.sellerSituations.eyebrow}</span>
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl lg:text-4xl">
              {t.sellerSituations.title}
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-stone sm:mt-4 sm:text-base">
              {t.sellerSituations.subtitle}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.sellerSituations.items.map((item, idx) => {
              const Icon = situationIcons[item.key];
              return (
                <Reveal key={item.key} direction="up" delay={idx * 0.08} className="h-full">
                  <div className="group flex h-full flex-col rounded-xl border border-hairline bg-alabaster/55 p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-navy/30 hover:bg-alabaster hover:shadow-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-surface text-copper transition-all duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3 group-hover:border-copper group-hover:bg-copper group-hover:text-white">
                      <Icon className="h-4.5 w-4.5 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-6" />
                    </div>
                    <h3 className="mt-4 font-heading text-base font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-stone sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE: HUURBAKEN VS TRADITIONAL BROKER */}
      <section className="border-t border-hairline bg-alabaster py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              <span className="h-[2px] w-5 bg-copper" />
              <span>{t.comparison.eyebrow}</span>
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl lg:text-4xl">
              {t.comparison.title}
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-stone sm:mt-4 sm:text-base">
              {t.comparison.subtitle}
            </p>
          </Reveal>

          {/* Mobile Stacked Comparison Cards (< 768px) */}
          <div className="mt-10 space-y-4 md:hidden">
            {t.comparison.rows.map((row, idx) => (
              <Reveal key={idx} direction="up" delay={idx * 0.05}>
                <div className="overflow-hidden rounded-xl border border-hairline bg-surface shadow-2xs">
                  <div className="border-b border-hairline bg-alabaster/70 px-4 py-3 text-sm font-bold text-navy">
                    {row.criterion}
                  </div>
                  <div className="space-y-3 p-4 text-sm">
                    <div className="rounded-lg border border-forest/20 bg-forest/[0.06] p-3.5">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-forest">
                        {t.comparison.columnHuurbaken}
                      </div>
                      <div className="mt-1.5 flex items-start gap-2 font-medium text-ink">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        <span>{row.huurbaken}</span>
                      </div>
                    </div>

                    <div className="rounded-lg border border-hairline bg-alabaster/50 p-3.5">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-stone">
                        {t.comparison.columnBroker}
                      </div>
                      <div className="mt-1.5 flex items-start gap-2 text-stone">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface text-stone">
                          <Minus className="h-2.5 w-2.5" />
                        </span>
                        <span>{row.broker}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Tablet & Desktop Comparison Table (768px+) */}
          <Reveal direction="scale" delay={0.08} className="mt-12 hidden md:block">
            <div className="card-institutional overflow-hidden rounded-xl border border-hairline bg-surface">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-hairline">
                      <th className="w-[26%] px-5 py-5 text-xs font-semibold uppercase tracking-wider text-stone lg:px-6">
                        {t.comparison.columnCriterion}
                      </th>
                      <th className="w-[39%] bg-navy px-5 py-5 text-white lg:px-6">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold">
                            {t.comparison.columnHuurbaken}
                          </span>
                          <span className="rounded-full bg-copper/90 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            {t.comparison.recommendedBadge}
                          </span>
                        </div>
                      </th>
                      <th className="w-[35%] bg-alabaster/70 px-5 py-5 text-sm font-semibold text-stone lg:px-6">
                        {t.comparison.columnBroker}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline text-sm">
                    {t.comparison.rows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-5 py-5 font-semibold text-navy lg:px-6">
                          {row.criterion}
                        </td>
                        <td className="bg-forest/[0.045] px-5 py-5 font-medium text-ink lg:px-6">
                          <div className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{row.huurbaken}</span>
                          </div>
                        </td>
                        <td className="px-5 py-5 text-stone lg:px-6">
                          <div className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-hairline bg-alabaster text-stone">
                              <Minus className="h-3 w-3" />
                            </span>
                            <span>{row.broker}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE BUY */}
      <section className="border-t border-hairline bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                  <span className="h-[2px] w-5 bg-copper" />
                  <span>{t.whatWeBuy.eyebrow}</span>
                </p>
                <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl lg:text-4xl">
                  {t.whatWeBuy.title}
                </h2>
                <p className="mt-3.5 text-sm leading-relaxed text-stone sm:mt-4 sm:text-base">
                  {t.whatWeBuy.subtitle}
                </p>
              </div>
              <Link
                href="/over-ons"
                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy underline decoration-copper/60 underline-offset-4 transition-colors hover:text-copper"
              >
                <span>{t.nav.about}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {t.whatWeBuy.categories.map((cat, idx) => {
              const Icon = categoryIcons[cat.key] ?? Building2;
              const img = categoryImages[cat.key] ?? categoryImages.multifamily;
              const sideDirection = idx % 2 === 0 ? "left" : "right";
              return (
                <Reveal
                  key={cat.key}
                  direction={sideDirection}
                  delay={Math.floor(idx / 2) * 0.08}
                  className="h-full"
                >
                  <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-hairline bg-alabaster/55 transition-all hover:border-navy/30 hover:bg-alabaster hover:shadow-sm">
                    {/* Editorial Architectural Photo Header */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy/10">
                      <Image
                        src={img.src}
                        alt={img.alt[locale]}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/10 to-transparent" />
                      <div className="absolute top-3.5 right-3.5">
                        <span className="rounded-full border border-white/25 bg-navy/85 px-3 py-1 text-xs font-semibold text-alabaster backdrop-blur-xs">
                          {cat.badge}
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 left-4 flex h-10 w-10 items-center justify-center rounded-lg bg-surface/95 text-navy shadow-xs backdrop-blur-xs transition-all duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3 group-hover:bg-copper group-hover:text-white">
                        <Icon className="h-5 w-5 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-6" />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <h3 className="text-xl font-bold text-navy">
                          {cat.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-stone">
                          {cat.description}
                        </p>
                      </div>

                      <ul className="mt-6 space-y-2 border-t border-hairline pt-5">
                        {cat.specs.map((spec, specIdx) => (
                          <li
                            key={specIdx}
                            className="flex items-center gap-2 text-xs font-medium text-ink"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-forest" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal direction="up" delay={0.1}>
            <div className="mt-8 flex items-start gap-3 rounded-lg border border-hairline bg-alabaster p-5 text-sm text-stone">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
              <p className="leading-relaxed">{t.whatWeBuy.note}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTERACTIVE 3-STEP VALUATION / OFFER REQUEST SECTION */}
      <ValuationFlow />

      {/* FAQ ACCORDION */}
      <section id="faq" className="scroll-mt-24 bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <Reveal direction="left" className="lg:col-span-4 lg:sticky lg:top-28">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                <span className="h-[2px] w-5 bg-copper" />
                <span>{t.faq.eyebrow}</span>
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl lg:text-4xl">
                {t.faq.title}
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-stone sm:mt-4 sm:text-base">
                {t.faq.subtitle}
              </p>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy underline decoration-copper/60 underline-offset-4 transition-colors hover:text-copper"
                >
                  <span>{t.nav.contact}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal direction="right" delay={0.08} className="lg:col-span-8">
              <div className="divide-y divide-hairline rounded-xl border border-hairline bg-alabaster/45">
                {t.faq.items.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="px-5 py-4 sm:px-8 sm:py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                      >
                        <span className="font-heading text-base font-semibold text-navy sm:text-lg">
                          {item.question}
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                            isOpen
                              ? "rotate-180 border-navy bg-navy text-white"
                              : "border-hairline bg-surface text-navy"
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3.5 pr-2 text-sm leading-relaxed text-stone sm:pt-4 sm:pr-10 sm:text-base">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TRUST BADGES AFTER FAQ */}
      <TrustBadges />

      {/* MOBILE SCROLL-AWARE STICKY CTA */}
      <MobileStickyCta />
    </div>
  );
}
