import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame, Phone, ShieldCheck } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";

export default function HomeHero() {
  return (
    <section className="relative flex min-h-[540px] flex-col justify-between overflow-hidden bg-[#172B3A] text-white lg:min-h-[700px]">
      {/* Full-bleed Original Hero Background Image (sharp, unwashed) */}
      <Image
        src="/images/Hero section.png"
        alt="Architectural atrium fire and smoke plume visualization for CFD fire engineering and smoke management"
        fill
        priority
        fetchPriority="high"
        quality={84}
        sizes="100vw"
        className="object-cover object-[66%_center] sm:object-center"
      />

      {/* Localized Left-Side Readability Scrim Only — Leaves Right Fire & Atrium Clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(12,24,34,0.82)_0%,rgba(12,24,34,0.58)_36%,rgba(12,24,34,0.12)_54%,rgba(12,24,34,0)_66%)] max-sm:bg-[linear-gradient(180deg,rgba(12,24,34,0.72)_0%,rgba(12,24,34,0.56)_65%,rgba(12,24,34,0.3)_100%)]"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-5 pb-10 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-14 lg:pt-24">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span
              className="bcfd-hero-line h-px w-8 bg-[#E39C74]"
              aria-hidden="true"
            />
            <p className="bcfd-hero-rise-1 text-[11px] font-bold tracking-[0.2em] text-[#E39C74] uppercase [text-shadow:0_1px_8px_rgba(0,0,0,0.65)]">
              Computational Fluid Dynamics · Fire &amp; HVAC Engineering
            </p>
          </div>

          <h1 className="mt-6 text-[2.25rem] font-semibold leading-[1.04] tracking-[-0.03em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[3.75rem]">
            <span className="bcfd-hero-rise-1 inline-block">
              Engineering Safer Environments Through{" "}
            </span>
            <span className="bcfd-hero-rise-3 inline-block text-[#E39C74]">
              Computational Precision.
            </span>
          </h1>

          <p className="bcfd-hero-rise-2 mt-6 max-w-xl text-base leading-relaxed text-[#F1F5F8] [text-shadow:0_1px_12px_rgba(0,0,0,0.6)] sm:text-[17px]">
            Advanced CFD simulation and performance-based engineering solutions
            for fire safety, smoke management, ventilation and building
            performance.
          </p>

          <div className="bcfd-hero-rise-4 mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/services"
              className={buttonClasses({
                variant: "copper",
                size: "lg",
                className: "group",
              })}
            >
              Explore Our Expertise
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/contact"
              className={buttonClasses({
                variant: "outline-light",
                size: "lg",
                className: "bg-[#0F1F2B]/55",
              })}
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Authority Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#0F1F2B]/88">
        <div className="mx-auto grid max-w-7xl grid-cols-1 px-5 py-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">
          <a
            href="tel:+919122540666"
            className="group flex items-center gap-3.5 border-b border-white/10 pb-4 sm:border-b-0 sm:border-r sm:border-white/12 sm:pb-0 sm:pr-6"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E39C74]/45 bg-[#10202C] text-[#E39C74] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[#E39C74]">
              <Phone className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[10px] font-semibold tracking-[0.14em] text-[#CBD5DD] uppercase">
                Direct Engineering Line
              </span>
              <span className="mt-0.5 block text-sm font-bold text-white transition-colors group-hover:text-[#E39C74]">
                +91 9122540666
              </span>
            </span>
          </a>

          <div className="flex items-center gap-3.5 border-b border-white/10 py-4 sm:border-b-0 sm:py-0 sm:pl-6 lg:border-r lg:border-white/12 lg:pr-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-[#10202C] text-[#E39C74]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-white">
                5+ Years of Expertise
              </p>
              <p className="mt-0.5 text-[11px] tracking-[0.06em] text-[#CBD5DD] uppercase">
                Simulation Consultancy
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 border-b border-white/10 py-4 sm:border-b-0 sm:border-r sm:border-white/12 sm:pt-5 sm:pr-6 lg:pt-0 lg:pl-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-[#10202C] text-[#E39C74]">
              <Flame className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-white">
                Fire &amp; HVAC Specialization
              </p>
              <p className="mt-0.5 text-[11px] tracking-[0.06em] text-[#CBD5DD] uppercase">
                FDS, Smoke &amp; Airflow
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 pt-4 sm:pl-6 sm:pt-5 lg:pt-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-[#10202C] text-[#E39C74]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-white">
                Code-Compliant Engineering
              </p>
              <p className="mt-0.5 text-[11px] tracking-[0.06em] text-[#CBD5DD] uppercase">
                NFPA · ASHRAE · UAE · SBC 801 · NBC
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
