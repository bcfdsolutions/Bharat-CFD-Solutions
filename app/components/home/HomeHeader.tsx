"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { buttonClasses } from "@/app/components/ui/button";
import { cn } from "@/lib/utils";

const caseStudyPaths = new Set([
  "/case-studies",
  "/atrium_case_study",
  "/warehouse-smoke-ventilation",
  "/smoke-management-assessment-elevated-metro-station-fds",
  "/underground-carpark-fire-simulation",
]);

const primaryLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
];

const toolAndGuideLinks = [
  {
    label: "T² Fire Growth Simulator",
    sub: "Interactive Q(t) = αt² & FDS RAMP_Q",
    href: "/t-squared-fire-growth-calculator",
  },
  {
    label: "Blog & Technical Guides",
    sub: "FDS, ASET/RSET & code compliance",
    href: "/blog",
  },
];

const regionLinks = [
  { label: "India", sub: "NBC 2016 Part 4", href: "/cfd-consultancy-india" },
  {
    label: "Middle East",
    sub: "UAE Fire Code & SBC 801",
    href: "/cfd-fire-engineering-middle-east",
  },
  { label: "UK & Europe", sub: "BS 7974 & BS 9999", href: "/fire-smoke-cfd-uk-europe" },
  { label: "North America", sub: "NFPA 92 & ASHRAE", href: "/nfpa-cfd-modeling-services" },
];

const resourcePaths = new Set([
  "/t-squared-fire-growth-calculator",
  "/blog",
  ...regionLinks.map((r) => r.href),
]);

const navLinkClass = (active: boolean) =>
  cn(
    "relative whitespace-nowrap py-2 text-[13px] font-semibold tracking-[0.025em] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-center after:bg-[#A25832] after:transition-transform after:duration-300 after:ease-out motion-reduce:after:transition-none",
    active
      ? "text-[#172B3A] after:scale-x-100"
      : "text-[#293B46] after:scale-x-0 hover:text-[#9A502B] hover:after:scale-x-100"
  );

