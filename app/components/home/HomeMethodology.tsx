"use client";

import { useState } from "react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { Activity, Box, FileCheck2, FileSearch, Wind } from "lucide-react";
import { cn } from "@/lib/utils";
import MotionReveal from "./MotionReveal";

const stages = [
  {
    step: "01",
    tag: "Brief & Codes",
    icon: FileSearch,
    title: "Project Understanding",
    detail:
      "Review architectural layouts, fire or HVAC objectives, occupancy profiles and applicable codes.",
  },
  {
    step: "02",
    tag: "3D Mesh & Domain",
    icon: Box,
    title: "Computational Modelling",
    detail:
      "Build 3D geometry, establish grid resolution, fire heat release curves and boundary conditions.",
  },
  {
    step: "03",
    tag: "FDS / CFD Solver",
    icon: Wind,
    title: "CFD Simulation",
    detail:
      "Run transient FDS and airflow solver scenarios across base-case and worst-case conditions.",
  },
  {
    step: "04",
    tag: "ASET & Flux Data",
    icon: Activity,
    title: "Technical Analysis",
    detail:
      "Evaluate visibility slices, smoke layer height, temperatures, velocities, heat flux and ASET.",
  },
  {
    step: "05",
    tag: "Design Report",
    icon: FileCheck2,
    title: "Engineering Recommendations",
    detail:
      "Deliver clear design optimizations, barrier/vent sizing and authority-ready technical reports.",
  },
];

export default function HomeMethodology() {
  const [activeStage, setActiveStage] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="methodology-heading"
      className="border-b border-[#172B3A]/12 bg-[#ECEAE3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#172B3A]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                05 / Our Engineering Methodology
              </p>
            </div>
            <h2
              id="methodology-heading"
              className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.85rem]"
            >
              A Structured Approach to{" "}
              <span className="text-[#924B27]">Engineering Excellence.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#475A66]">
            Five disciplined simulation stages taking complex geometry from
            architectural brief to validated, submission-ready engineering
            evidence.
          </p>
        </MotionReveal>

        <div className="relative mt-12">
          {/* Desktop Connecting Progress Track */}
          <div
            className="hidden h-px w-full bg-[#172B3A]/15 lg:block"
            aria-hidden="true"
          >
            {!shouldReduceMotion && (
              <LazyMotion features={domAnimation} strict>
                <m.div
                  className="h-full bg-[#A25832]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "left" }}
                />
              </LazyMotion>
            )}
          </div>

          <ol className="mt-0 grid grid-cols-1 gap-4 pt-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 lg:pt-8">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              const isActive = activeStage === index;

              return (
                <li
                  key={stage.step}
                  onMouseEnter={() => setActiveStage(index)}
                  onFocus={() => setActiveStage(index)}
                  className="flex"
                >
                  <MotionReveal
                    delay={index * 0.05}
                    className={cn(
                      "group flex w-full flex-col justify-between border p-5 transition-all duration-300",
                      isActive
                        ? "border-[#172B3A] bg-[#172B3A] text-white shadow-[0_14px_30px_rgba(23,43,58,0.14)]"
                        : "border-[#172B3A]/15 bg-[#F5F4F0] text-[#172B3A] hover:border-[#924B27] hover:bg-white"
                    )}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "inline-flex h-9 w-9 items-center justify-center font-mono text-xs font-bold transition-colors",
                            isActive
                              ? "bg-[#A25832] text-white"
                              : "bg-[#172B3A] text-white"
                          )}
                        >
                          {stage.step}
                        </span>
                        <span
                          className={cn(
                            "flex h-9 w-9 items-center justify-center border transition-colors",
                            isActive
                              ? "border-white/20 bg-white/10 text-[#E39C74]"
                              : "border-[#172B3A]/12 bg-white text-[#924B27]"
                          )}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>

                      <p
                        className={cn(
                          "mt-5 font-mono text-[10px] font-bold tracking-[0.14em] uppercase",
                          isActive ? "text-[#E39C74]" : "text-[#924B27]"
                        )}
                      >
                        {stage.tag}
                      </p>

                      <h3
                        className={cn(
                          "mt-2 text-base font-semibold leading-snug tracking-[-0.015em]",
                          isActive ? "text-white" : "text-[#172B3A]"
                        )}
                      >
                        {stage.title}
                      </h3>

                      <p
                        className={cn(
                          "mt-2.5 text-sm leading-relaxed",
                          isActive ? "text-[#DCE4EA]" : "text-[#475A66]"
                        )}
                      >
                        {stage.detail}
                      </p>
                    </div>

                    <div
                      className={cn(
                        "mt-5 h-[2px] w-8 transition-all duration-300 group-hover:w-full",
                        isActive ? "w-full bg-[#E39C74]" : "bg-[#172B3A]/20"
                      )}
                      aria-hidden="true"
                    />
                  </MotionReveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
