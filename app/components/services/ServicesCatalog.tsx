"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CloudFog,
  Flame,
  Footprints,
  Sun,
  Wind,
} from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import MotionReveal from "@/app/components/home/MotionReveal";
import { engineeringServices } from "./servicesData";

const serviceIcons = [Wind, Flame, CloudFog, Footprints, Sun, Building2];

const serviceIconMotion = [
  "group-hover:translate-x-0.5 group-hover:-rotate-6",
  "group-hover:scale-110",
  "group-hover:-translate-y-0.5",
  "group-hover:translate-x-0.5",
  "group-hover:rotate-45 group-hover:scale-110",
  "group-hover:-translate-y-0.5 group-hover:scale-105",
];

interface ServicesCatalogProps {
  onInspectInSpotlight: (index: number) => void;
}

export default function ServicesCatalog({
  onInspectInSpotlight,
}: ServicesCatalogProps) {
  return (
    <section
      aria-labelledby="services-catalog-heading"
      className="border-y border-[#172B3A]/12 bg-[#F5F4F0] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#172B3A]/14 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                02 / Full Capability Matrix
              </p>
            </div>

            <h2
              id="services-catalog-heading"
              className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.75rem]"
            >
              CFD Services by <span className="text-[#924B27]">Bharat.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#475A66]">
            Comprehensive fluid dynamics, smoke transport and thermal safety
            studies tailored for architects, MEP consultants and infrastructure
            developers.
          </p>
        </MotionReveal>

        {/* Crisp 2x3 Architectural Specification Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {engineeringServices.map((service, index) => {
            const Icon = serviceIcons[index] || Building2;
            return (
              <MotionReveal
                key={service.id}
                delay={(index % 3) * 0.05}
                className="group flex flex-col justify-between border border-[#172B3A]/12 border-t-2 border-t-[#172B3A]/20 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#172B3A]/25 hover:border-t-[#A25832] hover:shadow-[0_14px_34px_rgba(23,43,58,0.07)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.12em] text-[#924B27] uppercase">
                      <span className="inline-flex h-7 w-7 items-center justify-center bg-[#172B3A] text-white transition-colors group-hover:bg-[#A25832]">
                        {service.code}
                      </span>
                      <span className="text-[#475A66]">{service.tag}</span>
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center border border-[#172B3A]/12 bg-[#FAF9F6] text-[#924B27] transition-all duration-300 group-hover:border-[#172B3A] group-hover:bg-[#172B3A] group-hover:text-white">
                      <Icon
                        className={`h-4 w-4 transition-transform duration-300 ease-out motion-reduce:transition-none motion-reduce:group-hover:transform-none ${
                          serviceIconMotion[index] || ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em] text-[#172B3A] transition-colors group-hover:text-[#924B27]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#475A66]">
                    {service.summary}
                  </p>

                  <dl className="mt-4 space-y-2 border-t border-[#172B3A]/10 pt-4 text-xs leading-relaxed">
                    <div>
                      <dt className="inline font-mono font-bold text-[#924B27] uppercase">
                        Problem Solved:{" "}
                      </dt>
                      <dd className="inline text-[#364957]">
                        {service.problemSolved}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline font-mono font-bold text-[#172B3A] uppercase">
                        Key Benefit:{" "}
                      </dt>
                      <dd className="inline text-[#364957]">
                        {service.benefit}
                      </dd>
                    </div>
                    <div>
                      <dt className="inline font-mono font-bold text-[#475A66] uppercase">
                        Sectors:{" "}
                      </dt>
                      <dd className="inline text-[#475A66]">
                        {service.applications.join(" · ")}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 border-t border-[#172B3A]/10 pt-4">
                  <p className="font-mono text-[10px] font-bold tracking-[0.08em] text-[#475A66] uppercase">
                    Focus: {service.keyCriterion}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}#contact-form`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-[#172B3A] uppercase transition-colors group-hover:text-[#924B27]"
                    >
                      Enquire Service
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onInspectInSpotlight(index)}
                      className="inline-flex min-h-[40px] items-center px-2 text-[11px] font-semibold text-[#475A66] transition-colors hover:text-[#172B3A]"
                    >
                      Spotlight ↑
                    </button>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>

        <MotionReveal delay={0.1} className="mt-10 flex justify-center">
          <Link
            href="/contact"
            className={buttonClasses({
              variant: "navy",
              size: "lg",
              className: "group",
            })}
          >
            Discuss Project Scope &amp; Deliverables
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </MotionReveal>
      </div>
    </section>
  );
}
