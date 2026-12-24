import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Mail, MapPin, Phone } from "lucide-react";
import CopyBadge from "@/app/components/ui/CopyBadge";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "T² Fire Simulator", href: "/t-squared-fire-growth-calculator" },
  { label: "Blog & Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Ventilation Analysis", href: "/services" },
  { label: "Fire Analysis", href: "/services" },
  { label: "Smoke Propagation", href: "/services" },
  { label: "Safe Egress & Evacuation", href: "/services" },
  { label: "Radiation Heat Analysis", href: "/services" },
  { label: "Performance-Based Design", href: "/services" },
];

const regionalLinks = [
  { label: "India (NBC 2016)", href: "/cfd-consultancy-india" },
  {
    label: "Middle East (UAE & SBC 801)",
    href: "/cfd-fire-engineering-middle-east",
  },
  { label: "UK & Europe (BS 7974)", href: "/fire-smoke-cfd-uk-europe" },
  { label: "USA & North America (NFPA)", href: "/nfpa-cfd-modeling-services" },
];

export default function HomeFooter() {
  return (
    <footer className="border-t border-[#E39C74]/35 bg-[#0B1720] text-[#CBD5DD]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="group inline-flex items-center gap-3">
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
                <Image
                  src="/images/logo.png"
                  alt=""
                  width={42}
                  height={42}
                  className="h-10 w-10 object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:rotate-[360deg] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-extrabold tracking-[0.16em] text-white">
                  BHARAT
                </span>
                <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#BAC8D3] uppercase transition-colors duration-300 group-hover:text-[#E39C74]">
                  CFD Solutions
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#BAC8D3]">
              Building safer environments through computational fluid dynamics,
              fire engineering, smoke propagation studies and HVAC simulation
              excellence.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.linkedin.com/company/bharat-cfd-solution/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bharat CFD Solutions on LinkedIn"
                className="group inline-flex h-9 items-center gap-1.5 border border-white/20 bg-[#10202C] px-3.5 text-xs font-semibold text-white transition-colors hover:border-[#E39C74] hover:text-[#E39C74]"
              >
                LinkedIn
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="https://wa.me/919122540666"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-9 items-center gap-1.5 border border-white/20 bg-[#10202C] px-3.5 text-xs font-semibold text-white transition-colors hover:border-[#E39C74] hover:text-[#E39C74]"
              >
                WhatsApp
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#E39C74] uppercase">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center text-[#DCE4EA] transition-colors hover:text-[#E39C74]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#E39C74] uppercase">
              Our Services
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center text-[#DCE4EA] transition-colors hover:text-[#E39C74]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-7 font-mono text-[11px] font-bold tracking-[0.16em] text-[#E39C74] uppercase">
              Global Regions
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {regionalLinks.map((reg) => (
                <li key={reg.href}>
                  <Link
                    href={reg.href}
                    className="inline-flex items-center text-[#CBD5DD] transition-colors hover:text-[#E39C74]"
                  >
                    {reg.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#E39C74] uppercase">
              Contact Us
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 bg-[#10202C] text-[#E39C74]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="leading-relaxed text-[#DCE4EA]">
                  1701, Plumeria, 3/1, Rt Nagar, Richards Town, Bengaluru,
                  Karnataka 560005
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 bg-[#10202C] text-[#E39C74]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                  <a
                    href="tel:+919122540666"
                    className="font-medium text-[#DCE4EA] transition-colors hover:text-[#E39C74]"
                  >
                    +91 9122540666
                  </a>
                  <CopyBadge
                    value="+91 9122540666"
                    label="phone number"
                    variant="dark"
                  />
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 bg-[#10202C] text-[#E39C74]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-1 items-center justify-between gap-2">
                  <a
                    href="mailto:info@bharatcfdsolution.com"
                    className="break-all font-medium text-[#DCE4EA] transition-colors hover:text-[#E39C74]"
                  >
                    info@bharatcfdsolution.com
                  </a>
                  <CopyBadge
                    value="info@bharatcfdsolution.com"
                    label="email address"
                    variant="dark"
                  />
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#E39C74]/40 bg-[#10202C] text-[#E39C74]">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                </span>
                <Link
                  href="/contact#contact-form"
                  className="font-medium text-[#E39C74] transition-colors hover:text-white"
                >
                  Book Online Consultation (Teams / Video) →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-7 text-xs text-[#A3B4C0] lg:flex-row lg:items-center">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
            <p>© 2026 Bharat CFD Solutions. All rights reserved.</p>
            <span className="hidden text-white/25 sm:inline" aria-hidden="true">
              ·
            </span>
            <p>
              Designed and developed by{" "}
              <a
                href="https://www.ignitexsolution.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#E39C74] transition-colors hover:text-white"
              >
                Ignitex Solution
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/privacy-policy#grievance-redressal"
              className="transition-colors hover:text-white"
            >
              Grievance &amp; Data Rights
            </Link>
            <Link
              href="/term-condition"
              className="transition-colors hover:text-white"
            >
              Terms and Conditions
            </Link>
            <a
              href="/sitemap.xml"
              className="transition-colors hover:text-white"
            >
              Sitemap
            </a>
            <a
              href="/feed.xml"
              className="transition-colors hover:text-white"
            >
              RSS Feed
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
