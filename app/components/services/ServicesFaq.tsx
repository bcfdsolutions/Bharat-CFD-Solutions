import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BlogFaqAccordion from "@/app/components/blog/BlogFaqAccordion";
import type { BlogFaqItem } from "@/app/blog/blogData";

export const servicesFaqs: BlogFaqItem[] = [
  {
    question:
      "Which Indian and international codes do Bharat CFD Solutions reports align with?",
    answer:
      "Simulations and engineering deliverables are prepared around National Building Code of India (NBC 2016 Part 4), NFPA 92, NFPA 130, NFPA 88A, BS 7346-7, ASHRAE 62.1, ASHRAE 55, ASHRAE TC 9.9, and ISO 14644 requirements depending on building typology.",
  },
  {
    question:
      "What input files should architects or MEP consultants provide to begin a CFD study?",
    answer:
      "Architectural floor plans and sections (DWG, Revit, or IFC), ceiling heights, smoke exhaust and make-up air louver coordinates, jet fan thrust specs, design fire Heat Release Rate assumptions, and evacuation door schedules are sufficient to initiate 3D modelling.",
  },
  {
    question:
      "How does a typical CFD engineering engagement progress from brief to delivery?",
    answer:
      "Every study follows five structured stages: architectural and code review, 3D domain geometry and mesh generation, transient FDS or HVAC solver simulation across base and worst-case conditions, Smokeview/slice evaluation (visibility, temperature, velocity, radiation, and ASET), and clear design recommendations in an authority-ready report.",
  },
  {
    question:
      "What determines the turnaround time and cost of a CFD simulation study?",
    answer:
      "Project scope depends on total floor area or atrium height, geometric complexity, target cell resolution, the number of comparative fire or ventilation scenarios required, and statutory reporting depth. Bharat CFD Solutions provides a clear project proposal once CAD plans and design criteria are shared.",
  },
  {
    question:
      "Do you support projects outside Bengaluru across other Indian cities?",
    answer:
      "Yes. From our Bengaluru consultancy hub, we deliver FDS fire, smoke management, basement ventilation, and HVAC CFD analyses digitally for developments across Mumbai, Delhi NCR, Hyderabad, Chennai, Pune, Ahmedabad, Kolkata, and pan-India transit corridors.",
  },
  {
    question:
      "What outputs are included in a final Authority / Fire NOC submission package?",
    answer:
      "Deliverables include documented boundary conditions and mesh justification, transient 3D Smokeview visibility, gas temperature, velocity vector, and CO/heat-flux slice planes at occupant height, ASET comparison findings, and concrete design optimization recommendations.",
  },
];

export default function ServicesFaq() {
  return (
    <section
      aria-labelledby="services-faq-heading"
      className="border-t border-[#172B3A]/12 bg-[#F5F4F0] py-16 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                Advisory FAQ
              </p>
            </div>
            <h2
              id="services-faq-heading"
              className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.02em] text-[#172B3A] sm:text-3xl"
            >
              Common Questions From Architects &amp; MEP Teams
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475A66]">
              Explore detailed pan-India technical reference articles covering
              NBC Part 4 approvals, ASET vs RSET, EV charging basements, and HVAC
              modelling.
            </p>
            <Link
              href="/blog"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#9A502B] transition-colors hover:text-[#172B3A]"
            >
              Read Technical Blog Guides
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <BlogFaqAccordion faqs={servicesFaqs} />
          </div>
        </div>
      </div>
    </section>
  );
}
