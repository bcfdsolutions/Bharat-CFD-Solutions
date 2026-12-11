import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Globe2,
  Mail,
  Map as MapIcon,
  MapPin,
  MapPinned,
  Navigation,
  PhoneCall,
} from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import MotionReveal from "@/app/components/home/MotionReveal";

const regionalNodes = [
  { name: "Bengaluru HQ", x: 178, y: 182, primary: true, subtitle: "13.00° N · 77.60° E" },
  { name: "Mumbai", x: 96, y: 120, primary: false, subtitle: "West Corridor" },
  { name: "Delhi NCR", x: 175, y: 52, primary: false, subtitle: "North Hub" },
  { name: "Hyderabad", x: 194, y: 136, primary: false, subtitle: "Deccan Hub" },
  { name: "Chennai", x: 266, y: 188, primary: false, subtitle: "South Coast" },
  { name: "Pune", x: 128, y: 136, primary: false, subtitle: "Industrial Belt" },
];

export default function AboutLocation() {
  return (
    <section
      aria-labelledby="location-heading"
      className="border-t border-[#172B3A]/10 bg-[#F6F5F1] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <MotionReveal className="flex flex-col justify-between gap-6 border-b border-[#172B3A]/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                04 / Office &amp; Advisory Coverage
              </p>
            </div>
            <h2
              id="location-heading"
              className="mt-4 max-w-2xl text-3xl font-semibold leading-[1.08] tracking-[-0.028em] text-[#172B3A] sm:text-4xl lg:text-[2.75rem]"
            >
              Rooted in Bengaluru.{" "}
              <span className="text-[#924B27]">Serving Projects Nationwide.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#475A66]">
            Direct engineering coordination from our Bengaluru office across
            commercial, transit and industrial developments throughout India.
          </p>
        </MotionReveal>

        <MotionReveal
          delay={0.06}
          className="mt-10 grid grid-cols-1 overflow-hidden border border-[#172B3A]/12 bg-white shadow-[0_14px_40px_rgba(23,43,58,0.05)] lg:grid-cols-12"
        >
          {/* Architectural Engineering Hub Coordinate Schematic */}
          <div className="relative flex flex-col justify-between bg-[#132535] p-6 text-white sm:p-8 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-white/12 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center border border-[#E39C74]/40 bg-[#1D3549] text-[#E39C74]">
                  <MapIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#E39C74] uppercase">
                    Location Schematic
                  </p>
                  <p className="text-xs font-semibold text-white">
                    Bengaluru Studio &amp; Regional Reach
                  </p>
                </div>
              </div>
              <span className="hidden items-center gap-1.5 font-mono text-[10px] text-[#CBD5DD] sm:inline-flex">
                <Compass className="h-3.5 w-3.5 text-[#E39C74]" aria-hidden="true" />
                13.00° N · 77.60° E
              </span>
            </div>

            {/* Vector Blueprint Meridian Grid & Hub Vectors */}
            <div className="relative my-6 overflow-hidden border border-white/12 bg-[#0E1D2A] p-4">
              <svg
                viewBox="0 0 360 240"
                role="img"
                aria-label="Schematic coordinate map centering on Bharat CFD Solutions Bengaluru office connected to regional infrastructure hubs across India"
                className="h-auto w-full"
              >
                <defs>
                  <pattern
                    id="map-grid"
                    width="30"
                    height="30"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 30 0 L 0 0 0 30"
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="360" height="240" fill="url(#map-grid)" />

                {/* Concentric Engineering Range Rings Around Bengaluru HQ */}
                <circle
                  cx="178"
                  cy="182"
                  r="48"
                  fill="none"
                  stroke="rgba(227,156,116,0.22)"
                  strokeDasharray="3 4"
                />
                <circle
                  cx="178"
                  cy="182"
                  r="98"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="178"
                  cy="182"
                  r="148"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeDasharray="4 6"
                />

                {/* Advisory Vector Links From Bengaluru */}
                {regionalNodes
                  .filter((n) => !n.primary)
                  .map((node) => (
                    <line
                      key={node.name}
                      x1="178"
                      y1="182"
                      x2={node.x}
                      y2={node.y}
                      stroke="rgba(227,156,116,0.45)"
                      strokeWidth="1.25"
                      strokeDasharray="3 3"
                    />
                  ))}

                {/* Secondary City Nodes */}
                {regionalNodes
                  .filter((n) => !n.primary)
                  .map((node) => (
                    <g key={node.name}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="4"
                        fill="#172B3A"
                        stroke="#DCE4EA"
                        strokeWidth="1.5"
                      />
                      <text
                        x={node.x + 8}
                        y={node.y + 3}
                        fill="#CBD5DD"
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight="600"
                      >
                        {node.name}
                      </text>
                    </g>
                  ))}

                {/* Primary Bengaluru HQ Beacon */}
                <circle
                  cx="178"
                  cy="182"
                  r="14"
                  fill="rgba(227,156,116,0.18)"
                />
                <circle
                  cx="178"
                  cy="182"
                  r="6"
                  fill="#E39C74"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x="159"
                  y="179"
                  textAnchor="end"
                  fill="#FFFFFF"
                  fontSize="11"
                  fontFamily="sans-serif"
                  fontWeight="700"
                >
                  Bengaluru HQ
                </text>
                <text
                  x="159"
                  y="193"
                  textAnchor="end"
                  fill="#E39C74"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  Richards Town · 560005
                </text>
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-4 text-xs text-[#CBD5DD]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#E39C74]" aria-hidden="true" />
                RT Nagar · Richards Town, Bengaluru
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#E39C74]">
                <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                PAN-INDIA CONSULTANCY
              </span>
            </div>
          </div>

          {/* Verified Office Details & Map Actions */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div className="space-y-6">
              <div className="flex items-start gap-4 border-b border-[#172B3A]/10 pb-5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-[#172B3A]/12 bg-[#FAF9F6] text-[#924B27]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#924B27] uppercase">
                    Registered Engineering Office
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#172B3A]">
                    BHARAT CFD Solutions
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#475A66]">
                    1701, Plumeria, 3/1, Rt Nagar, Richards Town, Bengaluru,
                    Karnataka 560005
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-[#172B3A]/10 pb-5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-[#172B3A]/12 bg-[#FAF9F6] text-[#924B27]">
                  <MapPinned className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#924B27] uppercase">
                    Advisory &amp; Project Reach
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#475A66]">
                    Supporting architects, MEP consultants, metro authorities,
                    commercial developers and industrial planners across India.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <a
                  href="tel:+919122540666"
                  className="group flex items-center gap-3.5 border border-[#172B3A]/12 bg-[#FAF9F6] p-4 transition-colors hover:border-[#924B27]/50 hover:bg-white sm:col-span-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#172B3A]/12 bg-white text-[#924B27]">
                    <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] font-bold tracking-[0.12em] text-[#475A66] uppercase">
                      Telephone
                    </span>
                    <span className="mt-0.5 block text-sm font-bold text-[#172B3A] group-hover:text-[#924B27]">
                      +91 9122540666
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:info@bharatcfdsolution.com"
                  className="group flex items-center gap-3.5 border border-[#172B3A]/12 bg-[#FAF9F6] p-4 transition-colors hover:border-[#924B27]/50 hover:bg-white sm:col-span-7"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#172B3A]/12 bg-white text-[#924B27]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] font-bold tracking-[0.12em] text-[#475A66] uppercase">
                      Email
                    </span>
                    <span className="mt-0.5 block break-all text-[13px] font-bold text-[#172B3A] group-hover:text-[#924B27] xl:text-sm">
                      info@bharatcfdsolution.com
                    </span>
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="https://maps.google.com/?q=1701,+Plumeria,+3/1,+Rt+Nagar,+Richards+Town,+Bengaluru,+Karnataka+560005"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "navy", size: "md" })}
              >
                <Navigation className="h-4 w-4 text-[#E39C74]" aria-hidden="true" />
                Open Office in Google Maps
              </a>
              <Link
                href="/contact"
                className={buttonClasses({ variant: "outline-dark", size: "md" })}
              >
                Schedule Technical Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
