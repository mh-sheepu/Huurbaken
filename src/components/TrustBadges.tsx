"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Landmark,
  Lock,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const badgeIcons = {
  notary: Scale,
  gdpr: Lock,
  equity: Landmark,
  tenants: ShieldCheck,
};

export function TrustBadges() {
  const { t } = useApp();

  return (
    <section
      aria-labelledby="trust-badges-heading"
      className="border-t border-hairline bg-alabaster py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
              <span className="h-[2px] w-5 bg-copper" />
              <span>{t.trustBadges.eyebrow}</span>
            </p>
            <h2
              id="trust-badges-heading"
              className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl lg:text-4xl"
            >
              {t.trustBadges.title}
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-stone sm:mt-4 sm:text-base">
              {t.trustBadges.subtitle}
            </p>
          </div>

          <a
            href="#waardebepaling"
            className="btn-cta hidden shrink-0 items-center justify-center gap-2 rounded-md bg-copper px-6 py-3 text-sm font-semibold text-white shadow-xs md:inline-flex"
          >
            <span>{t.trustBadges.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4">
          {t.trustBadges.badges.map((badge, idx) => {
            const Icon = badgeIcons[badge.key];
            return (
              <motion.div
                key={badge.key}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22, margin: "0px 0px -70px 0px" }}
                transition={{
                  duration: 0.85,
                  delay: idx * 0.1,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="group flex flex-col items-center rounded-xl border border-hairline bg-surface p-4 text-center shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-navy/30 hover:shadow-sm sm:p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-forest/20 bg-forest/8 text-forest transition-all duration-300 ease-out group-hover:scale-105 group-hover:border-forest group-hover:bg-forest group-hover:text-white sm:h-12 sm:w-12">
                  <Icon className="h-4.5 w-4.5 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6 sm:h-5 sm:w-5" />
                </div>

                <span className="mt-3 inline-flex items-center rounded-full border border-hairline bg-alabaster px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-copper sm:mt-4 sm:px-2.5 sm:text-[11px]">
                  {badge.tag}
                </span>

                <h3 className="mt-2.5 font-heading text-sm font-bold leading-snug text-navy sm:mt-3 sm:text-base">
                  {badge.title}
                </h3>

                <p className="mt-1.5 text-[11px] leading-relaxed text-stone sm:mt-2 sm:text-xs">
                  {badge.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 flex md:hidden">
          <a
            href="#waardebepaling"
            className="btn-cta inline-flex w-full items-center justify-center gap-2 rounded-md bg-copper px-6 py-3.5 text-sm font-semibold text-white shadow-xs"
          >
            <span>{t.trustBadges.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
