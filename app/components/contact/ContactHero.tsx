import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ChevronRight,
  Mail,
  MapPinned,
  MessageSquare,
  PhoneCall,
} from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";

export default function ContactHero() {
  return (
    <section
      aria-labelledby="contact-hero-heading"
      className="relative flex min-h-[520px] flex-col justify-between overflow-hidden bg-[#132535] text-white lg:min-h-[600px]"
    >
      {/* Full-Bleed Architectural Studio Hero Visual */}
      <Image
        src="/images/contact-hero-studio.jpg"
        alt="Engineering consultancy conference studio showing architectural building model and digital wireframe contours at dusk"
        fill
        priority
        fetchPriority="high"
        quality={94}
        sizes="100vw"
        className="object-cover object-[72%_center] sm:object-center"
      />

      {/* Localized Left Scrim Preserving Right Architectural Studio Table */}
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
            Contact Us
          </span>
        </nav>

        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#E39C74]" aria-hidden="true" />
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#E39C74] uppercase [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">
              Consultation &amp; Technical Enquiries
            </p>
          </div>

          <h1
            id="contact-hero-heading"
            className="mt-5 text-[2.2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[3.5rem]"
          >
            Discuss Your CFD Project{" "}
            <span className="text-[#E39C74]">With Our Engineers.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F1F5F8] [text-shadow:0_1px_10px_rgba(0,0,0,0.6)] sm:text-[17px]">
            Planning a performance-based fire engineering study, smoke
            management simulation or HVAC airflow evaluation? Connect directly
            with our Bengaluru engineering consultancy.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact-form"
              className={buttonClasses({ variant: "copper", size: "lg" })}
            >
              Send Project Brief
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="tel:+919122540666"
              className={buttonClasses({
                variant: "outline-light",
                size: "lg",
                className: "bg-[#0F1F2B]/65 backdrop-blur-xs",
              })}
            >
              <PhoneCall className="h-4 w-4 text-[#E39C74]" aria-hidden="true" />
              +91 9122540666
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Direct Channels Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#0F1F2B]/88 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-1 px-5 py-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10">
          <a
            href="tel:+919122540666"
            className="group flex items-center gap-3.5 border-b border-white/10 pb-4 sm:border-b-0 sm:border-r sm:border-white/12 sm:pb-0 sm:pr-6"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E39C74]/40 bg-[#172B3A] text-[#E39C74] transition-colors group-hover:border-[#E39C74]">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[10px] font-semibold tracking-[0.12em] text-[#BAC8D3] uppercase">
                Telephone
              </span>
              <span className="mt-0.5 block text-sm font-bold text-white transition-colors group-hover:text-[#E39C74]">
                +91 9122540666
              </span>
            </span>
          </a>

          <a
            href="mailto:info@bharatcfdsolution.com"
            className="group flex items-center gap-3.5 border-b border-white/10 py-4 sm:border-b-0 sm:py-0 sm:pl-6 lg:border-r lg:border-white/12 lg:pr-6"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-[#172B3A] text-[#E39C74] transition-colors group-hover:border-[#E39C74]">
              <Mail className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] font-semibold tracking-[0.12em] text-[#BAC8D3] uppercase">
                Direct Email
              </span>
              <span className="mt-0.5 block truncate text-sm font-bold text-white transition-colors group-hover:text-[#E39C74]">
                info@bharatcfdsolution.com
              </span>
            </span>
          </a>

          <a
            href="https://wa.me/919122540666"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 border-b border-white/10 py-4 sm:border-b-0 sm:border-r sm:border-white/12 sm:pt-5 sm:pr-6 lg:pt-0 lg:pl-6"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-[#172B3A] text-[#E39C74] transition-colors group-hover:border-[#E39C74]">
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[10px] font-semibold tracking-[0.12em] text-[#BAC8D3] uppercase">
                WhatsApp Desk
              </span>
              <span className="mt-0.5 block text-sm font-bold text-white transition-colors group-hover:text-[#E39C74]">
                +91 9122540666 ↗
              </span>
            </span>
          </a>

          <div className="flex items-center gap-3.5 pt-4 sm:pl-6 sm:pt-5 lg:pt-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 bg-[#172B3A] text-[#E39C74]">
              <MapPinned className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10px] font-semibold tracking-[0.12em] text-[#BAC8D3] uppercase">
                Registered Studio
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                Bengaluru · 560005
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
