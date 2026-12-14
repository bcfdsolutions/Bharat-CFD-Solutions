import Link from "next/link";
import { ArrowRight, ChevronDown, MessageSquare } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import MotionReveal from "./MotionReveal";

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export const homeFaqs: HomeFaqItem[] = [
  {
    question: "What is Computational Fluid Dynamics (CFD) analysis?",
    answer:
      "Computational Fluid Dynamics (CFD) is a physics-based numerical simulation method that solves fluid flow, heat transfer, thermal radiation, and species transport equations across full-scale 3D building geometry—allowing engineers to visualize airflow, temperature, and smoke behavior quantitatively before construction.",
  },
  {
    question: "How does CFD fire and smoke simulation work?",
    answer:
      "Using solvers such as NIST Fire Dynamics Simulator (FDS), engineers import coordinated 3D CAD/BIM architectural geometry, discretize the volume into a validated computational mesh, apply credible design fire Heat Release Rate (HRR) curves, wind conditions, and mechanical fan schedules, and evaluate time-history visibility, temperature, velocity, and radiant heat flux at occupant breathing height.",
  },
  {
    question:
      "Why is CFD analysis important for modern buildings and infrastructure?",
    answer:
      "Prescriptive rules of thumb cannot reliably predict buoyant smoke spill, air short-circuiting, or localized dead zones inside complex multi-storey atriums, elevated metro stations, deep basement car parks, or high-density server halls. CFD provides verifiable performance evidence early—preventing costly MEP rework and supporting safer life-safety outcomes.",
  },
  {
    question: "Which industries and building types use CFD simulation?",
    answer:
      "Architects, MEP consultants, fire protection engineers, and infrastructure developers use CFD across commercial towers, shopping mall atriums, elevated and underground metro stations, industrial warehouses, underground parking basements with jet fans or EV bays, data centers, hospitals, and pharmaceutical cleanrooms.",
  },
  {
    question:
      "What are the primary engineering benefits of running CFD before construction?",
    answer:
      "Early CFD validation identifies stalled smoke reservoirs, ineffective diffuser throws, beam-deflected jet-fan streams, and critical thermal radiation zones prior to equipment procurement—helping project teams right-size extract fans, optimize smoke curtain depth, improve occupant comfort, and document code equivalence.",
  },
  {
    question:
      "How are CFD simulation timelines and consultancy fees determined?",
    answer:
      "Simulation scope, turnaround time, and consultancy fees depend on geometric volume complexity, required computational mesh resolution, the number of fire/HVAC sensitivity scenarios, and reporting requirements under standards such as NFPA 92, NFPA 130, UAE Fire & Life Safety Code, SBC 801, BS 7974, NBC 2016 Part 4, or ASHRAE. Bharat CFD Solutions scopes each engagement transparently once architectural CAD/BIM drawings and design criteria are shared.",
  },
  {
    question:
      "How can organizations choose the right CFD engineering consultancy?",
    answer:
      "Look for an engineering consultancy with dedicated fire and HVAC domain expertise, transparent boundary-condition documentation, mesh-resolution validation, authentic solver experience in tools like NIST FDS and 3D HVAC CFD, and submission-ready technical reporting aligned with NFPA, ASHRAE, UAE Fire Code, SBC 801, BS 7974, and NBC review expectations.",
  },
];

export default function HomeFaq() {
  return (
    <section
      aria-labelledby="home-faq-heading"
      className="border-b border-[#172B3A]/12 bg-[#F5F4F0] py-20 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Summary & Direct Conversion Paths */}
          <MotionReveal className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#9A502B]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#9A502B] uppercase">
                06 / Engineering Answers &amp; Guidance
              </p>
            </div>

            <h2
              id="home-faq-heading"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#172B3A] sm:text-4xl"
            >
              Clear Answers on{" "}
              <span className="text-[#9A502B]">CFD, FDS &amp; Compliance.</span>
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-[#475A66]">
              Headquartered in Bengaluru, Bharat CFD Solutions serves architects,
              developers, MEP teams, and fire consultants globally across India,
              the Middle East, UK, Europe, and North America—supporting NFPA,
              ASHRAE, UAE Fire &amp; Life Safety Code, SBC 801, BS 7974, and NBC
              2016 verification.
            </p>

            {/* Scannable Entity Facts Card (5-Second Comprehension) */}
            <dl className="mt-7 divide-y divide-[#172B3A]/10 border border-[#172B3A]/14 bg-white">
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-xs">
                <dt className="font-mono font-bold tracking-[0.08em] text-[#475A66] uppercase">
                  Headquarters
                </dt>
                <dd className="font-semibold text-[#172B3A]">
                  Bengaluru · Global Delivery
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-xs">
                <dt className="font-mono font-bold tracking-[0.08em] text-[#475A66] uppercase">
                  Core Solvers
                </dt>
                <dd className="font-semibold text-[#172B3A]">
                  NIST FDS · 3D HVAC CFD
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 text-xs">
                <dt className="font-mono font-bold tracking-[0.08em] text-[#475A66] uppercase">
                  Project Inputs
                </dt>
                <dd className="font-semibold text-[#172B3A]">
                  DWG / Revit / IFC + Schedules
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className={buttonClasses({ variant: "copper", size: "md" })}
              >
                Scope Your Simulation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/blog"
                className={buttonClasses({ variant: "outline-dark", size: "md" })}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Read Technical Guides
              </Link>
            </div>
          </MotionReveal>

          {/* Right Native Semantic HTML5 Accordion (100% SSR & Zero-JS Accessible) */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <div className="divide-y divide-[#172B3A]/12 border border-[#172B3A]/14 bg-white">
              {homeFaqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx < 2}
                  className="group"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors hover:bg-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9A502B] [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-[15.5px] font-bold leading-snug text-[#172B3A] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-[#9A502B] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="border-t border-[#172B3A]/8 bg-[#FAF9F6] px-5 py-4 text-[14.5px] leading-relaxed text-[#364957]">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
