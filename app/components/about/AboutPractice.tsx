import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Flame, Target, Wind } from "lucide-react";
import MotionReveal from "@/app/components/home/MotionReveal";

const disciplines = [
  {
    code: "01",
    tag: "Fire Engineering",
    icon: Flame,
    title: "Fire Analysis & Smoke Control",
    description:
      "Performance-based design fire scenarios, buoyant smoke propagation modelling, Available Safe Egress Time (ASET) and radiant heat flux evaluation.",
  },
  {
    code: "02",
    tag: "Airflow Modelling",
    icon: Wind,
    title: "HVAC & Ventilation CFD",
    description:
      "3D airflow distribution, thermal comfort verification, underground car park jet-fan extraction and contaminant dilution modelling.",
  },
];

export default function AboutPractice() {
  return (
    <section
      aria-labelledby="about-story-heading"
      className="relative bg-white py-20 lg:py-28"
    >
      {/* Subtle architectural drafting paper dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(#172B3A_0.75px,transparent_0.75px)] [background-size:28px_28px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Narrative + Core Disciplines */}
          <MotionReveal className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                01 / Our Practice &amp; Purpose
              </p>
            </div>

            <h2
              id="about-story-heading"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#172B3A] sm:text-4xl lg:text-[2.75rem]"
            >
              Engineering Excellence Through{" "}
              <span className="text-[#924B27]">Validated Simulation.</span>
            </h2>

            <p className="mt-6 text-base font-medium leading-relaxed text-[#172B3A] sm:text-[17px]">
              Bharat CFD Solutions was established with a focused commitment: to
              deliver reliable Computational Fluid Dynamics consulting for
              modern infrastructure and complex building environments.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-[#475A66]">
              We work closely with architects, MEP engineers, fire safety
              consultants and infrastructure developers to predict fire growth,
              smoke movement, ventilation effectiveness and thermal exposure
              before construction begins—delivering quantitative proof for
              safer, code-compliant designs.
            </p>

            {/* Dual Specialization Architectural Cards */}
            <div className="mt-8 space-y-4">
              {disciplines.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.code}
                    className="group border border-[#172B3A]/12 bg-[#FAF9F6] p-6 transition-all duration-200 hover:border-[#924B27]/50 hover:bg-white hover:shadow-[0_10px_28px_rgba(23,43,58,0.06)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.12em] text-[#924B27] uppercase">
                        <span>{item.code}</span>
                        <span className="text-[#172B3A]/25">/</span>
                        <span className="text-[#475A66]">{item.tag}</span>
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center border border-[#172B3A]/12 bg-white text-[#924B27] transition-colors group-hover:bg-[#172B3A] group-hover:text-white">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-semibold tracking-[-0.015em] text-[#172B3A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475A66]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 border-b border-[#924B27] pb-1 text-xs font-bold tracking-[0.14em] text-[#172B3A] uppercase transition-colors hover:text-[#924B27]"
              >
                Explore Real Engineering Case Studies
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          {/* Right Column: Exclusive 3D FDS Geometry Plate + Mission & Vision */}
          <MotionReveal delay={0.08} className="lg:col-span-6">
            <figure className="overflow-hidden border border-[#172B3A]/14 bg-[#FAF9F6] p-3 shadow-[0_12px_32px_rgba(23,43,58,0.06)]">
              <div className="flex items-center justify-between border-b border-[#172B3A]/10 px-1.5 pb-2.5 text-[11px] font-semibold tracking-[0.08em] text-[#475A66] uppercase">
                <span>Plate 01 — Full-Scale FDS Domain Geometry</span>
                <span className="font-mono text-[#924B27]">3D MESH MODEL</span>
              </div>
              <div className="relative mt-3 aspect-[16/9] w-full overflow-hidden border border-[#172B3A]/8 bg-white">
                <Image
                  src="/images/Atrium_sens_s0000.png"
                  alt="3D Smokeview multi-level atrium domain geometry with vaulted ceiling and design fire source for CFD simulation"
                  fill
                  quality={90}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-contain p-2"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-1.5 text-xs text-[#475A66]">
                <span>Architectural boundary discretization prior to transient FDS solve</span>
                <span className="hidden font-mono text-[10px] font-bold tracking-[0.1em] text-[#172B3A] uppercase sm:inline">
                  NIST FDS
                </span>
              </figcaption>
            </figure>

            {/* Clean Mission & Vision Architectural Cards */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="border border-[#172B3A]/12 border-t-2 border-t-[#A25832] bg-[#FAF9F6] p-6 transition-colors hover:bg-white">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center border border-[#172B3A]/12 bg-white text-[#924B27]">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#475A66] uppercase">
                    Purpose
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#172B3A]">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475A66]">
                  Deliver reliable CFD solutions that elevate building life
                  safety, sustainability, ventilation efficiency and design
                  certainty.
                </p>
              </div>

              <div className="border border-[#172B3A]/12 border-t-2 border-t-[#172B3A] bg-[#FAF9F6] p-6 transition-colors hover:bg-white">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center border border-[#172B3A]/12 bg-white text-[#172B3A]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#475A66] uppercase">
                    Direction
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#172B3A]">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475A66]">
                  Become a trusted engineering partner known for CFD excellence
                  and innovation across commercial, industrial and transit
                  infrastructure.
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
