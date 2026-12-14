import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import MotionReveal from "./MotionReveal";

const services = [
  {
    number: "01",
    tag: "HVAC CFD",
    title: "Ventilation Analysis",
    description:
      "HVAC CFD analysis and airflow modelling to verify thermal comfort, contaminant dilution and mechanical ventilation performance.",
    image: "/images/service-ventilation-cfd.jpg",
    alt: "HVAC CFD ventilation airflow streamlines inside modern architectural hall",
  },
  {
    number: "02",
    tag: "Fire Engineering",
    title: "Fire Analysis",
    description:
      "Credible design fire scenarios simulated in Fire Dynamics Simulator (FDS) to support building fire safety analysis.",
    image: "/images/service-fire-analysis.jpg",
    alt: "CFD fire analysis thermal plume visualization inside multi-story building",
  },
  {
    number: "03",
    tag: "Smoke Control",
    title: "Smoke Propagation",
    description:
      "Detailed smoke propagation and visibility modelling to validate smoke ventilation analysis and containment strategies.",
    image: "/images/service-smoke-propagation.jpg",
    alt: "Smoke propagation analysis showing buoyant smoke layer beneath concourse ceiling",
  },
  {
    number: "04",
    tag: "Life Safety",
    title: "Safe Egress & Evacuation",
    description:
      "Tenability-focused ASET analysis evaluating smoke layer descent, visibility and egress route safety during emergencies.",
    image: "/images/service-safe-egress.jpg",
    alt: "Safe egress and evacuation tenability showing clear visibility zone beneath upper smoke layer",
  },
  {
    number: "05",
    tag: "Thermal Flux",
    title: "Radiation Heat Analysis",
    description:
      "Radiant heat flux modelling to protect occupants, building facades and adjacent structures against critical thermal exposure.",
    image: "/images/service-radiation-heat.jpg",
    alt: "Thermal radiation heat flux contour visualization across glazed building facade",
  },
  {
    number: "06",
    tag: "Consultancy",
    title: "Performance-Based Design",
    description:
      "Comprehensive simulation-led fire and smoke consultancy delivering quantitative compliance evidence for complex buildings.",
    image: "/images/service-performance-design.jpg",
    alt: "3D architectural digital twin cutaway showing performance-based CFD simulation planes",
  },
];

export default function HomeServices() {
  return (
    <section
      aria-labelledby="services-heading"
      className="border-y border-[#172B3A]/12 bg-[#ECEAE3] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#172B3A]/15 pb-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                02 / Core Engineering Services
              </p>
            </div>
            <h2
              id="services-heading"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.85rem]"
            >
              CFD Analysis Services That Reveal{" "}
              <span className="text-[#924B27]">What Matters.</span>
            </h2>
          </div>

          <Link
            href="/services"
            className={buttonClasses({
              variant: "outline-dark",
              size: "md",
              className: "group shrink-0 self-start md:self-auto",
            })}
          >
            Explore All Services
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <MotionReveal
              key={service.title}
              delay={(index % 3) * 0.06}
              className="group flex flex-col overflow-hidden border border-[#172B3A]/14 bg-[#F5F4F0] transition-all duration-300 hover:-translate-y-1 hover:border-[#924B27]/50 hover:bg-white hover:shadow-[0_14px_34px_rgba(23,43,58,0.08)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#172B3A]">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0F1F2B]/80 via-[#0F1F2B]/25 to-transparent"
                />
                {/* CAD-style copper corner registration ticks on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-[#E39C74] opacity-0 -translate-x-1 -translate-y-1 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-[#E39C74] opacity-0 translate-x-1 -translate-y-1 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
                />
                <div className="absolute inset-x-4 bottom-3 flex items-center justify-between">
                  <span className="bg-[#172B3A]/90 px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.12em] text-white backdrop-blur-xs">
                    {service.number}
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.14em] text-[#E39C74] uppercase [text-shadow:0_1px_6px_rgba(0,0,0,0.65)]">
                    {service.tag}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 lg:p-7">
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-[#172B3A] transition-colors group-hover:text-[#924B27]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#475A66]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#172B3A]/10 pt-4">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-[#172B3A] uppercase transition-colors group-hover:text-[#924B27]"
                  >
                    Explore Service
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
