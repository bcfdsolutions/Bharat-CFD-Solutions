"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Floating back-to-top engineering pill shown after scrolling down long pages.
 */
export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateVisibility = () => {
      rafId = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const threshold = scrollable > 0 ? Math.min(scrollable * 0.28, 520) : 480;
      setVisible(window.scrollY > threshold);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateVisibility);
      }
    };

    updateVisibility();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={cn(
        "fixed bottom-6 right-5 z-40 inline-flex items-center gap-2 border border-[#172B3A]/20 bg-[#172B3A]/92 px-3.5 py-2.5 font-mono text-[11px] font-bold tracking-[0.12em] text-white uppercase shadow-[0_12px_28px_rgba(23,43,58,0.22)] backdrop-blur-sm transition-all duration-300 hover:border-[#E39C74] hover:bg-[#0F1F2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A25832] sm:right-8",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      )}
    >
      <ArrowUp className="h-3.5 w-3.5 text-[#E39C74]" aria-hidden="true" />
      <span>Top</span>
    </button>
  );
}
