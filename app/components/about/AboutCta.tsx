import Link from "next/link";
import { ArrowRight, MessageSquare, PhoneCall } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import MotionReveal from "@/app/components/home/MotionReveal";

export default function AboutCta() {
  return (
    <section
      aria-labelledby="about-cta-heading"
      className="relative overflow-hidden bg-[#132535] py-20 text-white lg:py-24"
    >
      {/* Clean Architectural Streamline & Grid Vector Pattern (zero duplicate photos) */}
      <div
        aria-hidden="true"
        className="bcfd-arch-grid pointer-events-none absolute inset-0 opacity-65"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 800 400"
        className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-30"
        fill="none"
      >
        <path
          d="M120 340 C 310 340, 380 180, 620 140 C 710 125, 760 95, 800 70"
          stroke="#E39C74"
          strokeWidth="1.5"
        />
        <path
          d="M160 365 C 340 355, 410 215, 650 175 C 725 162, 765 132, 800 112"
          stroke="#7FB3D5"
          strokeWidth="1.25"
        />
        <path
          d="M210 390 C 380 375, 450 250, 680 210 C 740 200, 775 170, 800 155"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <MotionReveal className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#E39C74]" aria-hidden="true" />
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#E39C74] uppercase">
              Start a Conversation
            </p>
          </div>

          <h2
            id="about-cta-heading"
            className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-white sm:text-4xl lg:text-[3rem]"
          >
            Let&apos;s Engineer a{" "}
            <span className="text-[#E39C74]">Safer Tomorrow.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E2E9EE] sm:text-[17px]">
            Have an upcoming fire engineering, smoke management or HVAC CFD
            simulation project? Discuss your design brief directly with our
            Bengaluru engineering team.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/contact"
              className={buttonClasses({ variant: "copper", size: "lg" })}
            >
              Request a Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href="tel:+919122540666"
              className={buttonClasses({
                variant: "outline-light",
                size: "lg",
                className: "bg-[#0F1F2B]/65",
              })}
            >
              <PhoneCall className="h-4 w-4 text-[#E39C74]" aria-hidden="true" />
              Call +91 9122540666
            </a>

            <a
              href="https://wa.me/919122540666"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({
                variant: "outline-light",
                size: "lg",
                className: "bg-[#0F1F2B]/65",
              })}
            >
              <MessageSquare
                className="h-4 w-4 text-[#E39C74]"
                aria-hidden="true"
              />
              WhatsApp +91 9122540666
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
