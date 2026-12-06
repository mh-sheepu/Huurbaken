"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export type RevealDirection = "up" | "left" | "right" | "scale";

interface RevealProps {
  children: React.ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  className?: string;
}

const LUXURY_EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.85,
  className = "",
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialByDirection: Record<
    RevealDirection,
    { opacity: number; x?: number; y?: number; scale?: number }
  > = {
    up: { opacity: 0, y: 36 },
    left: { opacity: 0, x: -52 },
    right: { opacity: 0, x: 52 },
    scale: { opacity: 0, y: 28, scale: 0.97 },
  };

  return (
    <motion.div
      initial={initialByDirection[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.22, margin: "0px 0px -70px 0px" }}
      transition={{
        duration,
        delay,
        ease: LUXURY_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
