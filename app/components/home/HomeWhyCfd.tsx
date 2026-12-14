import Image from "next/image";
import { Cpu, Layers, ShieldAlert, ShieldCheck } from "lucide-react";
import MotionReveal from "./MotionReveal";

const pillars = [
  {
    code: "01",
    tag: "Physics Solvers",
    icon: Cpu,
    title: "Numerical Simulation",
    description:
      "Physics-based CFD and Fire Dynamics Simulator (FDS) solvers resolve transient airflow, smoke transport and thermal radiation.",
  },
  {
    code: "02",
    tag: "Full-Scale 3D",
    icon: Layers,
    title: "Digital Twin Modelling",
    description:
      "Full-scale 3D architectural geometry tested under realistic fire growth curves, ambient wind and HVAC operating modes.",
  },
  {
    code: "03",
    tag: "NFPA · ASHRAE · UAE · SBC 801 · NBC",
    icon: ShieldCheck,
    title: "Code-Compliant Design",
    description:
      "Quantitative performance evidence aligned with NBC 2016, NFPA 92, ASHRAE, UAE Fire & Life Safety Code, SBC 801, BS 7974 and statutory review.",
  },
  {
    code: "04",
    tag: "Early Validation",
    icon: ShieldAlert,
    title: "Risk Mitigation",
    description:
      "Detect smoke logging, stalled ventilation zones and radiant heat hazards early—before construction commitments.",
  },
];

export default function HomeWhyCfd() {
  return (
    <section
      aria-labelledby="why-cfd-heading"
      className="border-y border-[#172B3A]/12 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Architectural CFD Digital Twin Showcase */}
          <MotionReveal className="lg:col-span-5">
            <figure className="group overflow-hidden border border-[#172B3A]/15 bg-[#F5F4F0] p-3 shadow-[0_10px_30px_rgba(23,43,58,0.06)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                <Image
                  src="/images/why-cfd-digital-twin.jpg"
                  alt="3D architectural digital twin cutaway showing CFD thermal and smoke airflow contours across multi-level building"
                  fill
                  sizes="(max-width: 1024px) 100vw, 44vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between border-t border-[#172B3A]/12 pt-3 text-[11px] font-semibold tracking-[0.08em] text-[#475A66] uppercase">
                <span>Fig. 02 — Volumetric Digital Twin</span>
                <span className="font-mono text-[#9A502B]">FDS · CFD</span>
              </figcaption>
            </figure>
          </MotionReveal>

          {/* Editorial Content + 2x2 Architectural Cards */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#9A502B]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#9A502B] uppercase">
                04 / Why CFD Matters
              </p>
            </div>

            <h2
              id="why-cfd-heading"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.85rem]"
            >
              Predict. Prevent.{" "}
              <span className="text-[#9A502B]">Protect.</span>
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475A66] sm:text-[17px]">
              CFD enables performance-based engineering where prescriptive
              assumptions alone fall short—making smoke propagation, airflow
              patterns and thermal exposure measurable prior to execution.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.code}
                    className="group border border-[#172B3A]/14 bg-[#F5F4F0] p-5 transition-all duration-200 hover:border-[#9A502B]/60 hover:bg-white hover:shadow-[0_10px_24px_rgba(23,43,58,0.06)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.12em] text-[#9A502B]">
                        <span>{pillar.code}</span>
                        <span className="text-[#172B3A]/30">/</span>
                        <span className="text-[#475A66] uppercase">
                          {pillar.tag}
                        </span>
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center border border-[#172B3A]/12 bg-white text-[#172B3A] transition-colors group-hover:border-[#9A502B]/40 group-hover:text-[#9A502B]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-4 text-base font-bold text-[#172B3A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475A66]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
