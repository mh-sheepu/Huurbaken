"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function ScrollToTop() {
  const { locale } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const label = locale === "nl" ? "Terug naar boven" : "Back to top";

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleScrollTop}
          aria-label={label}
          title={label}
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 12 }}
          transition={{ duration: 0.2 }}
          className="fixed right-4 bottom-20 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-alabaster/20 bg-navy text-alabaster shadow-lg transition-colors hover:border-copper hover:bg-copper hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-copper md:right-6 md:bottom-6"
        >
          <ArrowUp className="h-4.5 w-4.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
