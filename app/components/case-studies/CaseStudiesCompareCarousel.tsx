"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
} from "framer-motion";
import { ArrowLeft, ArrowRight, GitCompareArrows } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import MotionReveal from "@/app/components/home/MotionReveal";
import { cn } from "@/lib/utils";
import { sensitivityComparisons } from "./caseStudiesData";

export default function CaseStudiesCompareCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const current = sensitivityComparisons[activeIndex];

  const handleStep = (delta: number) => {
    setActiveIndex(
      (prev) =>
        (prev + delta + sensitivityComparisons.length) %
        sensitivityComparisons.length
    );
  };

  return (
    <section
      aria-labelledby="compare-carousel-heading"
      className="border-y border-[#172B3A]/10 bg-[#F6F5F1] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#172B3A]/14 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                02 / Comparative FDS Verification
              </p>
            </div>
            <h2
              id="compare-carousel-heading"
              className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.75rem]"
            >
              Side-by-Side Scenario{" "}
              <span className="text-[#924B27]">Sensitivity Testing.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span className="mr-2 font-mono text-xs font-bold tracking-[0.12em] text-[#475A66]">
              {String(activeIndex + 1).padStart(2, "0")} / 03
            </span>
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous FDS comparison study"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#172B3A]/20 bg-white text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-[#172B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#924B27]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next FDS comparison study"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#172B3A]/20 bg-white text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-[#172B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#924B27]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </MotionReveal>

        {/* Deep Navy Comparison Workbench */}
        <div className="mt-8 border border-[#172B3A]/15 bg-[#142636] p-6 text-white shadow-[0_18px_48px_rgba(23,43,58,0.12)] sm:p-8 lg:p-10">
          {/* Selector Tabs */}
          <div className="flex flex-col justify-between gap-5 border-b border-white/12 pb-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E39C74]/40 bg-[#1D3549] text-[#E39C74]">
                <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#E39C74] uppercase">
                NIST FDS · Smokeview Sensitivity Comparisons
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Select comparative CFD simulation slide"
              className="flex flex-wrap gap-2 lg:shrink-0"
            >
              {sensitivityComparisons.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`cmp-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls={`cmp-panel-${item.id}`}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "min-h-[40px] border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E39C74]",
                      selected
                        ? "border-[#E39C74] bg-[#A25832] text-white"
                        : "border-white/18 bg-[#1D3549] text-[#DCE4EA] hover:border-white/40 hover:text-white"
                    )}
                  >
                    {item.code} · {item.title.split(" — ")[0]}
                  </button>
                );
              })}
            </div>
          </div>

          <LazyMotion features={domAnimation} strict>
            <AnimatePresence mode="wait">
              <m.div
                key={current.id}
                role="tabpanel"
                id={`cmp-panel-${current.id}`}
                aria-labelledby={`cmp-tab-${current.id}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                  <div>
                    <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#E39C74] uppercase">
                      {current.subtitle}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white">
                      {current.title}
                    </h3>
                    <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#CBD5DD] sm:text-[15px]">
                      {current.summary}
                    </p>
                  </div>

                  <Link
                    href={current.href}
                    className={buttonClasses({
                      variant: "copper",
                      size: "md",
                      className: "shrink-0 self-start lg:self-auto",
                    })}
                  >
                    Inspect Full Interactive Study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Before & After Calibration Canvases */}
                <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <figure className="border border-white/15 bg-white p-3 sm:p-4">
                    <figcaption className="flex items-center justify-between border-b border-[#172B3A]/12 pb-2.5 text-[11px] font-bold tracking-[0.08em] text-[#172B3A] uppercase">
                      <span>{current.beforeLabel}</span>
                      <span className="font-mono text-[#924B27]">
                        {current.beforeTag}
                      </span>
                    </figcaption>
                    <div className="relative mt-3 aspect-[16/9] w-full overflow-hidden bg-white">
                      <Image
                        src={current.beforeImage}
                        alt={current.beforeAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 46vw"
                        className="object-contain"
                      />
                    </div>
                  </figure>

                  <figure className="border border-[#E39C74]/50 bg-white p-3 sm:p-4">
                    <figcaption className="flex items-center justify-between border-b border-[#172B3A]/12 pb-2.5 text-[11px] font-bold tracking-[0.08em] text-[#172B3A] uppercase">
                      <span>{current.afterLabel}</span>
                      <span className="font-mono text-[#172B3A]">
                        {current.afterTag}
                      </span>
                    </figcaption>
                    <div className="relative mt-3 aspect-[16/9] w-full overflow-hidden bg-white">
                      <Image
                        src={current.afterImage}
                        alt={current.afterAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 46vw"
                        className="object-contain"
                      />
                    </div>
                  </figure>
                </div>
              </m.div>
            </AnimatePresence>
          </LazyMotion>
        </div>
      </div>
    </section>
  );
}
