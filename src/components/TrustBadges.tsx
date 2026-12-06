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
      className="border-t border-hairline bg-alabaster bg-architectural-grid py-18 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
            {t.trustBadges.eyebrow}
          </p>
          <h2
            id="trust-badges-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl"
          >
            {t.trustBadges.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone sm:text-base">
            {t.trustBadges.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.trustBadges.badges.map((badge, idx) => {
            const Icon = badgeIcons[badge.key];
            return (
              <motion.div
                key={badge.key}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                className="flex flex-col items-center rounded-xl border border-hairline bg-surface p-6 text-center shadow-2xs transition-colors hover:border-navy/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-forest/20 bg-forest/8 text-forest">
                  <Icon className="h-5 w-5" />
                </div>

                <span className="mt-4 inline-flex items-center rounded-full border border-hairline bg-alabaster px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-copper">
                  {badge.tag}
                </span>

                <h3 className="mt-3 font-heading text-base font-bold text-navy">
                  {badge.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-stone">
                  {badge.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#waardebepaling"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-copper px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-copper-hover sm:w-auto sm:py-3"
          >
            <span>{t.trustBadges.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
