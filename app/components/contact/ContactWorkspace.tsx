import {
  Building2,
  Compass,
  FileText,
  Flame,
  Mail,
  MapPinned,
  MessageSquare,
  Navigation,
  PhoneCall,
} from "lucide-react";
import ContactForm from "@/app/components/ContactForm";
import MotionReveal from "@/app/components/home/MotionReveal";

const briefChecklist = [
  {
    icon: FileText,
    title: "Architectural Geometry / CAD Plans",
    detail: "Floor layouts, section heights, façade openings & atrium geometry.",
  },
  {
    icon: Flame,
    title: "Fire or HVAC Design Basis",
    detail: "Design fire scenarios, vent/jet-fan schedules or thermal targets.",
  },
  {
    icon: Compass,
    title: "Applicable Standards & Review Notes",
    detail: "NBC India, NFPA 92, ASHRAE or authority review criteria.",
  },
];

export default function ContactWorkspace() {
  return (
    <section
      id="contact-form"
      aria-labelledby="contact-workspace-heading"
      className="relative scroll-mt-20 bg-white py-20 lg:py-28"
    >
      {/* Subtle architectural drafting paper dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(#172B3A_0.75px,transparent_0.75px)] [background-size:28px_28px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Engineering Channels & Preparation Checklist */}
          <MotionReveal className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                01 / Direct Engineering Channels
              </p>
            </div>

            <h2
              id="contact-workspace-heading"
              className="mt-4 text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#172B3A] sm:text-4xl"
            >
              Connect With{" "}
              <span className="text-[#924B27]">Bharat CFD Solutions.</span>
            </h2>

            <p className="mt-4 text-[15px] leading-relaxed text-[#475A66]">
              Reach our Bengaluru team directly by phone, email or WhatsApp, or
              submit your building parameters using the consultation brief.
            </p>

            {/* Clean Contact Info Cards */}
            <div className="mt-8 space-y-3.5">
              <a
                href="mailto:info@bharatcfdsolution.com"
                className="group flex items-start gap-4 border border-[#172B3A]/12 bg-[#FAF9F6] p-4 transition-colors hover:border-[#924B27]/50 hover:bg-white"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#172B3A]/12 bg-white text-[#924B27] transition-colors group-hover:bg-[#172B3A] group-hover:text-white">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#924B27] uppercase">
                    Technical Email
                  </p>
                  <p className="mt-0.5 break-all text-sm font-semibold text-[#172B3A]">
                    info@bharatcfdsolution.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+919122540666"
                className="group flex items-start gap-4 border border-[#172B3A]/12 bg-[#FAF9F6] p-4 transition-colors hover:border-[#924B27]/50 hover:bg-white"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#172B3A]/12 bg-white text-[#924B27] transition-colors group-hover:bg-[#172B3A] group-hover:text-white">
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#924B27] uppercase">
                    Phone Consultation
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#172B3A]">
                    +91 9122540666
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/919122540666"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 border border-[#172B3A]/12 bg-[#FAF9F6] p-4 transition-colors hover:border-[#924B27]/50 hover:bg-white"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#172B3A]/12 bg-white text-[#924B27] transition-colors group-hover:bg-[#172B3A] group-hover:text-white">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#924B27] uppercase">
                    WhatsApp Advisory
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#172B3A]">
                    +91 9122540666 ↗
                  </p>
                </div>
              </a>

              <div className="border border-[#172B3A]/12 bg-[#FAF9F6] p-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#172B3A]/12 bg-white text-[#924B27]">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#924B27] uppercase">
                      Bengaluru Office
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#293B46]">
                      1701, Plumeria, 3/1, Rt Nagar, Richards Town, Bengaluru,
                      Karnataka 560005
                    </p>
                    <a
                      href="https://maps.google.com/?q=1701,+Plumeria,+3/1,+Rt+Nagar,+Richards+Town,+Bengaluru,+Karnataka+560005"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.08em] text-[#172B3A] uppercase transition-colors hover:text-[#924B27]"
                    >
                      <Navigation className="h-3.5 w-3.5 text-[#924B27]" aria-hidden="true" />
                      Open Location in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Deep Navy Scoping Guide Card */}
            <div className="mt-6 border border-[#172B3A] bg-[#142636] p-6 text-white">
              <div className="flex items-center gap-2.5 border-b border-white/12 pb-3.5">
                <MapPinned className="h-4 w-4 text-[#E39C74]" aria-hidden="true" />
                <h3 className="text-sm font-semibold tracking-wide text-white">
                  Helpful Details to Include in Your Brief
                </h3>
              </div>
              <ul className="mt-4 space-y-3.5">
                {briefChecklist.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-white/15 bg-[#1D3549] text-[#E39C74]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#BAC8D3]">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </MotionReveal>

          {/* Right Column: Upgraded Interactive Form */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <ContactForm />
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
