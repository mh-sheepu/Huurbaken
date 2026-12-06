"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, Copy, Download } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { HuurbakenLogo } from "@/components/HuurbakenLogo";

const BRAND_COLORS = [
  {
    name: "Deep Slate Navy",
    role: "Primary Brand",
    hex: "#0F2439",
    darkText: false,
  },
  {
    name: "Architectural Forest",
    role: "Secondary / Trust",
    hex: "#1E4D3B",
    darkText: false,
  },
  {
    name: "Terracotta Copper",
    role: "Warm Accent / CTA",
    hex: "#C86D51",
    darkText: false,
  },
  {
    name: "Warm Alabaster",
    role: "Light Canvas",
    hex: "#F8F7F4",
    darkText: true,
  },
  {
    name: "Pure Crisp White",
    role: "Surface / Cards",
    hex: "#FFFFFF",
    darkText: true,
  },
  {
    name: "Charcoal Ink",
    role: "Primary Text",
    hex: "#181C20",
    darkText: false,
  },
  {
    name: "Cool Stone",
    role: "Muted Text",
    hex: "#5A6572",
    darkText: false,
  },
  {
    name: "Subtle Hairline",
    role: "Borders",
    hex: "#E2E0D8",
    darkText: true,
  },
];

export function BrandClient() {
  const { t } = useApp();
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-hairline bg-alabaster py-14 sm:py-18 lg:py-20">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/about-portfolio.jpg"
            alt="Huurbaken architectural brand identity"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-18"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-alabaster via-alabaster/94 to-alabaster/78" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone transition-colors hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.nav.home}</span>
          </Link>

          <p className="mt-6 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
            <span className="h-[2px] w-5 bg-copper" />
            <span>{t.brandKit.eyebrow}</span>
          </p>
          <h1 className="mt-3 text-[1.9rem] font-bold leading-tight tracking-tight text-navy sm:text-4xl lg:text-5xl">
            {t.brandKit.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone">
            {t.brandKit.lead}
          </p>
        </div>
      </section>

      {/* Logo & Favicon Section */}
      <section className="bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-navy sm:text-3xl">
                {t.brandKit.logoTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-stone sm:text-base">
                {t.brandKit.logoSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="/huurbaken-logo.svg"
                download="huurbaken-logo.svg"
                className="inline-flex items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-xs font-semibold text-alabaster transition-colors hover:bg-navy-deep"
              >
                <Download className="h-3.5 w-3.5 text-copper" />
                <span>{t.brandKit.downloadLogo}</span>
              </a>
              <a
                href="/favicon.svg"
                download="favicon.svg"
                className="inline-flex items-center gap-2 rounded-md border border-hairline bg-alabaster px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-navy/40"
              >
                <Download className="h-3.5 w-3.5 text-copper" />
                <span>{t.brandKit.downloadFavicon}</span>
              </a>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* Light Surface Preview */}
            <div className="flex flex-col justify-between rounded-xl border border-hairline bg-alabaster p-8 md:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone">
                {t.brandKit.lightSurface}
              </span>
              <div className="flex items-center justify-center py-10">
                <HuurbakenLogo variant="dark" className="h-12 w-auto" />
              </div>
              <span className="font-mono text-xs text-stone">
                /public/huurbaken-logo.svg
              </span>
            </div>

            {/* Dark Surface Preview */}
            <div className="flex flex-col justify-between rounded-xl bg-navy p-8 text-alabaster md:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-alabaster/60">
                {t.brandKit.darkSurface}
              </span>
              <div className="flex items-center justify-center py-10">
                <HuurbakenLogo variant="light" className="h-12 w-auto" />
              </div>
              <span className="font-mono text-xs text-alabaster/60">
                HuurbakenLogo variant=&quot;light&quot;
              </span>
            </div>

            {/* Favicon Preview */}
            <div className="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-8 md:col-span-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone">
                {t.brandKit.faviconLabel}
              </span>
              <div className="flex items-center justify-center gap-4 py-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/favicon.svg"
                  alt="Huurbaken Favicon"
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-lg shadow-sm"
                />
              </div>
              <span className="font-mono text-[11px] text-stone">
                /favicon.svg
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Color Palette */}
      <section className="border-t border-hairline bg-alabaster py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">
            {t.brandKit.colorsTitle}
          </h2>
          <p className="mt-2 text-sm text-stone sm:text-base">
            {t.brandKit.colorsSubtitle}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND_COLORS.map((color) => {
              const isCopied = copiedHex === color.hex;
              return (
                <button
                  key={color.hex}
                  type="button"
                  onClick={() => handleCopy(color.hex)}
                  className="group cursor-pointer overflow-hidden rounded-xl border border-hairline bg-surface text-left shadow-2xs transition-all hover:border-navy/35 hover:shadow-sm"
                >
                  <div
                    className="flex h-24 items-end justify-end p-3"
                    style={{ backgroundColor: color.hex }}
                  >
                    <span
                      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] font-semibold backdrop-blur-xs ${
                        color.darkText
                          ? "bg-navy/10 text-navy"
                          : "bg-white/15 text-white"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>{t.brandKit.copiedHex}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3 opacity-80" />
                          <span>{t.brandKit.copyHex}</span>
                        </>
                      )}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-heading text-sm font-bold text-navy">
                        {color.name}
                      </span>
                      <span className="font-mono text-xs font-semibold text-stone">
                        {color.hex}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-stone">{color.role}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Typography Specimens */}
      <section className="border-t border-hairline bg-surface py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-navy sm:text-3xl">
            {t.brandKit.typographyTitle}
          </h2>
          <p className="mt-2 text-sm text-stone sm:text-base">
            {t.brandKit.typographySubtitle}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-hairline bg-alabaster/60 p-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-copper">
                {t.brandKit.headingsRole}
              </span>
              <div className="mt-2 font-heading text-2xl font-bold text-navy">
                Plus Jakarta Sans
              </div>
              <p className="mt-5 font-heading text-3xl font-bold leading-tight text-navy">
                {t.brandKit.sampleHeading}
              </p>
              <p className="mt-4 font-mono text-xs text-stone">
                Aa Bb Cc Dd Ee Ff Gg Hh 0123456789 € %
              </p>
            </div>

            <div className="rounded-xl border border-hairline bg-alabaster/60 p-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-forest">
                {t.brandKit.bodyRole}
              </span>
              <div className="mt-2 font-sans text-2xl font-semibold text-navy">
                Inter
              </div>
              <p className="mt-5 font-sans text-base leading-relaxed text-ink tabular-nums">
                {t.brandKit.sampleBody}
              </p>
              <p className="mt-4 font-mono text-xs text-stone">
                Aa Bb Cc Dd Ee Ff Gg Hh 0123456789 € %
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
