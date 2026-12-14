import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Compass,
  MapPinned,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";

export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative flex min-h-[540px] flex-col justify-between overflow-hidden bg-[#132535] text-white lg:min-h-[640px]"
    >
      {/* Full-Bleed Exclusive Architectural CFD Visual Backdrop */}
      <Image
        src="/images/about-concourse-airflow.jpg"
        alt="Architectural cross-section visualization of a multi-level transit concourse showing laminar HVAC velocity streamlines and ceiling smoke exhaust extraction"
        fill
        priority
        fetchPriority="high"
        quality={84}
        sizes="100vw"
        className="object-cover object-[70%_center] sm:object-center"
      />

      {/* Localized Left Scrim for Crisp Text Legibility — Keeps Right Architecture Bright & Clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,23,34,0.92)_0%,rgba(13,26,38,0.8)_42%,rgba(13,26,38,0.28)_66%,rgba(13,26,38,0.06)_100%)] max-sm:bg-[linear-gradient(180deg,rgba(11,23,34,0.88)_0%,rgba(13,26,38,0.72)_65%,rgba(13,26,38,0.45)_100%)]"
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
            About Us
          </span>
        </nav>

        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#E39C74]" aria-hidden="true" />
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#E39C74] uppercase [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">
              About Bharat CFD Solutions
            </p>
          </div>

          <h1
            id="about-hero-heading"
            className="mt-5 text-[2.2rem] font-semibold leading-[1.06] tracking-[-0.03em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[3.5rem]"
          >
            Engineering Safer Spaces Through{" "}
            <span className="text-[#E39C74]">CFD Precision.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F1F5F8] [text-shadow:0_1px_10px_rgba(0,0,0,0.6)] sm:text-[17px]">
            Bharat CFD Solutions is a specialized Computational Fluid Dynamics
            engineering consultancy delivering validated fire safety, smoke
            control, HVAC airflow and performance-based building studies.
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
                className: "bg-[#0F1F2B]/65 backdrop-blur-xs",
              })}
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Engineering Telemetry Bar */}
      <div className="relative z-10 border-t border-white/15 bg-[#0F1F2B]/88 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-1 px-5 py-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">
          <div className="flex items-center gap-3.5 border-b border-white/10 pb-4 sm:border-b-0 sm:border-r sm:border-white/12 sm:pb-0 sm:pr-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E39C74]/40 bg-[#172B3A] text-[#E39C74]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.12em] text-[#BAC8D3] uppercase">
                Consultancy Experience
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                5+ Years of Expertise
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 border-b border-white/10 py-4 sm:border-b-0 sm:py-0 sm:pl-6 lg:border-r lg:border-white/12 lg:pr-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-[#172B3A] text-[#E39C74]">
              <MapPinned className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.12em] text-[#BAC8D3] uppercase">
                Headquarters
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                Bengaluru, Karnataka
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 border-b border-white/10 py-4 sm:border-b-0 sm:border-r sm:border-white/12 sm:pt-5 sm:pr-6 lg:pt-0 lg:pl-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-[#172B3A] text-[#E39C74]">
              <Compass className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.12em] text-[#BAC8D3] uppercase">
                Codes &amp; Standards
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                NFPA · ASHRAE · UAE · SBC 801 · NBC
              </p>
            </div>
          </div>

          <a
            href="tel:+919122540666"
            className="group flex items-center gap-3.5 pt-4 sm:pl-6 sm:pt-5 lg:pt-0"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E39C74]/45 bg-[#172B3A] text-[#E39C74] transition-colors group-hover:border-[#E39C74]">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[10px] font-semibold tracking-[0.12em] text-[#BAC8D3] uppercase">
                Direct Advisory
              </span>
              <span className="mt-0.5 block text-sm font-bold text-white transition-colors group-hover:text-[#E39C74]">
                +91 9122540666
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
