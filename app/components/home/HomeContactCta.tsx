import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import MotionReveal from "./MotionReveal";

export default function HomeContactCta() {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="relative overflow-hidden bg-[#172B3A] py-20 text-white lg:py-28"
    >
      {/* Architectural Facade Visual on Right Half */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%]"
      >
        <Image
          src="/images/service-radiation-heat.jpg"
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover object-center opacity-55 lg:opacity-75"
        />
      </div>

      {/* Smooth Engineering Navy Directional Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#10202C_0%,#172B3A_44%,rgba(23,43,58,0.88)_64%,rgba(15,31,43,0.45)_100%)] max-lg:bg-[linear-gradient(180deg,rgba(16,32,44,0.92)_0%,rgba(23,43,58,0.86)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <MotionReveal className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#E39C74]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#E39C74] uppercase">
                Start a Conversation
              </p>
            </div>

            <h2
              id="contact-cta-heading"
              className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.028em] text-white sm:text-4xl lg:text-[3.1rem]"
            >
              Let&apos;s Engineer a{" "}
              <span className="text-[#E39C74]">Safer Tomorrow.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E2E9EE] sm:text-[17px]">
              Have an upcoming fire engineering, HVAC or CFD simulation project?
              Talk to our engineering team about your requirements.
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
                  className: "bg-[#10202C]/65",
                })}
              >
                <Phone className="h-4 w-4 text-[#E39C74]" aria-hidden="true" />
                Call +91 9122540666
              </a>

              <a
                href="https://wa.me/919122540666"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({
                  variant: "outline-light",
                  size: "lg",
                  className: "bg-[#10202C]/65",
                })}
              >
                <MessageSquare
                  className="h-4 w-4 text-[#E39C74]"
                  aria-hidden="true"
                />
                WhatsApp +91 9122540666
              </a>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
