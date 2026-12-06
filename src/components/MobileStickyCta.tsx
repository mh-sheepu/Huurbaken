"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function MobileStickyCta() {
  const { t } = useApp();
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const target = document.getElementById("waardebepaling");
    let observer: IntersectionObserver | null = null;
    if (target && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          setFormVisible(entries.some((entry) => entry.isIntersecting));
        },
        { threshold: 0.12 }
      );
      observer.observe(target);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = pastHero && !formVisible;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed right-0 bottom-0 left-0 z-40 border-t border-hairline bg-surface/95 px-4 py-3 shadow-[0_-4px_20px_-6px_rgba(15,36,57,0.14)] backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-navy">
                {t.mobileStickyCta.label}
              </p>
              <p className="truncate text-[11px] text-stone">
                {t.mobileStickyCta.sublabel}
              </p>
            </div>
            <a
              href="#waardebepaling"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-copper px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-copper-hover"
            >
              <span>{t.mobileStickyCta.button}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
