import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, MapPin, ShieldCheck } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";

const practiceMeta = [
  {
    icon: ShieldCheck,
    label: "Consultancy Track Record",
    value: "5+ Years of Expertise",
  },
  {
    icon: MapPin,
    label: "Registered Practice",
    value: "Bengaluru, India",
  },
  {
    icon: CheckCircle2,
    label: "Standards Alignment",
    value: "NBC · NFPA · ASHRAE · IS",
  },
];

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden bg-[#10202C] text-white"
    >
      {/* Subtle Architectural Blueprint Grid */}
      <div
        aria-hidden="true"
        className="bcfd-arch-grid pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-14 pt-8 sm:px-8 sm:pt-10 lg:px-10 lg:pb-20 lg:pt-12">
        {/* Clean Crawlable Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-medium text-[#BAC8D3]">
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#E39C74]" aria-hidden="true" />
          <span className="font-semibold text-[#E39C74]" aria-current="page">
            About Us
          </span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#E39C74]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#E39C74] uppercase">
                About Bharat CFD Solutions
              </p>
            </div>

            <h1
              id="about-hero-heading"
              className="mt-5 text-[2.15rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.25rem]"
            >
              Engineering Safer Spaces Through{" "}
              <span className="text-[#E39C74]">CFD Precision.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E2E9EE] sm:text-[17px]">
              Bharat CFD Solutions is a specialized Computational Fluid Dynamics
              (CFD) engineering consultancy focused on fire engineering, smoke
              propagation studies, HVAC airflow analysis, ventilation modelling
              and performance-based building safety.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/services"
                className={buttonClasses({ variant: "copper", size: "lg" })}
              >
                Explore Our Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className={buttonClasses({
                  variant: "outline-light",
                  size: "lg",
                  className: "bg-[#0F1F2B]/50",
                })}
              >
                Discuss Your Project
              </Link>
            </div>

            {/* Verifiable Practice Strip */}
            <div className="mt-10 grid grid-cols-1 border-t border-white/15 pt-6 sm:grid-cols-3 sm:gap-5">
              {practiceMeta.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-start gap-3 py-2 sm:py-0">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 bg-[#172B3A] text-[#E39C74]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.12em] text-[#BAC8D3] uppercase">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Architectural Visualization Plate */}
          <div className="lg:col-span-6">
            <figure className="border border-white/18 bg-[#172B3A] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0F1F2B]">
                <Image
                  src="/images/about-concourse-airflow.jpg"
                  alt="Architectural cross-section visualization of a multi-level transit concourse showing laminar HVAC velocity streamlines and ceiling smoke exhaust extraction"
                  fill
                  priority
                  fetchPriority="high"
                  quality={92}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1720]/85 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-3 flex items-center justify-between text-[10px] font-bold tracking-[0.14em] text-white uppercase">
                  <span>Multi-Level Concourse · Airflow &amp; Smoke Control</span>
                  <span className="hidden font-mono text-[#E39C74] sm:inline">
                    CFD · FDS
                  </span>
                </div>
              </div>
              <figcaption className="flex items-center justify-between px-1.5 pt-3 text-[11px] font-medium tracking-[0.06em] text-[#CBD5DD] uppercase">
                <span>Plate 01 — Performance-Based Building Simulation</span>
                <span className="font-mono text-[#E39C74]">AIRFLOW · EXTRACTION</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
