"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import { cn } from "@/lib/utils";
import MotionReveal from "./MotionReveal";

const caseStudies = [
  {
    code: "Case Study 03",
    badge: "Featured · Fire Life Safety",
    category: "FDS · Metro Transit",
    title: "Elevated Metro Station",
    subtitle: "FDS Smoke Management and ASET Assessment",
    description:
      "Comparative Fire Dynamics Simulator (FDS) assessment evaluating 25% versus 50% platform façade openings under a credible train fire scenario to protect visibility, tenability and Available Safe Egress Time (ASET).",
    solver: "FDS · Smokeview",
    metric: "ASET & Visibility",
    href: "/smoke-management-assessment-elevated-metro-station-fds",
    image: "/images/case-metro-station-fds.jpg",
    alt: "Elevated metro station platform FDS smoke management and natural louver exhaust visualization",
  },
  {
    code: "Case Study 01",
    badge: "Smoke Control",
    category: "NFPA 92 · Atrium",
    title: "Atrium Smoke Control",
    subtitle: "The Impact of Smoke Barriers",
    description:
      "Comparative FDS simulation under a fast-growth fire demonstrating how passive smoke barriers channel smoke upward toward roof extraction under NFPA 92.",
    solver: "FDS · NFPA 92",
    metric: "Clear Layer Height",
    href: "/atrium_case_study",
    image: "/images/case-atrium-smoke-control.jpg",
    alt: "Atrium smoke barrier channeling buoyant smoke plume toward roof extraction",
  },
  {
    code: "Case Study 02",
    badge: "Smoke Ventilation",
    category: "Wind Sensitivity",
    title: "Warehouse Smoke Ventilation",
    subtitle: "Performance Under Wind-Driven Conditions",
    description:
      "FDS evaluation of roof-mounted smoke vents comparing still-air stratification against wind-driven inflow through open roller shutters.",
    solver: "FDS · Transient",
    metric: "Vent Effectiveness",
    href: "/warehouse-smoke-ventilation",
    image: "/images/case-warehouse-smoke-ventilation.jpg",
    alt: "High-bay warehouse smoke ventilation CFD airflow streamlines toward roof vents",
  },
  {
    code: "Case Study 04",
    badge: "Fire Engineering",
    category: "Jet Fan CFD",
    title: "Underground Car Park",
    subtitle: "Fire and Smoke Simulation",
    description:
      "Transient FDS analysis of jet fan airflow, visibility contours and mechanical smoke extraction during a credible fast-growth car fire.",
    solver: "FDS · Jet Fan CFD",
    metric: "4MW Smoke Control",
    href: "/underground-carpark-fire-simulation",
    image: "/images/case-underground-carpark.jpg",
    alt: "Underground car park impulse jet fans directing smoke velocity streamlines toward extract grilles",
  },
];

