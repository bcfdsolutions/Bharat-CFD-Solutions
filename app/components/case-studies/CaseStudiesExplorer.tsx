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
import { ArrowRight, Eye, Layers } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import MotionReveal from "@/app/components/home/MotionReveal";
import { cn } from "@/lib/utils";
import { caseStudiesList, type CaseStudyItem } from "./caseStudiesData";

const categories = [
  "All",
  "Fire Engineering",
  "Smoke Control",
  "Smoke Ventilation",
] as const;

type CategoryFilter = (typeof categories)[number];
type VisualMode = "arch" | "fds";

export default function CaseStudiesExplorer() {
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const [visualMode, setVisualMode] = useState<VisualMode>("arch");
  const shouldReduceMotion = useReducedMotion();

  const filteredStudies =
    filter === "All"
      ? caseStudiesList
      : caseStudiesList.filter((c) => c.category === filter);

  const featuredStudy = filteredStudies.find((c) => c.featured);
  const gridStudies = featuredStudy
    ? filteredStudies.filter((c) => c.id !== featuredStudy.id)
    : filteredStudies;

  const renderCardImage = (study: CaseStudyItem, isFeatured = false) => {
    const src = visualMode === "arch" ? study.archImage : study.fdsImage;
    const alt = visualMode === "arch" ? study.archAlt : study.fdsAlt;
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden",
          isFeatured ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]" : "aspect-[16/10]",
          visualMode === "fds" ? "bg-white p-3" : "bg-[#132535]"
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          quality={90}
          sizes={
            isFeatured
              ? "(max-width: 1024px) 100vw, 52vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className={cn(
            "transition-transform duration-700 ease-out group-hover:scale-[1.03]",
            visualMode === "fds" ? "object-contain p-2" : "object-cover"
          )}
        />
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-16",
            visualMode === "arch"
              ? "bg-gradient-to-t from-[#0B1720]/80 to-transparent"
              : "bg-gradient-to-t from-[#172B3A]/10 to-transparent"
          )}
        />
        <div className="absolute inset-x-4 bottom-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold tracking-[0.12em] uppercase">
          <span className="bg-[#172B3A]/92 px-2.5 py-1 font-mono text-white">
            Case Study {study.number}
          </span>
          <span
            className={cn(
              "font-mono",
              visualMode === "arch" ? "text-[#E39C74]" : "text-[#924B27]"
            )}
          >
            {visualMode === "arch" ? study.category : study.fdsMetricLabel}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section
      id="case-studies-explorer"
      aria-labelledby="cases-explorer-heading"
      className="relative bg-white py-20 lg:py-28"
    >
      {/* Subtle architectural drafting paper dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(#172B3A_0.75px,transparent_0.75px)] [background-size:28px_28px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Heading + Controls Row */}
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#172B3A]/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                01 / Project Archive &amp; Verification
              </p>
            </div>
            <h2
              id="cases-explorer-heading"
              className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.75rem]"
            >
              CFD Case <span className="text-[#924B27]">Studies.</span>
            </h2>
          </div>

          {/* Architectural Context vs FDS Plot Toggle */}
          <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
            <span className="mr-1 font-mono text-[10px] font-bold tracking-[0.12em] text-[#475A66] uppercase">
              Preview Mode:
            </span>
            <button
              type="button"
              onClick={() => setVisualMode("arch")}
              aria-pressed={visualMode === "arch"}
              className={cn(
                "inline-flex min-h-[40px] items-center gap-1.5 border px-3.5 py-2 text-xs font-semibold transition-colors",
                visualMode === "arch"
                  ? "border-[#172B3A] bg-[#172B3A] text-white"
                  : "border-[#172B3A]/15 bg-[#FAF9F6] text-[#293B46] hover:border-[#172B3A]/40"
              )}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Architectural
            </button>
            <button
              type="button"
              onClick={() => setVisualMode("fds")}
              aria-pressed={visualMode === "fds"}
              className={cn(
                "inline-flex min-h-[40px] items-center gap-1.5 border px-3.5 py-2 text-xs font-semibold transition-colors",
                visualMode === "fds"
                  ? "border-[#924B27] bg-[#A25832] text-white"
                  : "border-[#172B3A]/15 bg-[#FAF9F6] text-[#293B46] hover:border-[#172B3A]/40"
              )}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              FDS Solver Plot
            </button>
          </div>
        </MotionReveal>

        {/* Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter CFD case studies by discipline"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={cn(
                  "min-h-[40px] border px-4 py-2 text-xs font-semibold tracking-[0.03em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#924B27]",
                  active
                    ? "border-[#924B27] bg-[#A25832] text-white"
                    : "border-[#172B3A]/14 bg-[#FAF9F6] text-[#172B3A] hover:border-[#924B27]/50 hover:bg-white"
                )}
              >
                {cat === "All" ? `All Case Studies (${caseStudiesList.length})` : cat}
              </button>
            );
          })}
        </div>

        <LazyMotion features={domAnimation} strict>
          <AnimatePresence mode="wait">
            <m.div
              key={`${filter}-${visualMode}`}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 space-y-6"
            >
              {/* Flagship Featured Card */}
              {featuredStudy && (
                <article className="group grid grid-cols-1 overflow-hidden border border-[#172B3A]/15 bg-[#FAF9F6] shadow-[0_14px_40px_rgba(23,43,58,0.06)] transition-all duration-300 hover:border-[#924B27]/55 lg:grid-cols-12">
                  <div className="border-b border-[#172B3A]/12 lg:col-span-6 lg:border-b-0 lg:border-r">
                    {renderCardImage(featuredStudy, true)}
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.14em] text-[#924B27] uppercase">
                          Featured Study · {featuredStudy.category}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {featuredStudy.tags.map((tag) => (
                            <span
                              key={tag}
                              className="border border-[#172B3A]/12 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#293B46]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h3 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#172B3A] sm:text-[1.85rem]">
                        {featuredStudy.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-semibold text-[#924B27]">
                        {featuredStudy.subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#475A66] sm:text-[15px]">
                        {featuredStudy.summary}
                      </p>

                      <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-[#172B3A]/12 pt-5 sm:grid-cols-3">
                        <div>
                          <dt className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#475A66] uppercase">
                            Solver
                          </dt>
                          <dd className="mt-1 text-xs font-semibold text-[#172B3A]">
                            {featuredStudy.specs.tool}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#475A66] uppercase">
                            Scenarios
                          </dt>
                          <dd className="mt-1 text-xs font-semibold text-[#172B3A]">
                            {featuredStudy.specs.scenario}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#475A66] uppercase">
                            Design Basis
                          </dt>
                          <dd className="mt-1 text-xs font-semibold text-[#172B3A]">
                            {featuredStudy.specs.standardOrSystem}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#172B3A]/12 pt-5">
                      <Link
                        href={featuredStudy.href}
                        className={buttonClasses({ variant: "navy", size: "md" })}
                      >
                        Read Full Case Study
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* Remaining Case Studies Grid */}
              {gridStudies.length > 0 && (
                <div
                  className={cn(
                    "grid grid-cols-1 gap-6",
                    gridStudies.length === 1
                      ? "md:grid-cols-1"
                      : gridStudies.length === 2
                      ? "md:grid-cols-2"
                      : "md:grid-cols-2 lg:grid-cols-3"
                  )}
                >
                  {gridStudies.map((study) => (
                    <article
                      key={study.id}
                      className="group flex flex-col justify-between overflow-hidden border border-[#172B3A]/14 bg-[#FAF9F6] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#924B27]/55 hover:bg-white hover:shadow-[0_14px_34px_rgba(23,43,58,0.08)]"
                    >
                      <div>
                        <div className="border-b border-[#172B3A]/12">
                          {renderCardImage(study)}
                        </div>

                        <div className="p-6">
                          <div className="flex flex-wrap gap-1.5">
                            {study.tags.map((tag) => (
                              <span
                                key={tag}
                                className="border border-[#172B3A]/12 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-[#293B46]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em] text-[#172B3A] transition-colors group-hover:text-[#924B27]">
                            {study.title}
                          </h3>
                          <p className="mt-1 text-xs font-semibold text-[#924B27]">
                            {study.subtitle}
                          </p>

                          <p className="mt-3 text-sm leading-relaxed text-[#475A66]">
                            {study.summary}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-[#172B3A]/10 px-6 pb-6 pt-4">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-bold tracking-[0.06em] text-[#475A66] uppercase">
                          <span>{study.specs.tool}</span>
                          <span className="text-[#172B3A]">
                            {study.specs.scenario}
                          </span>
                        </div>

                        <Link
                          href={study.href}
                          className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#172B3A] uppercase transition-colors group-hover:text-[#924B27]"
                        >
                          Explore Full Study
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </m.div>
          </AnimatePresence>
        </LazyMotion>
      </div>
    </section>
  );
}
