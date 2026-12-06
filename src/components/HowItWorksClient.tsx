"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock,
  FileCheck2,
  Landmark,
  Lock,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal } from "@/components/Reveal";

const guaranteeIcons = {
  discretion: Lock,
  certainty: Landmark,
  tenants: ShieldCheck,
};

export function HowItWorksClient() {
  const { locale, t } = useApp();
  const copy = t.howItWorksPage;

  return (
    <div className="flex flex-col">
      {/* Header Band */}
      <section className="relative overflow-hidden border-b border-hairline bg-alabaster py-14 sm:py-18 lg:py-20">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/property-apartment.jpg"
            alt={
              locale === "nl"
                ? "Nederlands verhuurd woongebouw in warme baksteenarchitectuur"
                : "Dutch tenanted residential apartment facade"
            }
            fill
            sizes="100vw"
            className="object-cover object-center opacity-18"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-alabaster via-alabaster/94 to-alabaster/78" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
            className="max-w-3xl"
          >
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              <span className="h-[2px] w-5 bg-copper" />
              <span>{copy.eyebrow}</span>
            </p>
            <h1 className="mt-3 text-[1.9rem] font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
              {copy.title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-stone sm:text-base lg:text-lg">
              {copy.lead}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4-Phase Detailed Transaction Roadmap */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              <span className="h-[2px] w-5 bg-copper" />
              <span>{copy.roadmapEyebrow}</span>
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl lg:text-4xl">
              {copy.roadmapTitle}
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-stone sm:mt-4 sm:text-base">
              {copy.roadmapSubtitle}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {copy.phases.map((phase, idx) => (
              <Reveal
                key={phase.step}
                direction={idx % 2 === 0 ? "left" : "right"}
                delay={Math.floor(idx / 2) * 0.08}
                className="h-full"
              >
                <div className="flex h-full flex-col justify-between rounded-xl border border-hairline bg-alabaster/60 p-6 transition-all duration-300 hover:border-navy/30 hover:bg-alabaster hover:shadow-sm sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-heading text-3xl font-bold text-navy/25 tabular-nums">
                        {phase.step}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-forest/8 px-3 py-1 text-xs font-semibold text-forest">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{phase.timing}</span>
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold leading-snug text-navy">
                      {phase.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-stone">
                      {phase.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-2.5 border-t border-hairline pt-5 text-xs sm:text-sm">
                    <div className="flex items-start gap-2.5 text-ink">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>{phase.ownerEffort}</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-stone">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-navy/10 text-navy">
                        <FileCheck2 className="h-2.5 w-2.5" />
                      </span>
                      <span>{phase.huurbakenHandles}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation Checklist Split */}
      <section className="border-t border-hairline bg-alabaster py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              <span className="h-[2px] w-5 bg-copper" />
              <span>{copy.docsEyebrow}</span>
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl lg:text-4xl">
              {copy.docsTitle}
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-stone sm:mt-4 sm:text-base">
              {copy.docsSubtitle}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
            {/* Stage 1 Card */}
            <Reveal direction="left" className="flex">
              <div className="card-institutional flex h-full w-full flex-col justify-between rounded-xl border border-hairline bg-surface p-6 sm:p-8">
                <div>
                  <span className="inline-flex rounded-full border border-copper/25 bg-copper/10 px-3 py-1 text-xs font-semibold text-copper">
                    {copy.stageInitial.badge}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-navy sm:text-2xl">
                    {copy.stageInitial.title}
                  </h3>
                  <p className="mt-2 text-sm text-stone">
                    {copy.stageInitial.subtitle}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 border-t border-hairline pt-6 text-sm text-ink">
                  {copy.stageInitial.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-white">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Stage 2 Card */}
            <Reveal direction="right" delay={0.08} className="flex">
              <div className="card-institutional flex h-full w-full flex-col justify-between rounded-xl bg-navy p-6 text-alabaster sm:p-8">
                <div>
                  <span className="inline-flex rounded-full border border-alabaster/20 bg-alabaster/10 px-3 py-1 text-xs font-semibold text-alabaster">
                    {copy.stageClosing.badge}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                    {copy.stageClosing.title}
                  </h3>
                  <p className="mt-2 text-sm text-alabaster/75">
                    {copy.stageClosing.subtitle}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 border-t border-alabaster/15 pt-6 text-sm text-alabaster/90">
                  {copy.stageClosing.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-copper text-white">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Built-in Safeguards + CTA Banner */}
      <section className="border-t border-hairline bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              <span className="h-[2px] w-5 bg-copper" />
              <span>{copy.guaranteesEyebrow}</span>
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl lg:text-4xl">
              {copy.guaranteesTitle}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {copy.guarantees.map((item, idx) => {
              const Icon = guaranteeIcons[item.key];
              return (
                <Reveal key={item.key} direction="up" delay={idx * 0.09} className="h-full">
                  <div className="group h-full rounded-xl border border-hairline bg-alabaster/65 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-navy/30 hover:bg-alabaster hover:shadow-sm">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-alabaster transition-all duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3 group-hover:bg-copper group-hover:text-white">
                      <Icon className="h-5 w-5 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-6" />
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-stone">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* CTA Banner */}
          <Reveal direction="scale" delay={0.1}>
            <div className="mt-14 rounded-xl bg-navy p-8 text-alabaster sm:mt-16 sm:p-12">
              <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <h3 className="text-2xl font-bold text-white sm:text-3xl">
                    {copy.ctaTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-alabaster/80 sm:text-base">
                    {copy.ctaSubtitle}
                  </p>
                </div>
                <Link
                  href="/#waardebepaling"
                  className="btn-cta btn-cta-on-navy inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-md bg-copper px-6 py-3.5 text-sm font-semibold text-white md:w-auto"
                >
                  <span>{copy.ctaButton}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
