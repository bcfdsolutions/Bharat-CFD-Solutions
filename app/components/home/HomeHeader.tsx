"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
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
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function HomeHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/case-studies") {
      return caseStudyPaths.has(pathname);
    }
    if (href === "/blog") {
      return pathname === "/blog" || pathname.startsWith("/blog/");
    }
    return pathname === href;
  };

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
          className="flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A25832]"
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={42}
            height={42}
            className="h-10 w-10 object-contain"
          />
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-extrabold tracking-[0.16em] text-[#172B3A]">
              BHARAT
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#475A66] uppercase">
              CFD Solutions
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-2 text-[13px] font-semibold tracking-[0.03em] transition-colors",
                  active
                    ? "text-[#172B3A] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#A25832]"
                    : "text-[#293B46] hover:text-[#9A502B]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <div className="h-6 w-px bg-[#172B3A]/15" aria-hidden="true" />
          <Link
            href="/contact"
            className={buttonClasses({ variant: "copper", size: "md" })}
          >
            Discuss Your Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
    </header>
  );
}
