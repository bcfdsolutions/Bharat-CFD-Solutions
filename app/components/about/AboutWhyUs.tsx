import {
  BarChart3,
  Clock3,
  Cpu,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";
import MotionReveal from "@/app/components/home/MotionReveal";

const advantages = [
  {
    code: "01",
    tag: "Decision Intelligence",
    icon: BarChart3,
    title: "Simulation-Driven Decisions",
    description:
      "Make informed engineering decisions using validated CFD simulations and quantitative performance data prior to execution.",
  },
  {
    code: "02",
    tag: "Responsive Workflows",
    icon: Clock3,
    title: "Efficient Project Delivery",
    description:
      "Structured simulation workflows and focused engineering turnaround aligned with project design and submission milestones.",
  },
  {
    code: "03",
    tag: "Regulatory Alignment",
    icon: ShieldCheck,
    title: "Code Compliance",
    description:
      "Analyses prepared in alignment with NBC, NFPA, ASHRAE, IS Codes and international performance-based guidelines.",
  },
  {
    code: "04",
    tag: "Domain Specialists",
    icon: Users,
    title: "Expert Engineering Team",
    description:
      "Dedicated CFD specialists, fire engineers and HVAC analysts focused on fluid mechanics and life-safety modelling.",
  },
  {
    code: "05",
    tag: "Physics Tooling",
    icon: Cpu,
    title: "Advanced Simulation Tools",
    description:
      "Industry-standard CFD, Fire Dynamics Simulator (FDS), thermal radiation and smoke transport modelling workflows.",
  },
  {
    code: "06",
    tag: "Pre-Build Value",
    icon: Scale,
    title: "Cost-Effective Solutions",
    description:
      "Identify design risks, optimize fan and vent sizing and verify system performance virtually before costly construction work.",
  },
];

export default function AboutWhyUs() {
  return (
    <section
      aria-labelledby="why-bharat-heading"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#172B3A]/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                03 / Why Choose Bharat CFD
              </p>
            </div>
            <h2
              id="why-bharat-heading"
              className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.75rem]"
            >
              Why Engineering Teams{" "}
              <span className="text-[#924B27]">Partner With Us.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#475A66]">
            Practical simulation intelligence that helps design teams eliminate
            guesswork, optimize mechanical systems and support statutory approvals.
          </p>
        </MotionReveal>

        {/* Clean Swiss Hairline Architectural Matrix */}
        <div className="mt-10 grid grid-cols-1 border-l border-t border-[#172B3A]/12 md:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, index) => {
            const Icon = item.icon;
            return (
              <MotionReveal
                key={item.code}
                delay={(index % 3) * 0.04}
                className="group flex flex-col justify-between border-b border-r border-[#172B3A]/12 bg-white p-7 transition-colors duration-200 hover:bg-[#FAF9F6] lg:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.12em] text-[#924B27] uppercase">
                      <span className="inline-flex h-7 w-7 items-center justify-center bg-[#172B3A] text-white transition-colors group-hover:bg-[#A25832]">
                        {item.code}
                      </span>
                      <span className="text-[#475A66]">{item.tag}</span>
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center border border-[#172B3A]/12 bg-[#FAF9F6] text-[#924B27] transition-colors group-hover:bg-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold tracking-[-0.015em] text-[#172B3A]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475A66]">
                    {item.description}
                  </p>
                </div>

                <div
                  className="mt-6 h-[2px] w-8 bg-[#172B3A]/15 transition-all duration-300 group-hover:w-full group-hover:bg-[#A25832]"
                  aria-hidden="true"
                />
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
