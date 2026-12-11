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
    id: "carpark",
    tabLabel: "Jet-Fan Velocity",
    tag: "FDS Velocity Slice · 1800s",
    title: "Underground Car Park Extraction",
    summary:
      "Transient velocity magnitude contour (0.0–5.0 m/s) confirming jet-fan throw paths and smoke exhaust clearance during a 4 MW fire.",
    metric: "Slice: vel (m/s) · t = 1800 s",
    image: "/images/combined_4MW_medium_fire_optimised_1800.png",
    alt: "FDS velocity slice contour at 1800 seconds inside underground car park showing jet fan airflow paths",
    href: "/underground-carpark-fire-simulation",
  },
  {
    id: "metro",
    tabLabel: "Platform Visibility",
    tag: "FDS Visibility Slice · 1200s",
    title: "Elevated Metro Station ASET Study",
    summary:
      "Platform-level Smokeview visibility contour (0–10 m) assessing façade opening percentage and tenable occupant egress paths.",
    metric: "Slice: VIS_C (m) · t = 1200 s",
    image: "/images/platform_1204.png",
    alt: "FDS visibility slice plot across an elevated metro station platform at 1200 seconds",
    href: "/smoke-management-assessment-elevated-metro-station-fds",
  },
  {
    id: "atrium",
    tabLabel: "Atrium Smoke",
    tag: "FDS Vertical Section · 1200s",
    title: "Atrium Smoke Barrier Containment",
    summary:
      "Vertical visibility cross-section demonstrating buoyant smoke channeling toward roof extraction above upper gallery levels.",
    metric: "Slice: VIS_C (m) · NFPA 92",
    image: "/images/Atrium_sens_1200.png",
    alt: "Vertical FDS visibility cross-section of a multi-level atrium demonstrating smoke containment",
    href: "/atrium_case_study",
  },
  {
    id: "warehouse",
    tabLabel: "Warehouse Wind",
    tag: "FDS Racking Section · 1200s",
    title: "Warehouse Smoke Ventilation",
    summary:
      "Visibility distribution across high-bay racking evaluating roof smoke vents against wind-driven inflow conditions.",
    metric: "Slice: VIS_C (m) · Base vs Wind",
    image: "/images/Warehouse_1201.png",
    alt: "Vertical FDS visibility slice across high-bay warehouse racking at 1200 seconds",
    href: "/warehouse-smoke-ventilation",
  },
];

export default function AboutValues() {
  const [activeId, setActiveId] = useState(evidenceOutputs[0].id);
  const current =
    evidenceOutputs.find((item) => item.id === activeId) || evidenceOutputs[0];

  return (
    <section
      aria-labelledby="values-heading"
      className="relative overflow-hidden border-y border-white/10 bg-[#172B3A] py-20 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="bcfd-arch-grid pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#E39C74]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#E39C74] uppercase">
                02 / What Drives Us
              </p>
            </div>

            <h2
              id="values-heading"
              className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-white sm:text-4xl lg:text-[2.75rem]"
            >
              Three Principles Built Into Every{" "}
              <span className="text-[#E39C74]">Simulation Study.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#CBD5DD]">
            Behind every visual streamline is physics-based rigor: reproducible
            inputs, transparent acceptance criteria and clear engineering
            documentation.
          </p>
        </MotionReveal>

        {/* Three Core Values Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {values.map((val, index) => {
            const Icon = val.icon;
            return (
              <MotionReveal
                key={val.code}
                delay={index * 0.06}
                className="flex flex-col justify-between border border-white/15 bg-[#10202C]/90 p-7 transition-colors duration-200 hover:border-[#E39C74]/55"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.14em] text-[#E39C74] uppercase">
                      <span>{val.code}</span>
                      <span className="text-white/25">/</span>
                      <span className="text-[#BAC8D3]">{val.tag}</span>
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center border border-white/15 bg-[#172B3A] text-[#E39C74]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-white">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5DD]">
                    {val.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#E39C74] uppercase">
                    {val.footer}
                  </p>
                </div>
              </MotionReveal>
            );
          })}
        </div>

        {/* Interactive Authentic FDS Output Inspection Panel */}
        <MotionReveal delay={0.12} className="mt-12 border border-white/15 bg-[#0F1F2B] p-6 sm:p-8 lg:p-10">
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
                        : "border-white/18 bg-[#172B3A] text-[#DCE4EA] hover:border-white/40 hover:text-white"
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
            {/* White Calibration Canvas for Authentic Smokeview Plot */}
            <div className="lg:col-span-7">
              <div className="border border-white/15 bg-white p-3 shadow-[0_16px_40px_rgba(0,0,0,0.3)] sm:p-4">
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

            {/* Technical Readout */}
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
