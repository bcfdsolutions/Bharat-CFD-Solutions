"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Globe2, Menu, Phone, X } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import { cn } from "@/lib/utils";

const caseStudyPaths = new Set([
  "/case-studies",
  "/atrium_case_study",
  "/warehouse-smoke-ventilation",
  "/smoke-management-assessment-elevated-metro-station-fds",
  "/underground-carpark-fire-simulation",
]);

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "T² Simulator", href: "/t-squared-fire-growth-calculator" },
  { label: "Blog", href: "/blog" },
];

const regionLinks = [
  { label: "India (NBC 2016)", href: "/cfd-consultancy-india" },
  {
    label: "Middle East (UAE & SBC 801)",
    href: "/cfd-fire-engineering-middle-east",
  },
  { label: "UK & Europe (BS 7974)", href: "/fire-smoke-cfd-uk-europe" },
  { label: "USA & North America (NFPA 92)", href: "/nfpa-cfd-modeling-services" },
];

const regionPaths = new Set(regionLinks.map((r) => r.href));

export default function HomeHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [regionsOpen, setRegionsOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const bar = progressBarRef.current;
      if (!bar) return;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        scrollable > 0 ? Math.min(Math.max(window.scrollY / scrollable, 0), 1) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/case-studies") {
      return caseStudyPaths.has(pathname);
    }
    if (href === "/blog") {
      return pathname === "/blog" || pathname.startsWith("/blog/");
    }
    return pathname === href;
  };

  const isRegionActive = regionPaths.has(pathname);

  return (
    <header className="bcfd-site-header sticky top-0 z-50 border-b border-[#172B3A]/12 bg-[#F5F4F0]/95 font-sans backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#172B3A] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A25832]"
        >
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
            <span className="text-[15px] font-extrabold tracking-[0.16em] text-[#172B3A]">
              BHARAT
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#475A66] uppercase transition-colors duration-300 group-hover:text-[#A25832]">
              CFD Solutions
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-4 xl:gap-5 lg:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative whitespace-nowrap py-2 text-[13px] font-semibold tracking-[0.03em] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-center after:bg-[#A25832] after:transition-transform after:duration-300 after:ease-out motion-reduce:after:transition-none",
                  active
                    ? "text-[#172B3A] after:scale-x-100"
                    : "text-[#293B46] after:scale-x-0 hover:text-[#9A502B] hover:after:scale-x-100"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Subtle Regions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setRegionsOpen(true)}
            onMouseLeave={() => setRegionsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={regionsOpen}
              aria-haspopup="true"
              onClick={() => setRegionsOpen((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setRegionsOpen(false);
              }}
              className={cn(
                "relative inline-flex items-center gap-1 py-2 text-[13px] font-semibold tracking-[0.03em] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-center after:bg-[#A25832] after:transition-transform after:duration-300 after:ease-out motion-reduce:after:transition-none",
                isRegionActive
                  ? "text-[#172B3A] after:scale-x-100"
                  : "text-[#293B46] after:scale-x-0 hover:text-[#9A502B] hover:after:scale-x-100"
              )}
            >
              <Globe2 className="h-3.5 w-3.5 text-[#A25832]" aria-hidden="true" />
              <span>Regions</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-150",
                  regionsOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            <div
              className={cn(
                "absolute left-0 top-full z-50 w-64 border border-[#172B3A]/14 bg-white p-1.5 shadow-[0_14px_34px_rgba(23,43,58,0.12)] transition-all",
                regionsOpen
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-1 opacity-0"
              )}
            >
              {regionLinks.map((reg) => (
                <Link
                  key={reg.href}
                  href={reg.href}
                  onClick={() => setRegionsOpen(false)}
                  className={cn(
                    "block px-3.5 py-2.5 text-xs font-semibold transition-colors",
                    pathname === reg.href
                      ? "bg-[#F5F4F0] text-[#9A502B]"
                      : "text-[#172B3A] hover:bg-[#F5F4F0] hover:text-[#9A502B]"
                  )}
                >
                  {reg.label}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/contact"
            className={cn(
              "relative py-2 text-[13px] font-semibold tracking-[0.03em] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-center after:bg-[#A25832] after:transition-transform after:duration-300 after:ease-out motion-reduce:after:transition-none",
              isActive("/contact")
                ? "text-[#172B3A] after:scale-x-100"
                : "text-[#293B46] after:scale-x-0 hover:text-[#9A502B] hover:after:scale-x-100"
            )}
          >
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <div className="h-6 w-px bg-[#172B3A]/15" aria-hidden="true" />
          <Link
            href="/contact"
            className={buttonClasses({
              variant: "copper",
              size: "md",
              className: "group",
            })}
          >
            Discuss Your Project
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-primary-nav"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#172B3A]/20 text-[#172B3A] transition-colors hover:bg-[#172B3A]/5 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-primary-nav"
          className="border-t border-[#172B3A]/12 bg-[#F5F4F0] px-5 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "border-b border-[#172B3A]/10 py-3 text-sm font-semibold tracking-wide",
                    active ? "text-[#9A502B]" : "text-[#172B3A]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="border-b border-[#172B3A]/10 py-3">
              <p className="mb-2 font-mono text-[10px] font-bold tracking-[0.14em] text-[#9A502B] uppercase">
                Global Regions
              </p>
              <div className="grid grid-cols-1 gap-1.5 pl-2">
                {regionLinks.map((reg) => (
                  <Link
                    key={reg.href}
                    href={reg.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "py-1.5 text-xs font-semibold",
                      pathname === reg.href ? "text-[#9A502B]" : "text-[#293B46]"
                    )}
                  >
                    {reg.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "border-b border-[#172B3A]/10 py-3 text-sm font-semibold tracking-wide",
                isActive("/contact") ? "text-[#9A502B]" : "text-[#172B3A]"
              )}
            >
              Contact
            </Link>
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className={buttonClasses({
                variant: "copper",
                size: "md",
                className: "w-full justify-between",
              })}
            >
              Discuss Your Project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="tel:+919122540666"
              className={buttonClasses({
                variant: "outline-dark",
                size: "md",
                className: "w-full justify-center",
              })}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call +91 9122540666
            </a>
          </div>
        </div>
      )}

      {/* Subtle Scroll Progress Hairline */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#A25832]/85 will-change-transform motion-reduce:hidden"
      />
    </header>
  );
}
