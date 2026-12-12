import Link from "next/link";
import { ArrowRight, Compass, FileCheck2, FileSearch } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import MotionReveal from "@/app/components/home/MotionReveal";

const workflowSteps = [
  {
    code: "01",
    icon: FileSearch,
    title: "Technical Brief & Drawing Review",
    description:
      "We review your submitted floorplans, atrium sections, ventilation schedules or fire safety design objectives.",
  },
  {
    code: "02",
    icon: Compass,
    title: "Domain Scope & Boundary Alignment",
    description:
      "We define grid resolution, design fire curves, wind or HVAC boundary cases and code acceptance thresholds.",
  },
  {
    code: "03",
    icon: FileCheck2,
    title: "CFD Simulation & Authority Report",
    description:
      "Deliver quantitative visibility, velocity, heat flux and ASET outputs packaged cleanly for statutory submission.",
  },
];

export default function ContactOnboarding() {
  return (
    <section
      aria-labelledby="contact-onboarding-heading"
      className="border-t border-[#172B3A]/10 bg-[#F6F5F1] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#172B3A]/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                02 / Consultation Process
              </p>
            </div>
            <h2
              id="contact-onboarding-heading"
              className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl"
            >
              From Drawing Intake to{" "}
              <span className="text-[#924B27]">Engineering Proof.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/services"
              className={buttonClasses({ variant: "outline-dark", size: "md" })}
            >
              Review Our Services
            </Link>
            <Link
              href="/case-studies"
              className={buttonClasses({ variant: "navy", size: "md" })}
            >
              Inspect Case Studies
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {workflowSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <MotionReveal
                key={step.code}
                delay={index * 0.06}
                className="border border-[#172B3A]/12 bg-white p-7 shadow-[0_6px_24px_rgba(23,43,58,0.04)]"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center bg-[#172B3A] font-mono text-xs font-bold text-white">
                    {step.code}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center border border-[#172B3A]/12 bg-[#FAF9F6] text-[#924B27]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#172B3A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475A66]">
                  {step.description}
                </p>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
