"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  LazyMotion,
  domAnimation,
  m,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Layers,
} from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import MotionReveal from "@/app/components/home/MotionReveal";
import { cn } from "@/lib/utils";
import { engineeringServices } from "./servicesData";

interface ServicesCarouselProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export default function ServicesCarousel({
  activeIndex,
  onSelectIndex,
}: ServicesCarouselProps) {
  const shouldReduceMotion = useReducedMotion();
  const current = engineeringServices[activeIndex];

  const handleStep = (delta: number) => {
    onSelectIndex(
      (activeIndex + delta + engineeringServices.length) %
        engineeringServices.length
    );
  };

  return (
    <section
      id="service-spotlight"
      aria-labelledby="spotlight-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Header & Prev/Next Carousel Controls */}
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#172B3A]/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                01 / Interactive Discipline Explorer
              </p>
            </div>

            <h2
              id="spotlight-heading"
              className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.75rem]"
            >
              Six Specialized Disciplines{" "}
              <span className="text-[#924B27]">Under One Roof.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span className="mr-2 font-mono text-xs font-bold tracking-[0.12em] text-[#475A66]">
              {String(activeIndex + 1).padStart(2, "0")} / 06
            </span>
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous engineering service"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#172B3A]/20 bg-[#FAF9F6] text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-[#172B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#924B27]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next engineering service"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#172B3A]/20 bg-[#FAF9F6] text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-[#172B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#924B27]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </MotionReveal>

        {/* Horizontal Discipline Tab Selector */}
        <div
          role="tablist"
          aria-label="Select CFD engineering service discipline"
          className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
        >
          {engineeringServices.map((svc, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={svc.id}
                type="button"
                role="tab"
                id={`svc-tab-${svc.id}`}
                aria-selected={isSelected}
                aria-controls={`svc-panel-${svc.id}`}
                onClick={() => onSelectIndex(idx)}
                className={cn(
                  "flex min-h-[52px] flex-col items-start justify-center border px-3.5 py-2.5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#924B27]",
                  isSelected
                    ? "border-[#172B3A] bg-[#172B3A] text-white shadow-[0_8px_24px_rgba(23,43,58,0.14)]"
                    : "border-[#172B3A]/12 bg-[#FAF9F6] text-[#172B3A] hover:border-[#924B27]/50 hover:bg-white"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px] font-bold tracking-[0.14em]",
                    isSelected ? "text-[#E39C74]" : "text-[#924B27]"
                  )}
                >
                  {svc.code}
                </span>
                <span className="mt-0.5 text-xs font-semibold tracking-[0.01em] sm:text-[13px]">
                  {svc.shortTitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Main Animated Service Spotlight Stage */}
        <LazyMotion features={domAnimation} strict>
          <div className="mt-6 overflow-hidden border border-[#172B3A]/14 bg-[#FAF9F6] shadow-[0_18px_48px_rgba(23,43,58,0.06)]">
            <AnimatePresence mode="wait">
              <m.div
                key={current.id}
                role="tabpanel"
                id={`svc-panel-${current.id}`}
                aria-labelledby={`svc-tab-${current.id}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Visual Plate Side */}
                <div className="border-b border-[#172B3A]/12 bg-white p-3 sm:p-4 lg:col-span-7 lg:border-b-0 lg:border-r">
                  <div className="flex items-center justify-between border-b border-[#172B3A]/10 px-1.5 pb-2.5 text-[10px] font-bold tracking-[0.14em] text-[#475A66] uppercase">
                    <span>
                      Plate {current.code} — {current.title}
                    </span>
                    <span className="font-mono text-[#924B27]">
                      {current.solverLabel}
                    </span>
                  </div>

                  <div className="relative mt-3 aspect-[4/3] w-full overflow-hidden bg-[#132535]">
                    <Image
                      src={current.image}
                      alt={current.alt}
                      fill
                      quality={90}
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1720]/80 to-transparent"
                    />
                    <div className="absolute inset-x-4 bottom-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold tracking-[0.12em] text-white uppercase">
                      <span className="bg-[#172B3A]/90 px-2.5 py-1 font-mono text-[#E39C74]">
                        {current.tag}
                      </span>
                      <span className="font-mono text-[#DCE4EA]">
                        {current.keyCriterion}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Specification Side */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#924B27] uppercase">
                        {current.code} / {current.tag}
                      </span>
                      <Layers
                        className="h-4 w-4 text-[#172B3A]/45"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#172B3A] sm:text-[1.85rem]">
                      {current.title}
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-[#475A66] sm:text-[15px]">
                      {current.summary}
                    </p>

                    {/* Engineering Scope Checklist */}
                    <div className="mt-6 border-t border-[#172B3A]/12 pt-5">
                      <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#172B3A] uppercase">
                        Key Engineering Scope
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {current.technicalScope.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-sm leading-snug text-[#293B46]"
                          >
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center bg-[#A25832]/12 text-[#924B27]">
                              <Check className="h-3 w-3" aria-hidden="true" />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Typical Building Typologies */}
                    <div className="mt-6 border-t border-[#172B3A]/12 pt-5">
                      <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#172B3A] uppercase">
                        Typical Applications
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {current.applications.map((app) => (
                          <span
                            key={app}
                            className="border border-[#172B3A]/14 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#293B46]"
                          >
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={`/contact?service=${encodeURIComponent(current.title)}#contact-form`}
                      className={buttonClasses({ variant: "copper", size: "md" })}
                    >
                      Discuss This Service
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/case-studies"
                      className={buttonClasses({
                        variant: "outline-dark",
                        size: "md",
                      })}
                    >
                      View Case Studies
                    </Link>
                  </div>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </LazyMotion>
      </div>
    </section>
  );
}
