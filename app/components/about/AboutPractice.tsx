import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Flame, Target, Wind } from "lucide-react";
import MotionReveal from "@/app/components/home/MotionReveal";

const disciplines = [
  {
    code: "01",
    tag: "Fire Safety",
    icon: Flame,
    title: "Fire Engineering & Smoke Control",
    description:
      "Performance-based design fire scenarios, smoke propagation modelling, Available Safe Egress Time (ASET) analysis and radiant heat flux assessment.",
  },
  {
    code: "02",
    tag: "Airflow Modelling",
    icon: Wind,
    title: "HVAC & Ventilation CFD",
    description:
      "3D airflow distribution, thermal comfort verification, car park jet-fan extraction and contaminant dilution analysis for complex indoor volumes.",
  },
];

export default function AboutPractice() {
  return (
    <section
      aria-labelledby="about-story-heading"
      className="bg-[#F5F4F0] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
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
              modern commercial, industrial and transit infrastructure.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-[#475A66]">
              We help engineers, architects, infrastructure developers and
              consultants predict fire movement, smoke propagation, ventilation
              performance and thermal behavior before construction commitments
              are made. Using validated numerical solvers, we turn complex fluid
              physics into clear, authority-ready engineering evidence.
            </p>

            {/* Dual Specialization Architectural Cards */}
            <div className="mt-8 space-y-4">
              {disciplines.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.code}
                    className="group border border-[#172B3A]/14 bg-white p-6 transition-colors duration-200 hover:border-[#924B27]/55"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.12em] text-[#924B27] uppercase">
                        <span>{item.code}</span>
                        <span className="text-[#172B3A]/25">/</span>
                        <span className="text-[#475A66]">{item.tag}</span>
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center border border-[#172B3A]/12 bg-[#F5F4F0] text-[#924B27] transition-colors group-hover:bg-[#172B3A] group-hover:text-white">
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
                Examine Our Case Studies
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>

          {/* Right Column: Digital Twin Visual + Mission & Vision */}
          <MotionReveal delay={0.08} className="lg:col-span-6">
            <div className="relative">
              <figure className="group overflow-hidden border border-[#172B3A]/15 bg-white p-2.5 shadow-[0_8px_30px_rgba(23,43,58,0.06)]">
                <figcaption className="flex items-center justify-between border-b border-[#172B3A]/10 px-1.5 pb-2.5 text-[11px] font-semibold tracking-[0.08em] text-[#475A66] uppercase">
                  <span>Plate 02 — Full-Scale 3D Architectural Domain</span>
                  <span className="font-mono text-[#924B27]">DIGITAL TWIN</span>
                </figcaption>
                <div className="relative mt-2.5 aspect-[4/3] w-full overflow-hidden bg-[#ECEAE3]">
                  <Image
                    src="/images/service-performance-design.jpg"
                    alt="3D architectural isometric cutaway showing internal smoke and airflow streamlines modeled across atrium and occupied floor plates"
                    fill
                    quality={90}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </figure>

              {/* Inset Quantitative Radiant Heat Flux Output */}
              <div className="mt-4 border border-[#172B3A]/15 bg-white p-2.5 shadow-[0_12px_28px_rgba(23,43,58,0.1)] sm:ml-auto sm:mt-0 sm:w-[270px] sm:-translate-y-10 lg:mr-4">
                <div className="flex items-center justify-between border-b border-[#172B3A]/10 pb-2 text-[10px] font-bold tracking-[0.12em] text-[#172B3A] uppercase">
                  <span>FDS Incident Heat Flux</span>
                  <span className="font-mono text-[#924B27]">kW/m²</span>
                </div>
                <div className="relative mt-2 aspect-[16/9] w-full overflow-hidden bg-white">
                  <Image
                    src="/images/cfd.jpeg"
                    alt="FDS boundary incident thermal radiation heat flux output on building blocks"
                    fill
                    sizes="(max-width: 640px) 100vw, 260px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Mission & Vision Split Editorial Cards */}
            <div className="mt-4 grid grid-cols-1 gap-4 sm:-mt-4 sm:grid-cols-2">
              <div className="border border-[#172B3A]/12 border-t-2 border-t-[#A25832] bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center border border-[#172B3A]/12 bg-[#F5F4F0] text-[#924B27]">
                    <Target className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#475A66] uppercase">
                    Mission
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

              <div className="border border-[#172B3A]/12 border-t-2 border-t-[#172B3A] bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center border border-[#172B3A]/12 bg-[#F5F4F0] text-[#172B3A]">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#475A66] uppercase">
                    Vision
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
