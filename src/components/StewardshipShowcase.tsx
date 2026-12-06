"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, Pause, Play, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal } from "@/components/Reveal";

const SLIDE_DURATION_MS = 6500;

export function StewardshipShowcase() {
  const { t } = useApp();
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const chapters = t.showcase.chapters;
  const active = chapters[activeIndex] ?? chapters[0];

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % chapters.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, prefersReducedMotion, chapters.length]);

  const handleSelectChapter = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section
      aria-labelledby="stewardship-showcase-heading"
      className="border-y border-hairline bg-alabaster py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <Reveal direction="up">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                <span className="h-[2px] w-5 bg-copper" />
                <span>{t.showcase.eyebrow}</span>
              </p>
              <h2
                id="stewardship-showcase-heading"
                className="mt-3 text-2xl font-bold leading-tight tracking-tight text-navy sm:text-3xl lg:text-4xl"
              >
                {t.showcase.title}
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-stone sm:mt-4 sm:text-base">
                {t.showcase.subtitle}
              </p>
            </div>

            <Link
              href="/over-ons"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy underline decoration-copper/60 underline-offset-4 transition-colors hover:text-copper"
            >
              <span>{t.showcase.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        {/* Cinematic Visual Walkthrough Frame */}
        <Reveal direction="scale" delay={0.1}>
          <div className="card-institutional mt-10 overflow-hidden rounded-2xl border border-hairline bg-navy text-alabaster sm:mt-12">
          {/* Media Viewport (Video-style Ken Burns Cinema Frame) */}
          <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0.25, scale: prefersReducedMotion ? 1 : 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{
                  opacity: { duration: 0.55, ease: "easeOut" },
                  scale: { duration: 6.5, ease: "linear" },
                }}
                className="absolute inset-0"
              >
                <Image
                  src={active.image}
                  alt={active.title}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1280px"
                  className="object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>

            {/* Cinematic Scrim Overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-navy/15" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/25 to-transparent" />

            {/* Top Controls Bar */}
            <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-3 sm:top-6 sm:right-6 sm:left-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-navy/75 px-3 py-1.5 text-[11px] font-semibold text-alabaster backdrop-blur-md sm:px-3.5 sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 text-copper" />
                <span>{t.showcase.badge}</span>
              </div>

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? t.showcase.pauseLabel : t.showcase.playLabel}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-navy/75 px-3 py-1.5 text-[11px] font-semibold text-alabaster backdrop-blur-md transition-colors hover:bg-navy sm:px-3.5 sm:text-xs"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-copper" />
                    <span className="hidden sm:inline">{t.showcase.pauseLabel}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-copper" />
                    <span className="hidden sm:inline">{t.showcase.playLabel}</span>
                  </>
                )}
              </button>
            </div>

            {/* Bottom Editorial Caption Overlay */}
            <div className="absolute right-4 bottom-4 left-4 sm:right-8 sm:bottom-8 sm:left-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-2xl"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-copper px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                      {active.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-white/12 px-2.5 py-0.5 text-[11px] font-medium text-alabaster/95 backdrop-blur-xs">
                      <MapPin className="h-3 w-3 text-copper" />
                      <span>{active.location}</span>
                    </span>
                    <span className="hidden rounded border border-white/20 bg-navy/60 px-2.5 py-0.5 text-[11px] font-semibold text-alabaster tabular-nums backdrop-blur-xs sm:inline-block">
                      {active.metric}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold leading-snug text-white sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-xs leading-relaxed text-alabaster/85 sm:text-sm md:text-base">
                    {active.caption}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Interactive 3-Chapter Timeline Selector */}
          <div className="grid grid-cols-1 divide-y divide-alabaster/12 bg-navy-deep sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {chapters.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleSelectChapter(idx)}
                  className={`group relative cursor-pointer px-5 py-4 text-left transition-colors sm:px-6 sm:py-5 ${
                    isActive
                      ? "bg-navy text-white"
                      : "bg-navy-deep text-alabaster/65 hover:bg-navy/70 hover:text-alabaster"
                  }`}
                >
                  {/* Animated Top Progress Bar */}
                  <div className="absolute top-0 right-0 left-0 h-[2px] bg-alabaster/10">
                    {isActive && (
                      <motion.div
                        key={`${chapter.id}-${isPlaying ? "play" : "pause"}`}
                        initial={{ width: "0%" }}
                        animate={{
                          width: isPlaying && !prefersReducedMotion ? "100%" : "100%",
                        }}
                        transition={{
                          duration:
                            isPlaying && !prefersReducedMotion
                              ? SLIDE_DURATION_MS / 1000
                              : 0.2,
                          ease: "linear",
                        }}
                        className="h-full bg-copper"
                      />
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-heading text-xs font-bold tracking-wider ${
                        isActive ? "text-copper" : "text-alabaster/45"
                      }`}
                    >
                      {chapter.number} · {chapter.tag}
                    </span>
                    <span className="text-[11px] font-medium text-alabaster/60 tabular-nums">
                      {chapter.metric}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-1 text-sm font-semibold">
                    {chapter.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
