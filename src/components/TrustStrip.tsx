"use client";

import React, { useEffect, useRef } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useApp } from "@/context/AppContext";

interface CounterConfig {
  from: number;
  to: number;
  prefix: string;
  suffix: string;
  duration: number;
}

function AnimatedCounter({
  config,
  shouldAnimate,
}: {
  config: CounterConfig;
  shouldAnimate: boolean;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const format = (val: number) =>
      `${config.prefix}${Math.round(val)}${config.suffix}`;

    if (prefersReducedMotion || hasAnimatedRef.current) {
      el.textContent = format(config.to);
      return;
    }

    if (!shouldAnimate) {
      el.textContent = format(config.from);
      return;
    }

    hasAnimatedRef.current = true;
    const controls = animate(config.from, config.to, {
      duration: config.duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (spanRef.current) {
          spanRef.current.textContent = format(latest);
        }
      },
      onComplete: () => {
        if (spanRef.current) {
          spanRef.current.textContent = format(config.to);
        }
      },
    });

    return () => {
      controls.stop();
    };
  }, [
    config.from,
    config.to,
    config.prefix,
    config.suffix,
    config.duration,
    shouldAnimate,
    prefersReducedMotion,
  ]);

  return (
    <span
      ref={spanRef}
      className="font-heading text-2xl font-bold tracking-tight text-white tabular-nums sm:text-4xl lg:text-[2.6rem]"
    >
      {`${config.prefix}${config.to}${config.suffix}`}
    </span>
  );
}

export function TrustStrip() {
  const { locale, t } = useApp();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.4,
  });

  const counterConfigs: CounterConfig[] = [
    { from: 0, to: 180, prefix: "€", suffix: "M+", duration: 1.5 },
    {
      from: 0,
      to: 48,
      prefix: "",
      suffix: locale === "nl" ? " uur" : "h",
      duration: 1.25,
    },
    { from: 5, to: 0, prefix: "", suffix: "%", duration: 1.1 },
    { from: 0, to: 100, prefix: "", suffix: "%", duration: 1.45 },
  ];

  return (
    <section
      ref={sectionRef}
      aria-label={t.trustStrip.label}
      className="border-y border-alabaster/10 bg-navy text-alabaster"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-2 items-start justify-items-center gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-alabaster/15">
          {t.trustStrip.metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 26 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.1,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              className="flex w-full flex-col items-center justify-center px-2 text-center sm:px-4 lg:px-7"
            >
              <AnimatedCounter
                config={counterConfigs[idx] ?? counterConfigs[0]}
                shouldAnimate={isInView}
              />
              <span className="mt-2 text-sm font-semibold text-copper">
                {metric.label}
              </span>
              <span className="mt-1.5 max-w-[220px] text-xs leading-relaxed text-alabaster/72">
                {metric.detail}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
