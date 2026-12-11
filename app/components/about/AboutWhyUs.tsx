import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  IndianRupee,
  LineChart,
  Users,
  Zap,
} from "lucide-react";
import MotionReveal from "@/app/components/home/MotionReveal";

const advantages = [
  {
    code: "01",
    icon: LineChart,
    title: "Simulation-Driven Decisions",
    description:
      "Make informed engineering decisions using validated CFD simulations and quantitative performance data prior to execution.",
  },
  {
    code: "02",
    icon: Zap,
    title: "Efficient Project Delivery",
    description:
      "Structured simulation workflows and focused engineering turnaround aligned with project design and submission milestones.",
  },
  {
    code: "03",
    icon: CheckCircle2,
    title: "Code Compliance",
    description:
      "Analyses prepared in alignment with NBC, NFPA, ASHRAE, IS Codes and international performance-based guidelines.",
  },
  {
    code: "04",
    icon: Users,
    title: "Expert Engineering Team",
    description:
      "Dedicated CFD specialists, fire engineers and HVAC analysts focused on fluid mechanics and life-safety modelling.",
  },
  {
    code: "05",
    icon: Cpu,
    title: "Advanced Simulation Tools",
    description:
      "Industry-standard CFD, Fire Dynamics Simulator (FDS), thermal radiation and smoke transport modelling workflows.",
  },
  {
    code: "06",
    icon: IndianRupee,
    title: "Cost-Effective Solutions",
    description:
      "Identify design risks, optimize fan/vent sizing and verify system performance virtually before costly construction work.",
  },
];

const sectors = [
  {
    tag: "Atrium Smoke Control",
    title: "Commercial Atriums",
    image: "/images/case-atrium-smoke-control.jpg",
    alt: "Architectural atrium space with buoyant smoke plume rising toward skylight exhaust vents",
    href: "/atrium_case_study",
  },
  {
    tag: "Transit Life Safety",
    title: "Elevated Metro Stations",
    image: "/images/case-metro-station-fds.jpg",
    alt: "Elevated metro station platform modeled for CFD smoke extraction through louvered facade openings",
    href: "/smoke-management-assessment-elevated-metro-station-fds",
  },
  {
    tag: "Wind-Driven Exhaust",
    title: "Industrial Warehouses",
    image: "/images/case-warehouse-smoke-ventilation.jpg",
    alt: "High-bay warehouse modeled with roof smoke vent extraction and exterior wind inflow streamlines",
    href: "/warehouse-smoke-ventilation",
  },
  {
    tag: "Jet-Fan Extraction",
    title: "Underground Car Parks",
    image: "/images/case-underground-carpark.jpg",
    alt: "Underground basement car park showing ceiling jet fan ventilation streamlines",
    href: "/underground-carpark-fire-simulation",
  },
];

export default function AboutWhyUs() {
  return (
    <section
      aria-labelledby="why-bharat-heading"
      className="bg-[#ECEAE3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Why Partner Section */}
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#172B3A]/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                03 / Why Choose Bharat CFD
              </p>
            </div>
            <h2
              id="why-bharat-heading"
              className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.75rem]"
            >
              Why Engineering Teams{" "}
              <span className="text-[#924B27]">Partner With Us.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#475A66]">
            Practical simulation intelligence that helps design teams eliminate
            guesswork, optimize mechanical systems and clear statutory approvals.
          </p>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            return (
              <MotionReveal
                key={item.code}
                delay={(index % 3) * 0.05}
                className="group border border-[#172B3A]/14 bg-[#F5F4F0] p-6 transition-all duration-200 hover:border-[#924B27]/55 hover:bg-white hover:shadow-[0_12px_28px_rgba(23,43,58,0.06)] lg:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center bg-[#172B3A] font-mono text-xs font-bold text-white transition-colors group-hover:bg-[#A25832]">
                    {item.code}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center border border-[#172B3A]/12 bg-white text-[#924B27]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-[-0.015em] text-[#172B3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475A66]">
                  {item.description}
                </p>
              </MotionReveal>
            );
          })}
        </div>

        {/* Building Sectors Gallery */}
        <MotionReveal delay={0.1} className="mt-16 border-t border-[#172B3A]/15 pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#924B27] uppercase">
                Sectors &amp; Case Typologies
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#172B3A] sm:text-[1.75rem]">
                Applied Across Complex Built Environments
              </h3>
            </div>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#172B3A] uppercase transition-colors hover:text-[#924B27]"
            >
              View All Case Studies
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector) => (
              <Link
                key={sector.href}
                href={sector.href}
                className="group flex flex-col overflow-hidden border border-[#172B3A]/14 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#924B27]/55 hover:shadow-[0_14px_30px_rgba(23,43,58,0.08)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#172B3A]">
                  <Image
                    src={sector.image}
                    alt={sector.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#924B27] uppercase">
                      {sector.tag}
                    </p>
                    <h4 className="mt-1.5 text-base font-semibold text-[#172B3A] transition-colors group-hover:text-[#924B27]">
                      {sector.title}
                    </h4>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] text-[#475A66] uppercase transition-colors group-hover:text-[#172B3A]">
                    Read Case Study
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