export default function HomeHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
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
    return pathname === href;
  };

  const isResourceActive =
    resourcePaths.has(pathname) || pathname.startsWith("/blog/");

  return (
    <header className="bcfd-site-header sticky top-0 z-50 border-b border-[#172B3A]/10 bg-[#F5F4F0]/92 font-sans backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#172B3A] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {/* Brand Lockup */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A25832]"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center">
            <Image
              src="/images/logo.png"
              alt=""
              width={38}
              height={38}
              className="h-9 w-9 object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:rotate-[360deg] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 motion-reduce:group-hover:scale-100"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[14.5px] font-extrabold tracking-[0.17em] text-[#172B3A]">
              BHARAT
            </span>
            <span className="mt-1 text-[9.5px] font-semibold tracking-[0.22em] text-[#475A66] uppercase transition-colors duration-300 group-hover:text-[#A25832]">
              CFD Solutions
            </span>
          </span>
        </Link>

        {/* Clean Uncluttered Center Nav (6 Primary Slots) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 xl:gap-8 lg:flex"
        >
          {primaryLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={navLinkClass(isActive(item.href))}
            >
              {item.label}
            </Link>
          ))}

          {/* Grouped Resources Dropdown (Tools, Blog & Global Regions) */}
          <div
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={resourcesOpen}
              aria-haspopup="true"
              onClick={() => setResourcesOpen((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setResourcesOpen(false);
              }}
              className={cn(
                "inline-flex items-center gap-1",
                navLinkClass(isResourceActive)
              )}
            >
              <span>Resources</span>
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 text-[#475A66] transition-transform duration-150",
                  resourcesOpen && "rotate-180 text-[#9A502B]"
                )}
                aria-hidden="true"
              />
            </button>

            <div
              className={cn(
                "absolute left-1/2 top-full z-50 w-[440px] -translate-x-1/2 border border-[#172B3A]/14 bg-white p-4 shadow-[0_18px_42px_rgba(23,43,58,0.12)] transition-all duration-150",
                resourcesOpen
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-1 opacity-0"
              )}
            >
              <div className="grid grid-cols-2 gap-4">
                {/* Column 1: Engineering Tools & Guides */}
                <div className="border-r border-[#172B3A]/10 pr-3">
                  <p className="px-2 pb-2 font-mono text-[9.5px] font-bold tracking-[0.16em] text-[#924B27] uppercase">
                    Tools &amp; Insights
                  </p>
                  <div className="space-y-1">
                    {toolAndGuideLinks.map((entry) => {
                      const active =
                        pathname === entry.href ||
                        (entry.href === "/blog" &&
                          pathname.startsWith("/blog/"));
                      return (
                        <Link
                          key={entry.href}
                          href={entry.href}
                          onClick={() => setResourcesOpen(false)}
                          className={cn(
                            "block px-2.5 py-2 transition-colors",
                            active
                              ? "bg-[#F5F4F0] text-[#9A502B]"
                              : "text-[#172B3A] hover:bg-[#F5F4F0]"
                          )}
                        >
                          <span className="block text-xs font-semibold">
                            {entry.label}
                          </span>
                          <span className="mt-0.5 block text-[10.5px] text-[#475A66]">
                            {entry.sub}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Column 2: Regional Standards */}
                <div>
                  <p className="px-2 pb-2 font-mono text-[9.5px] font-bold tracking-[0.16em] text-[#924B27] uppercase">
                    Global Practice
                  </p>
                  <div className="space-y-1">
                    {regionLinks.map((reg) => (
                      <Link
                        key={reg.href}
                        href={reg.href}
                        onClick={() => setResourcesOpen(false)}
                        className={cn(
                          "block px-2.5 py-1.5 transition-colors",
                          pathname === reg.href
                            ? "bg-[#F5F4F0] text-[#9A502B]"
                            : "text-[#172B3A] hover:bg-[#F5F4F0]"
                        )}
                      >
                        <span className="block text-xs font-semibold">
                          {reg.label}
                        </span>
                        <span className="block text-[10px] text-[#475A66]">
                          {reg.sub}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Link href="/contact" className={navLinkClass(isActive("/contact"))}>
            Contact
          </Link>
        </nav>

        {/* Right Action */}
        <div className="hidden items-center lg:flex">
          <Link
            href="/contact"
            className={buttonClasses({
              variant: "copper",
              size: "sm",
              className: "group whitespace-nowrap px-4.5 py-2.5 text-[12.5px]",
            })}
          >
            Discuss Your Project
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-primary-nav"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#172B3A]/18 text-[#172B3A] transition-colors hover:bg-[#172B3A]/5 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-primary-nav"
          className="border-t border-[#172B3A]/12 bg-[#F5F4F0] px-5 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {primaryLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "border-b border-[#172B3A]/10 py-3 text-sm font-semibold tracking-wide",
                  isActive(item.href) ? "text-[#9A502B]" : "text-[#172B3A]"
                )}
              >
                {item.label}
              </Link>
            ))}

            <div className="border-b border-[#172B3A]/10 py-3">
              <p className="mb-2 font-mono text-[10px] font-bold tracking-[0.14em] text-[#924B27] uppercase">
                Tools &amp; Technical Guides
              </p>
              <div className="grid grid-cols-1 gap-1.5 pl-2">
                {toolAndGuideLinks.map((entry) => (
                  <Link
                    key={entry.href}
                    href={entry.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "py-1.5 text-xs font-semibold",
                      pathname === entry.href
                        ? "text-[#9A502B]"
                        : "text-[#293B46]"
                    )}
                  >
                    {entry.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-b border-[#172B3A]/10 py-3">
              <p className="mb-2 font-mono text-[10px] font-bold tracking-[0.14em] text-[#924B27] uppercase">
                Global Practice
              </p>
              <div className="grid grid-cols-2 gap-1.5 pl-2">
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