export default function HomeCaseStudies() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const selectSlide = (nextIndex: number) => {
    const wrapped = (nextIndex + caseStudies.length) % caseStudies.length;
    setActiveIndex(wrapped);

    const track = trackRef.current;
    if (!track) return;
    const targetCard = track.children[wrapped] as HTMLElement | undefined;
    if (targetCard) {
      targetCard.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  return (
    <section
      aria-labelledby="cases-heading"
      className="bg-[#F5F4F0] py-20 lg:py-28"
    >
      <div
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured CFD Case Studies"
      >
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#172B3A]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#9A502B]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#9A502B] uppercase">
                03 / Featured Case Studies
              </p>
            </div>
            <h2
              id="cases-heading"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.85rem]"
            >
              Real-World Engineering{" "}
              <span className="text-[#9A502B]">Solutions.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
            {/* Carousel Controls */}
            <div className="flex items-center gap-2.5">
              <span className="mr-1 font-mono text-xs font-bold tracking-[0.12em] text-[#475A66]">
                0{activeIndex + 1} / 0{caseStudies.length}
              </span>
              <button
                type="button"
                onClick={() => selectSlide(activeIndex - 1)}
                aria-label="Previous case study"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#172B3A]/25 bg-white text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-[#172B3A] hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => selectSlide(activeIndex + 1)}
                aria-label="Next case study"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#172B3A]/25 bg-white text-[#172B3A] transition-colors hover:border-[#172B3A] hover:bg-[#172B3A] hover:text-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <Link
              href="/case-studies"
              className={buttonClasses({
                variant: "outline-dark",
                size: "md",
                className: "group",
              })}
            >
              View All Case Studies
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </MotionReveal>

        {/* Interactive Carousel Track */}
        <div
          ref={trackRef}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {caseStudies.map((study, index) => {
            const isActive = activeIndex === index;
            return (
              <article
                key={study.href}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                className={cn(
                  "group flex shrink-0 snap-center flex-col overflow-hidden border transition-all duration-300",
                  "w-[86vw] sm:w-[62vw] md:w-[46vw] lg:w-[calc((100%-60px)/3.15)]",
                  isActive
                    ? "border-[#172B3A] bg-[#172B3A] text-white shadow-[0_18px_40px_rgba(23,43,58,0.18)] lg:w-[calc((100%-60px)/2.45)]"
                    : "border-[#172B3A]/15 bg-white text-[#172B3A] hover:border-[#9A502B]"
                )}
              >
                <Link href={study.href} className="flex h-full flex-col">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#10202C]">
                    <Image
                      src={study.image}
                      alt={study.alt}
                      fill
                      sizes="(max-width: 640px) 86vw, (max-width: 1024px) 48vw, 42vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F1F2B]/85 via-[#0F1F2B]/25 to-transparent"
                    />
                    {/* CAD-style copper corner registration ticks */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-[#E39C74] opacity-0 -translate-x-1 -translate-y-1 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-[#E39C74] opacity-0 translate-x-1 -translate-y-1 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
                    />
                    <div className="absolute inset-x-4 bottom-3 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          "px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] uppercase",
                          isActive
                            ? "bg-[#A25832] text-white"
                            : "bg-[#172B3A]/90 text-white"
                        )}
                      >
                        {study.badge}
                      </span>
                      <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#E39C74] uppercase [text-shadow:0_1px_6px_rgba(0,0,0,0.75)]">
                        {study.code}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 lg:p-7">
                    <div>
                      <p
                        className={cn(
                          "font-mono text-[10px] font-bold tracking-[0.14em] uppercase",
                          isActive ? "text-[#E39C74]" : "text-[#9A502B]"
                        )}
                      >
                        {study.category}
                      </p>

                      <h3
                        className={cn(
                          "mt-2.5 text-xl font-semibold leading-snug tracking-[-0.02em] sm:text-2xl",
                          isActive ? "text-white" : "text-[#172B3A]"
                        )}
                      >
                        {study.title}
                      </h3>

                      <p
                        className={cn(
                          "mt-1 text-xs font-semibold",
                          isActive ? "text-[#E39C74]" : "text-[#9A502B]"
                        )}
                      >
                        {study.subtitle}
                      </p>

                      <p
                        className={cn(
                          "mt-3.5 text-sm leading-relaxed",
                          isActive ? "text-[#DCE4EA]" : "text-[#475A66]"
                        )}
                      >
                        {study.description}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div
                        className={cn(
                          "grid grid-cols-2 gap-3 border-t pt-4 text-xs",
                          isActive ? "border-white/15" : "border-[#172B3A]/10"
                        )}
                      >
                        <div>
                          <span
                            className={cn(
                              "block text-[10px] tracking-[0.1em] uppercase",
                              isActive ? "text-[#BAC8D3]" : "text-[#475A66]"
                            )}
                          >
                            Solver
                          </span>
                          <span
                            className={cn(
                              "mt-0.5 block font-semibold",
                              isActive ? "text-white" : "text-[#172B3A]"
                            )}
                          >
                            {study.solver}
                          </span>
                        </div>
                        <div>
                          <span
                            className={cn(
                              "block text-[10px] tracking-[0.1em] uppercase",
                              isActive ? "text-[#BAC8D3]" : "text-[#475A66]"
                            )}
                          >
                            Focus Metric
                          </span>
                          <span
                            className={cn(
                              "mt-0.5 block font-semibold",
                              isActive ? "text-white" : "text-[#172B3A]"
                            )}
                          >
                            {study.metric}
                          </span>
                        </div>
                      </div>

                      <div
                        className={cn(
                          "mt-5 flex items-center gap-2 border-t pt-4 text-xs font-bold tracking-[0.12em] uppercase",
                          isActive
                            ? "border-white/15 text-[#E39C74]"
                            : "border-[#172B3A]/10 text-[#172B3A] group-hover:text-[#9A502B]"
                        )}
                      >
                        Explore Case Study
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>

        {/* Slide Indicator Bar */}
        <div
          className="mt-5 flex items-center justify-center gap-1"
          role="tablist"
          aria-label="Case study slides"
        >
          {caseStudies.map((study, index) => (
            <button
              key={study.href}
              type="button"
              role="tab"
              aria-selected={activeIndex === index}
              aria-label={`Show ${study.title} case study`}
              onClick={() => selectSlide(index)}
              className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center px-1.5 py-2"
            >
              <span
                className={cn(
                  "block h-1.5 transition-all duration-300",
                  activeIndex === index
                    ? "w-9 bg-[#A25832]"
                    : "w-3.5 bg-[#172B3A]/25 hover:bg-[#172B3A]/50"
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
