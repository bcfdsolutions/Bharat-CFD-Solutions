import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ChevronRight,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";

const telemetry = [
  {
    icon: Layers,
    label: "Published Portfolio",
    value: "4 Technical Case Studies",
  },
  {
    icon: Cpu,
    label: "Primary Solvers",
    value: "NIST FDS · Smokeview · CFD",
  },
  {
    icon: Compass,
    label: "Compliance Scope",
    value: "NFPA 92 · NBC · ASHRAE",
  },
  {
    icon: ShieldCheck,
    label: "Evaluated Metrics",
    value: "ASET · Visibility · Velocity",
  },
];

export default function CaseStudiesHero() {
  return (
    <section
      aria-labelledby="cases-hero-heading"
      className="relative flex min-h-[540px] flex-col justify-between overflow-hidden bg-[#132535] text-white lg:min-h-[650px]"
    >
      {/* Full-Bleed Exclusive Metro Concourse Architectural CFD Backdrop */}
      <Image
        src="/images/case-studies-hero-backdrop.jpg"
        alt="Elevated concrete and steel metro rail concourse showing aerodynamic CFD smoke extraction streamlines rising toward louvered skylights"
        fill
        priority
        fetchPriority="high"
        quality={94}
        sizes="100vw"
        className="object-cover object-[70%_center] sm:object-center"
      />

      {/* Localized Left Scrim for Crisp Typography Legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,23,34,0.92)_0%,rgba(13,26,38,0.78)_40%,rgba(13,26,38,0.22)_64%,rgba(13,26,38,0.04)_100%)] max-sm:bg-[linear-gradient(180deg,rgba(11,23,34,0.88)_0%,rgba(13,26,38,0.74)_65%,rgba(13,26,38,0.45)_100%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-5 pb-12 pt-8 sm:px-8 sm:pt-10 lg:px-10 lg:pb-16 lg:pt-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-xs font-medium text-[#CBD5DD]"
        >
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#E39C74]" aria-hidden="true" />
          <span className="font-semibold text-[#E39C74]" aria-current="page">
            Case Studies
          </span>
        </nav>

        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#E39C74]" aria-hidden="true" />
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#E39C74] uppercase [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">
              Technical Case Studies · FDS &amp; CFD
            </p>
          </div>

          <h1
            id="cases-hero-heading"
            className="mt-5 text-[2.2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[3.5rem]"
          >
            Engineering Case Studies &amp;{" "}
            <span className="text-[#E39C74]">FDS Verification.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F1F5F8] [text-shadow:0_1px_10px_rgba(0,0,0,0.6)] sm:text-[17px]">
            Examine how Fire Dynamics Simulator (FDS) and 3D airflow modelling
            guide atrium barriers, warehouse smoke vents, elevated metro
            stations and underground car park extraction systems.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#case-studies-explorer"
              className={buttonClasses({ variant: "copper", size: "lg" })}
            >
              Explore Case Studies
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className={buttonClasses({
                variant: "outline-light",
                size: "lg",
                className: "bg-[#0F1F2B]/65 backdrop-blur-xs",
              })}
            >
              Discuss Similar Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Engineering Telemetry Bar */}
      <div className="relative z-10 border-t border-white/15 bg-[#0F1F2B]/88 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-1 px-5 py-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">
          {telemetry.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`flex items-center gap-3.5 ${
                  idx < 3
                    ? "border-b border-white/10 pb-4 sm:border-b-0 lg:border-r lg:border-white/12 lg:pr-6"
                    : "pt-4 sm:pt-5 lg:pt-0"
                } ${idx === 1 ? "py-4 sm:py-0 sm:pl-6" : ""} ${
                  idx === 2
                    ? "py-4 sm:border-r sm:border-white/12 sm:pr-6 sm:pt-5 lg:pl-6 lg:pt-0"
                    : ""
                } ${idx === 3 ? "sm:pl-6" : ""}`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E39C74]/35 bg-[#172B3A] text-[#E39C74]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.12em] text-[#BAC8D3] uppercase">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-white">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
