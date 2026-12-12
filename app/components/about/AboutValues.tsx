"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Handshake, Microscope, ShieldCheck } from "lucide-react";
import MotionReveal from "@/app/components/home/MotionReveal";
import { cn } from "@/lib/utils";

const values = [
  {
    code: "01",
    tag: "Physics Fidelity",
    icon: Microscope,
    title: "Technical Accuracy",
    description:
      "Engineering solutions built on validated numerical methods, grid sensitivity verification and Fire Dynamics Simulator (FDS) expertise.",
    footer: "Grid-Checked FDS & Airflow Solvers",
  },
  {
    code: "02",
    tag: "Life Protection",
    icon: ShieldCheck,
    title: "Safety First",
    description:
      "Every simulation prioritizes occupant tenability, clear egress visibility, smoke containment and resilient infrastructure operations.",
    footer: "ASET · Visibility · Thermal Criteria",
  },
  {
    code: "03",
    tag: "Unified Delivery",
    icon: Handshake,
    title: "Client Partnership",
    description:
      "Collaborating closely with architects, MEP teams and fire consultants to turn simulation findings into practical design outcomes.",
    footer: "Architect · MEP · Authority Alignment",
  },
];

const evidenceOutputs = [
  {
    id: "atrium",
    tabLabel: "Atrium Smoke Barrier",
    tag: "FDS Visibility Slice · 1200s",
    title: "Atrium Smoke Barrier Containment",
    summary:
      "Vertical visibility cross-section demonstrating passive smoke barriers channeling buoyant smoke cleanly toward roof extraction.",
    metric: "Slice: VIS_C (m) · NFPA 92",
    image: "/images/sb Atrium_sens_1200.png",
    alt: "Vertical FDS visibility cross-section of an atrium showing smoke containment with passive smoke barriers",
    href: "/atrium_case_study",
  },
  {
    id: "metro",
    tabLabel: "Metro Station ASET",
    tag: "FDS Platform Visibility · 1200s",
    title: "Elevated Metro Station ASET Assessment",
    summary:
      "Platform-level Smokeview visibility contour (0–10 m) assessing façade opening configurations to protect occupant egress routes.",
    metric: "Slice: VIS_C (m) · t = 1200 s",
    image: "/images/platform_1200.png",
    alt: "FDS visibility slice plot across an elevated metro station platform at 1200 seconds for 25 percent opening",
    href: "/smoke-management-assessment-elevated-metro-station-fds",
  },
  {
    id: "warehouse",
    tabLabel: "Warehouse Base Case",
    tag: "FDS Racking Section · 1200s",
    title: "Warehouse Smoke Stratification",
    summary:
      "Still-air visibility profile across high-bay racking establishing baseline roof smoke vent extraction performance.",
    metric: "Slice: VIS_C (m) · Still Air",
    image: "/images/Warehouse_1200.png",
    alt: "Vertical FDS visibility slice across high-bay warehouse racking under baseline still-air conditions",
    href: "/warehouse-smoke-ventilation",
  },
  {
    id: "carpark",
    tabLabel: "Car Park Jet-Fan",
    tag: "FDS Velocity Slice · 1800s",
    title: "Underground Car Park Extraction",
    summary:
      "Transient velocity magnitude contour (0.0–5.0 m/s) confirming jet-fan throw paths and smoke clearance during a 4 MW fire.",
    metric: "Slice: vel (m/s) · t = 1800 s",
    image: "/images/combined_4MW_medium_fire_optimised_1800.png",
    alt: "FDS velocity slice contour at 1800 seconds inside underground car park showing jet fan airflow paths",
    href: "/underground-carpark-fire-simulation",
  },
];

export default function AboutValues() {
  const [activeId, setActiveId] = useState(evidenceOutputs[0].id);
  const current =
    evidenceOutputs.find((item) => item.id === activeId) || evidenceOutputs[0];

  return (
    <section
      aria-labelledby="values-heading"
      className="border-y border-[#172B3A]/10 bg-[#F6F5F1] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#172B3A]/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                02 / What Drives Us
              </p>
            </div>

            <h2
              id="values-heading"
              className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.75rem]"
            >
              Three Principles Built Into Every{" "}
              <span className="text-[#924B27]">Simulation Study.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#475A66]">
            Behind every engineering recommendation is physics-based rigor:
            reproducible assumptions, transparent acceptance criteria and clear
            technical documentation.
          </p>
        </MotionReveal>

        {/* Three Clean Light Architectural Values Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {values.map((val, index) => {
            const Icon = val.icon;
            return (
              <MotionReveal
                key={val.code}
                delay={index * 0.06}
                className="flex flex-col justify-between border border-[#172B3A]/12 bg-white p-7 shadow-[0_6px_24px_rgba(23,43,58,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#924B27]/50 hover:shadow-[0_12px_30px_rgba(23,43,58,0.07)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.14em] text-[#924B27] uppercase">
                      <span>{val.code}</span>
                      <span className="text-[#172B3A]/25">/</span>
                      <span className="text-[#475A66]">{val.tag}</span>
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center border border-[#172B3A]/12 bg-[#FAF9F6] text-[#924B27]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-[#172B3A]">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#475A66]">
                    {val.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#172B3A]/10 pt-4">
                  <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#924B27] uppercase">
                    {val.footer}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>

        {/* Focused Interactive NIST FDS Solver Workbench */}
        <MotionReveal
          delay={0.1}
          className="mt-12 border border-[#172B3A]/15 bg-[#142636] p-6 text-white shadow-[0_18px_48px_rgba(23,43,58,0.12)] sm:p-8 lg:p-10"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#E39C74] uppercase">
                Quantitative Solver Verification · Sample Outputs
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                How Simulation Findings Become Design Proof
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Select FDS simulation sample"
              className="flex flex-wrap gap-2 lg:shrink-0"
            >
              {evidenceOutputs.map((item) => {
                const selected = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`evidence-panel-${item.id}`}
                    id={`evidence-tab-${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      "min-h-[40px] border px-3.5 py-2 text-xs font-semibold tracking-[0.03em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E39C74]",
                      selected
                        ? "border-[#E39C74] bg-[#A25832] text-white"
                        : "border-white/18 bg-[#1D3549] text-[#DCE4EA] hover:border-white/40 hover:text-white"
                    )}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            id={`evidence-panel-${current.id}`}
            aria-labelledby={`evidence-tab-${current.id}`}
            className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <div className="border border-white/15 bg-white p-3 shadow-[0_16px_40px_rgba(0,0,0,0.28)] sm:p-4">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-white">
                  <Image
                    src={current.image}
                    alt={current.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-contain"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#172B3A]/12 pt-2.5 text-[10px] font-bold tracking-[0.1em] text-[#475A66] uppercase">
                  <span>Solver Output: NIST FDS · Smokeview</span>
                  <span className="font-mono text-[#924B27]">{current.metric}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#E39C74] uppercase">
                {current.tag}
              </p>
              <h4 className="mt-3 text-2xl font-semibold leading-snug tracking-[-0.02em] text-white">
                {current.title}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5DD] sm:text-[15px]">
                {current.summary}
              </p>

              <div className="mt-6 border-t border-white/12 pt-6">
                <Link
                  href={current.href}
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#E39C74] uppercase transition-colors hover:text-white"
                >
                  Inspect Full Case Study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
