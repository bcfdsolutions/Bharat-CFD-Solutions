"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeftRight, GitCompareArrows } from "lucide-react";

interface PaneConfig {
  imageSrc: string;
  imageAlt: string;
  imageFilter?: string;
  badgeText: string;
  badgeVariant: "good" | "bad";
  infoTitle: string;
  infoDescription: string;
  infoVariant: "good" | "bad";
}

interface BeforeAfterSliderProps {
  headerBadge: string;
  leftPane: PaneConfig;
  rightPane: PaneConfig;
  footerText: string;
}

export default function BeforeAfterSlider({
  headerBadge,
  leftPane,
  rightPane,
  footerText,
}: BeforeAfterSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const interactedRef = useRef(false);
  const [percent, setPercent] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [hintVisible, setHintVisible] = useState(true);

  const markInteracted = useCallback(() => {
    interactedRef.current = true;
    setHintVisible(false);
  }, []);

  // Gentle one-time horizontal peek-nudge when first scrolled into view.
  useEffect(() => {
    const el = sliderRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animFrame = 0;
    let hasPlayed = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasPlayed || interactedRef.current) return;
        hasPlayed = true;
        observer.disconnect();

        const start = performance.now();
        const duration = 1050;

        const step = (now: number) => {
          if (interactedRef.current) return;
          const t = Math.min((now - start) / duration, 1);
          // Smooth damped single-cycle oscillation (+5.5% -> -4.5% -> 0%)
          const offset = Math.sin(t * Math.PI * 2) * (1 - t) * 6;
          setPercent(Number((50 + offset).toFixed(2)));
          if (t < 1) {
            animFrame = window.requestAnimationFrame(step);
          } else {
            setPercent(50);
          }
        };

        animFrame = window.requestAnimationFrame(step);
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (animFrame) window.cancelAnimationFrame(animFrame);
    };
  }, []);

  const updatePosition = useCallback((clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = Math.min(Math.max((clientX - rect.left) / rect.width, 0.02), 0.98);
    setPercent(Number((p * 100).toFixed(2)));
  }, []);

  useEffect(() => {
    if (!dragging) return;

    const handleMouseMove = (e: MouseEvent) => updatePosition(e.clientX);
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) updatePosition(e.touches[0].clientX);
    };
    const stopDrag = () => setDragging(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", stopDrag);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", stopDrag);
    };
  }, [dragging, updatePosition]);

  const badgeClasses = (variant: "good" | "bad") =>
    variant === "good"
      ? "bg-emerald-900/92 text-emerald-100 border border-emerald-400/40"
      : "bg-rose-900/92 text-rose-100 border border-rose-400/40";

  return (
    <div className="overflow-hidden border border-[#172B3A]/14 bg-white shadow-[0_14px_38px_rgba(23,43,58,0.06)]">
      {/* Header Bar + Quick Comparison Preset Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#142636] px-5 py-4 text-white sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center border border-[#E39C74]/40 bg-[#1D3549] text-[#E39C74]">
            <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-white sm:text-base">
              CFD Simulation Comparison
            </h3>
            <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#E39C74] uppercase">
              {headerBadge}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { label: "Left 100%", val: 98, active: percent >= 75 },
            { label: "50 / 50", val: 50, active: percent > 25 && percent < 75 },
            { label: "Right 100%", val: 2, active: percent <= 25 },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                markInteracted();
                setPercent(preset.val);
              }}
              className={`min-h-[34px] border px-2.5 py-1 font-mono text-[10px] font-semibold transition-colors ${
                preset.active
                  ? "border-[#E39C74] bg-[#A25832] text-white"
                  : "border-white/18 bg-[#1D3549] text-[#E2E9EE] hover:border-[#E39C74] hover:text-white"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 16:9 True-Color FDS Calibration Canvas */}
      <div
        ref={sliderRef}
        onMouseDown={(e) => {
          setDragging(true);
          markInteracted();
          updatePosition(e.clientX);
        }}
        onTouchStart={(e) => {
          setDragging(true);
          markInteracted();
          if (e.touches[0]) updatePosition(e.touches[0].clientX);
        }}
        role="slider"
        aria-label="Compare FDS simulation before and after scenarios"
        aria-valuemin={2}
        aria-valuemax={98}
        aria-valuenow={Math.round(percent)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            markInteracted();
            setPercent((p) => Math.max(2, p - 5));
          } else if (e.key === "ArrowRight") {
            markInteracted();
            setPercent((p) => Math.min(98, p + 5));
          }
        }}
        className="group relative aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#924B27]"
      >
        {/* RIGHT / AFTER LAYER */}
        <div className="absolute inset-0 bg-white">
          <Image
            src={rightPane.imageSrc}
            alt={rightPane.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-contain p-3 sm:p-4"
          />
          <span
            className={`absolute right-3 top-3 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.12em] uppercase ${badgeClasses(
              rightPane.badgeVariant
            )}`}
          >
            {rightPane.badgeText}
          </span>
        </div>

        {/* LEFT / BEFORE LAYER (CLIPPED WITH CLIP-PATH SO IMAGE COORDINATES STAY EXACTLY ALIGNED!) */}
        <div
          className="absolute inset-0 bg-white"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <Image
            src={leftPane.imageSrc}
            alt={leftPane.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-contain p-3 sm:p-4"
          />
          <span
            className={`absolute left-3 top-3 px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.12em] uppercase ${badgeClasses(
              leftPane.badgeVariant
            )}`}
          >
            {leftPane.badgeText}
          </span>
        </div>

        {/* Center Divider Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-[#172B3A] shadow-[0_0_8px_rgba(255,255,255,0.9)]"
          style={{ left: `${percent}%` }}
        />

        {/* Drag Handle */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#A25832] text-white shadow-[0_6px_18px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-110 group-hover:ring-4 group-hover:ring-[#E39C74]/35 ${
            dragging ? "scale-110 ring-4 ring-[#E39C74]/45" : ""
          }`}
          style={{ left: `${percent}%` }}
        >
          <ArrowLeftRight className="h-4 w-4" />
        </div>

        {hintVisible && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 z-20 -translate-x-1/2 bg-[#142636]/88 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-white uppercase">
            ← Drag slider to compare →
          </div>
        )}
      </div>

      {/* Technical Takeaways Grid */}
      <div className="grid grid-cols-1 border-t border-[#172B3A]/12 md:grid-cols-2">
        <div
          className={`border-b border-[#172B3A]/10 bg-[#FAF9F6] p-5 md:border-b-0 md:border-r ${
            leftPane.infoVariant === "good"
              ? "border-l-4 border-l-emerald-700"
              : "border-l-4 border-l-rose-700"
          }`}
        >
          <h4 className="text-sm font-bold text-[#172B3A]">
            {leftPane.infoTitle}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-[#475A66]">
            {leftPane.infoDescription}
          </p>
        </div>

        <div
          className={`bg-[#FAF9F6] p-5 ${
            rightPane.infoVariant === "good"
              ? "border-l-4 border-l-emerald-700"
              : "border-l-4 border-l-rose-700"
          }`}
        >
          <h4 className="text-sm font-bold text-[#172B3A]">
            {rightPane.infoTitle}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-[#475A66]">
            {rightPane.infoDescription}
          </p>
        </div>
      </div>

      <div className="border-t border-[#172B3A]/10 bg-[#F5F4F0] px-5 py-3 font-mono text-[10px] font-bold tracking-[0.12em] text-[#475A66] uppercase sm:px-6">
        {footerText}
      </div>
    </div>
  );
}
