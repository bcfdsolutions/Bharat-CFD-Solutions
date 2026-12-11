import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Target } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import MotionReveal from "./MotionReveal";

const practiceSpecs = [
  { label: "Fire & Smoke", value: "FDS Plume & Visibility" },
  { label: "HVAC Airflow", value: "Thermal & Dilution CFD" },
  { label: "Standards", value: "NBC · NFPA 92 · ASHRAE" },
];

export default function HomeAbout() {
  return (
    <section
      aria-labelledby="about-heading"
      className="bg-[#F5F4F0] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Architectural + Quantitative CFD Visual Column */}
          <MotionReveal className="lg:col-span-6">
            <div className="relative">
              <figure className="group overflow-hidden border border-[#172B3A]/15 bg-white p-2.5 shadow-[0_8px_30px_rgba(23,43,58,0.06)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#172B3A]">
                  <Image
                    src="/images/atrium-airflow-cfd-expertise.jpg"
                    alt="Modern glass atrium architectural space overlaid with CFD airflow and smoke control streamlines"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0F1F2B]/70 to-transparent"
                  />
                  <div className="absolute left-3.5 right-3.5 top-3 flex items-center justify-between text-[10px] font-bold tracking-[0.14em] text-white uppercase">
                    <span>Fig. 01 — Atrium Airflow &amp; Smoke Control</span>
                    <span className="hidden font-mono text-[#E39C74] sm:inline">
                      CFD STREAMLINES
                    </span>
                  </div>
                </div>
              </figure>

              {/* Inset Quantitative FDS Evidence Plate */}
              <div className="mt-4 border border-[#172B3A]/15 bg-white p-2.5 shadow-[0_12px_28px_rgba(23,43,58,0.1)] sm:ml-auto sm:mt-0 sm:w-[270px] sm:-translate-y-10 sm:translate-x-0 lg:mr-4">
                <div className="flex items-center justify-between border-b border-[#172B3A]/10 pb-2 text-[10px] font-bold tracking-[0.12em] text-[#172B3A] uppercase">
                  <span>FDS Solver Output</span>
                  <span className="font-mono text-[#9A502B]">kW/m²</span>
                </div>
                <div className="relative mt-2 aspect-[16/9] w-full overflow-hidden bg-white">
                  <Image
                    src="/images/cfd.jpeg"
                    alt="Quantitative FDS radiant heat flux simulation model"
                    fill
                    sizes="(max-width: 640px) 100vw, 260px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Technical Practice Strip */}
            <div className="mt-4 grid grid-cols-1 border border-[#172B3A]/15 bg-white sm:-mt-4 sm:grid-cols-3">
              {practiceSpecs.map((spec, index) => (
                <div
                  key={spec.label}
                  className={`px-4 py-3.5 ${
                    index < practiceSpecs.length - 1
                      ? "border-b border-[#172B3A]/10 sm:border-b-0 sm:border-r"
                      : ""
                  }`}
                >
                  <p className="text-[10px] font-bold tracking-[0.14em] text-[#9A502B] uppercase">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#172B3A]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </MotionReveal>

          {/* Editorial Narrative & Mission/Vision Column */}
          <MotionReveal delay={0.08} className="lg:col-span-6 lg:pt-2">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#9A502B]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#9A502B] uppercase">
                01 / Engineering Expertise
              </p>
            </div>

            <h2
              id="about-heading"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#172B3A] sm:text-4xl lg:text-[2.85rem]"
            >
              Engineering Insight.
              <br />
              Measurable Safety.
              <br />
              <span className="text-[#9A502B]">Better Decisions.</span>
            </h2>

            <p className="mt-6 text-base font-medium leading-relaxed text-[#172B3A] sm:text-[17px]">
              Bharat CFD Solutions delivers advanced numerical simulation and
              engineering analysis to help architects, developers and
              engineering consultants make informed decisions about fire safety,
              ventilation and building performance.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-[#475A66]">
              From Fire Dynamics Simulator (FDS) smoke propagation studies to
              HVAC CFD analysis and performance-based fire engineering across
              India, we translate complex fluid dynamics into actionable,
              code-compliant design evidence.
            </p>

            {/* Mission & Vision Architectural Cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-[#172B3A]/12 border-t-2 border-t-[#A25832] bg-white p-5 transition-colors hover:border-[#172B3A]/25">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center border border-[#172B3A]/12 bg-[#F5F4F0] text-[#9A502B]">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#475A66] uppercase">
                    Purpose
                  </span>
                </div>
                <h3 className="mt-4 text-[15px] font-bold text-[#172B3A]">
                  Our Mission
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475A66]">
                  Deliver reliable CFD solutions that elevate building life
                  safety, ventilation efficiency and design certainty.
                </p>
              </div>

              <div className="border border-[#172B3A]/12 border-t-2 border-t-[#172B3A] bg-white p-5 transition-colors hover:border-[#172B3A]/25">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center border border-[#172B3A]/12 bg-[#F5F4F0] text-[#172B3A]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#475A66] uppercase">
                    Direction
                  </span>
                </div>
                <h3 className="mt-4 text-[15px] font-bold text-[#172B3A]">
                  Our Vision
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475A66]">
                  Advance performance-based fire and HVAC engineering across
                  commercial, industrial and transit infrastructure.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/about"
                className={buttonClasses({ variant: "navy", size: "md" })}
              >
                About Our Practice
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 border-b border-[#9A502B] pb-1 text-xs font-bold tracking-[0.14em] text-[#172B3A] uppercase transition-colors hover:text-[#9A502B]"
              >
                Explore Case Studies
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
