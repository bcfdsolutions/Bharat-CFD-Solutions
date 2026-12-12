import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Calendar } from "lucide-react";
import BreadcrumbSchema from "./BreadcrumbSchema";
import HomeHeader from "./home/HomeHeader";
import HomeFooter from "./home/HomeFooter";

interface LegalPageLayoutProps {
  titleMain: string;
  titleHighlight: string;
  subtitle: string;
  breadcrumbCurrent: string;
  canonicalPath?: string;
  lastUpdated: string;
  contactBoxTitle: string;
  children: ReactNode;
}

export default function LegalPageLayout({
  titleMain,
  titleHighlight,
  subtitle,
  breadcrumbCurrent,
  canonicalPath,
  lastUpdated,
  contactBoxTitle,
  children,
}: LegalPageLayoutProps) {
  return (
    <>
      {canonicalPath && (
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: breadcrumbCurrent, path: canonicalPath },
          ]}
        />
      )}
      <HomeHeader />

      <main id="main-content" className="bg-[#F5F4F0] text-[#172B3A]">
        {/* Editorial Navy Legal Header */}
        <section className="border-b border-white/10 bg-[#142636] text-white">
          <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-18">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 flex items-center gap-2 font-mono text-xs text-[#A3B5C4]"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#E39C74]">{breadcrumbCurrent}</span>
            </nav>

            <span className="mb-3 block font-mono text-[11px] font-bold tracking-[0.2em] text-[#E39C74] uppercase">
              Legal &amp; Governance
            </span>
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {titleMain}{" "}
              <span className="text-[#E39C74]">{titleHighlight}</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD7E1]">
              {subtitle}
            </p>
          </div>
        </section>

        {/* Document Body */}
        <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="border border-[#172B3A]/12 bg-white p-6 sm:p-10 lg:p-12">
            <div className="mb-8 inline-flex items-center gap-2 border border-[#172B3A]/15 bg-[#F5F4F0] px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-[0.12em] text-[#172B3A] uppercase">
              <Calendar className="h-3.5 w-3.5 text-[#A25832]" aria-hidden="true" />
              Last Updated: {lastUpdated}
            </div>

            <div className="bcfd-legal-prose">{children}</div>

            <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-[#172B3A]/12 bg-[#142636] p-6 text-white sm:flex-row sm:items-center sm:p-8">
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  {contactBoxTitle}
                </h2>
                <p className="mt-1 text-sm text-[#CBD7E1]">
                  Contact our engineering desk at info@bharatcfdsolution.com or
                  call +91 9122540666.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 bg-[#B66A42] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E5935]"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <HomeFooter />
    </>
  );
}
