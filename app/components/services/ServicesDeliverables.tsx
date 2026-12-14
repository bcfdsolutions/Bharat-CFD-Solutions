import Image from "next/image";
import Link from "next/link";
import { Activity, ArrowRight, Box, FileCheck2, ShieldCheck } from "lucide-react";
import MotionReveal from "@/app/components/home/MotionReveal";

const deliverables = [
  {
    code: "01",
    icon: Box,
    title: "3D Geometry & Boundary Discretization",
    description:
      "Full-scale domain setup from architectural CAD drawings with calibrated fire curves, wind profiles and HVAC schedules.",
  },
  {
    code: "02",
    icon: Activity,
    title: "Time-History & Contour Visualizations",
    description:
      "Transient Smokeview slices for velocity, temperature, visibility (VIS_C) and radiant heat flux at occupant heights.",
  },
  {
    code: "03",
    icon: ShieldCheck,
    title: "Code & Tenability Verification",
    description:
      "Quantitative ASET vs RSET comparison, barrier depth sizing and radiant flux evaluation (< 2.5 kW/m²) under NBC, NFPA and ASHRAE.",
  },
  {
    code: "04",
    icon: FileCheck2,
    title: "Authority-Ready Technical Reports",
    description:
      "Clear methodology documentation, sensitivity comparisons and actionable design recommendations ready for statutory review.",
  },
];

const complianceCodes = [
  "NBC India",
  "NFPA 92 / 130",
  "ASHRAE Standards",
  "UAE Fire & Life Safety Code",
  "SBC 801 (Saudi)",
  "BS 7974 / BS 9999",
];

export default function ServicesDeliverables() {
  return (
    <section
      aria-labelledby="deliverables-heading"
      className="relative bg-white py-20 lg:py-28"
    >
      {/* Subtle architectural dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(#172B3A_0.75px,transparent_0.75px)] [background-size:28px_28px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Studio Visual Column */}
          <MotionReveal className="lg:col-span-6">
            <figure className="overflow-hidden border border-[#172B3A]/14 bg-[#FAF9F6] p-3 shadow-[0_14px_38px_rgba(23,43,58,0.06)]">
              <div className="flex items-center justify-between border-b border-[#172B3A]/10 px-1.5 pb-2.5 text-[11px] font-semibold tracking-[0.08em] text-[#475A66] uppercase">
                <span>Plate 07 — Simulation Deliverables &amp; Review</span>
                <span className="font-mono text-[#924B27]">CAD → FDS → REPORT</span>
              </div>

              <div className="relative mt-3 aspect-[4/3] w-full overflow-hidden bg-[#ECEAE3]">
                <Image
                  src="/images/services-detail-pbd-studio.jpg"
                  alt="Engineering consultancy desk showing 3D CFD velocity simulation contours alongside architectural CAD floorplans"
                  fill
                  quality={82}
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>

              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1.5 text-xs text-[#475A66]">
                <span>
                  Translating fluid simulation outputs into submission-ready
                  design evidence
                </span>
                <span className="font-mono text-[10px] font-bold tracking-[0.1em] text-[#172B3A] uppercase">
                  DETERMINISTIC CFD
                </span>
              </figcaption>
            </figure>

            {/* Standards Compliance Strip */}
            <div className="mt-6 border border-[#172B3A]/12 bg-[#FAF9F6] p-6">
              <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#924B27] uppercase">
                Codes &amp; Reference Frameworks
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {complianceCodes.map((code) => (
                  <span
                    key={code}
                    className="border border-[#172B3A]/15 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#172B3A]"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>
          </MotionReveal>

          {/* Deliverables List Column */}
          <MotionReveal delay={0.08} className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                03 / Engineering Deliverables
              </p>
            </div>

            <h2
              id="deliverables-heading"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#172B3A] sm:text-4xl lg:text-[2.75rem]"
            >
              Clarity From Model Setup to{" "}
              <span className="text-[#924B27]">Statutory Approval.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-[#475A66] sm:text-base">
              Every engagement produces transparent, peer-reviewable evidence so
              architects, fire consultants and project owners can optimize fan
              capacities, smoke barriers and egress provisions with confidence.
            </p>

            <div className="mt-8 space-y-4">
              {deliverables.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.code}
                    className="flex items-start gap-4 border border-[#172B3A]/12 bg-[#FAF9F6] p-5 transition-colors hover:border-[#924B27]/50 hover:bg-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#172B3A]/12 bg-white text-[#924B27]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#924B27]">
                          {item.code}
                        </span>
                        <h3 className="text-base font-semibold text-[#172B3A]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#475A66]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 border-b border-[#924B27] pb-1 text-xs font-bold tracking-[0.14em] text-[#172B3A] uppercase transition-colors hover:text-[#924B27]"
              >
                Examine Real Simulation Case Studies
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
