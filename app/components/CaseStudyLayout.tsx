import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  ClipboardList,
  Layers,
  MessageSquare,
  PhoneCall,
} from "lucide-react";
import type { ProjectSpecRow } from "@/types";
import { buttonClasses } from "@/app/components/ui/button";
import HomeHeader from "./home/HomeHeader";
import HomeFooter from "./home/HomeFooter";
import BackToTopButton from "@/app/components/ui/BackToTopButton";
import BreadcrumbSchema from "./BreadcrumbSchema";
import { caseStudiesList } from "./case-studies/caseStudiesData";

interface CaseStudyLayoutProps {
  breadcrumbTitle: string;
  canonicalPath?: string;
  heroImageSrc?: string;
  heroImageAlt?: string;
  caseNumber?: string;
  titleMain: string;
  titleHighlight: string;
  metaPills: string[];
  projectDetails: ProjectSpecRow[];
  servicesUsed: string[];
  ctaTitle: string;
  ctaDescription: string;
  children: ReactNode;
}

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

export default function CaseStudyLayout({
  breadcrumbTitle,
  canonicalPath,
  heroImageSrc = "/images/case-studies-hero-backdrop.jpg",
  heroImageAlt = "Architectural CFD simulation case study cover visual by Bharat CFD Solutions",
  caseNumber,
  titleMain,
  titleHighlight,
  metaPills,
  projectDetails,
  servicesUsed,
  ctaTitle,
  ctaDescription,
  children,
}: CaseStudyLayoutProps) {
  const matchedCase = caseStudiesList.find((c) => c.href === canonicalPath);
  const resolvedHeroSrc = matchedCase?.archImage || heroImageSrc;
  const resolvedHeroAlt = matchedCase?.archAlt || heroImageAlt;
  const resolvedNumber = caseNumber || matchedCase?.number;
  const relatedStudies = caseStudiesList
    .filter((c) => c.href !== canonicalPath)
    .slice(0, 3);

  const articleSchema = canonicalPath
    ? {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: `${titleMain} ${titleHighlight}`,
        description: matchedCase?.summary || ctaDescription,
        image: `${siteUrl}${resolvedHeroSrc}`,
        url: `${siteUrl}${canonicalPath}`,
        author: {
          "@id": `${siteUrl}/#organization`,
        },
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${siteUrl}${canonicalPath}`,
        },
        inLanguage: "en-IN",
      }
    : null;

  return (
    <>
      {canonicalPath && (
        <BreadcrumbSchema
          items={[
            { name: "Home", path: "/" },
            { name: "Case Studies", path: "/case-studies" },
            { name: breadcrumbTitle, path: canonicalPath },
          ]}
        />
      )}
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      )}

      <HomeHeader />

      <main id="main-content">
        {/* ====== ARCHITECTURAL CASE STUDY HERO ====== */}
        <section
          aria-labelledby="case-study-hero-heading"
          className="relative flex min-h-[460px] flex-col justify-between overflow-hidden bg-[#132535] text-white lg:min-h-[540px]"
        >
          <Image
            src={resolvedHeroSrc}
            alt={resolvedHeroAlt}
            fill
            priority
            fetchPriority="high"
            quality={84}
            sizes="100vw"
            className="object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,23,34,0.93)_0%,rgba(13,26,38,0.82)_46%,rgba(13,26,38,0.42)_74%,rgba(13,26,38,0.18)_100%)] max-sm:bg-[linear-gradient(180deg,rgba(11,23,34,0.9)_0%,rgba(13,26,38,0.78)_68%,rgba(13,26,38,0.55)_100%)]"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-5 pb-12 pt-8 sm:px-8 sm:pt-10 lg:px-10 lg:pb-14 lg:pt-12">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-[#CBD5DD]"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#E39C74]" aria-hidden="true" />
              <Link
                href="/case-studies"
                className="transition-colors hover:text-white"
              >
                Case Studies
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#E39C74]" aria-hidden="true" />
              <span className="font-semibold text-[#E39C74]" aria-current="page">
                {breadcrumbTitle}
              </span>
            </nav>

            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#E39C74]" aria-hidden="true" />
                <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#E39C74] uppercase [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">
                  {resolvedNumber
                    ? `Technical Case Study ${resolvedNumber}`
                    : "Technical Case Study"}
                </p>
              </div>

              <h1
                id="case-study-hero-heading"
                className="mt-5 text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-white [text-shadow:0_2px_18px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[3.25rem]"
              >
                {titleMain}{" "}
                <span className="block text-[#E39C74]">{titleHighlight}</span>
              </h1>

              {/* Specification Meta Pills */}
              <div className="mt-7 flex flex-wrap gap-2">
                {metaPills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-2 border border-white/20 bg-[#0F1F2B]/75 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#F1F5F8] backdrop-blur-xs"
                  >
                    <span className="h-1.5 w-1.5 bg-[#E39C74]" aria-hidden="true" />
                    {pill}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#case-report-body"
                  className={buttonClasses({ variant: "copper", size: "md" })}
                >
                  Read Full Engineering Study
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className={buttonClasses({
                    variant: "outline-light",
                    size: "md",
                    className: "bg-[#0F1F2B]/65 backdrop-blur-xs",
                  })}
                >
                  Discuss Similar Project
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ====== EDITORIAL CASE STUDY REPORT + TECHNICAL SIDEBAR ====== */}
        <section
          id="case-report-body"
          className="scroll-mt-20 border-b border-[#172B3A]/10 bg-[#F6F5F1] py-14 lg:py-20"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
            {/* Left Column: Readable Technical Case Report & Visual Workbenches */}
            <div className="bcfd-case-prose space-y-8 lg:col-span-8">
              {children}
            </div>

            {/* Right Sticky Sidebar: Specs, Applied Services & Consultation CTA */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
              {/* Card 1: Project Details */}
              <div className="border border-[#172B3A]/14 bg-white shadow-[0_10px_30px_rgba(23,43,58,0.04)]">
                <div className="flex items-center gap-3 border-b border-[#172B3A]/10 bg-[#142636] px-6 py-4 text-white">
                  <span className="flex h-8 w-8 items-center justify-center border border-[#E39C74]/40 bg-[#1D3549] text-[#E39C74]">
                    <ClipboardList className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold tracking-wide text-white">
                    Project Parameters
                  </h3>
                </div>

                <dl className="divide-y divide-[#172B3A]/10 px-6 py-2">
                  {projectDetails.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 py-3.5 text-sm"
                    >
                      <dt className="text-xs font-semibold tracking-[0.04em] text-[#475A66] uppercase">
                        {spec.label}
                      </dt>
                      <dd
                        className={
                          spec.variant === "bad"
                            ? "bg-rose-50 px-2.5 py-0.5 font-mono text-xs font-bold text-rose-800"
                            : spec.variant === "good"
                            ? "bg-emerald-50 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-800"
                            : "text-right font-semibold text-[#172B3A]"
                        }
                      >
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Card 2: Services Applied */}
              <div className="border border-[#172B3A]/14 bg-white shadow-[0_10px_30px_rgba(23,43,58,0.04)]">
                <div className="flex items-center gap-3 border-b border-[#172B3A]/10 px-6 py-4">
                  <span className="flex h-8 w-8 items-center justify-center border border-[#172B3A]/12 bg-[#FAF9F6] text-[#924B27]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold tracking-wide text-[#172B3A]">
                    Engineering Disciplines Applied
                  </h3>
                </div>

                <ul className="space-y-2.5 p-6">
                  {servicesUsed.map((service) => (
                    <li
                      key={service}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#293B46]"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-[#A25832]/12 text-[#924B27]">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {matchedCase?.relatedBlog && (
                <div className="border border-[#172B3A]/14 bg-white p-6 shadow-[0_10px_30px_rgba(23,43,58,0.04)]">
                  <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#9A502B] uppercase">
                    Related Technical Guide · {matchedCase.relatedBlog.category}
                  </p>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-[#172B3A]">
                    {matchedCase.relatedBlog.title}
                  </h3>
                  <Link
                    href={matchedCase.relatedBlog.href}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#9A502B] uppercase transition-colors hover:text-[#172B3A]"
                  >
                    Read Deep-Dive Guide
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              )}

              {/* Card 3: Consultation CTA */}
              <div className="border border-[#172B3A] border-t-2 border-t-[#E39C74] bg-[#142636] p-6 text-white shadow-[0_14px_34px_rgba(23,43,58,0.12)]">
                <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#E39C74] uppercase">
                  Engineering Advisory
                </p>
                <h3 className="mt-2.5 text-xl font-semibold leading-snug text-white">
                  {ctaTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5DD]">
                  {ctaDescription}
                </p>

                <div className="mt-6 flex flex-col gap-2.5">
                  <Link
                    href="/contact"
                    className={buttonClasses({
                      variant: "copper",
                      size: "md",
                      className: "w-full justify-between",
                    })}
                  >
                    Request a Consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="tel:+919122540666"
                    className={buttonClasses({
                      variant: "outline-light",
                      size: "md",
                      className: "w-full justify-center bg-[#0F1F2B]/55",
                    })}
                  >
                    <PhoneCall className="h-4 w-4 text-[#E39C74]" aria-hidden="true" />
                    Call +91 9122540666
                  </a>
                  <a
                    href="https://wa.me/919122540666"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-2 text-xs font-semibold text-[#CBD5DD] transition-colors hover:text-[#E39C74]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    Chat on WhatsApp ↗
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ====== CONTINUE EXPLORING OTHER CASE STUDIES ====== */}
        <section
          aria-labelledby="related-studies-heading"
          className="bg-white py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#172B3A]/12 pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#924B27] uppercase">
                  Continue Exploring
                </p>
                <h2
                  id="related-studies-heading"
                  className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#172B3A] sm:text-3xl"
                >
                  More CFD Simulation Studies
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#172B3A] uppercase transition-colors hover:text-[#924B27]"
              >
                All Case Studies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {relatedStudies.map((study) => (
                <Link
                  key={study.id}
                  href={study.href}
                  className="group flex flex-col justify-between border border-[#172B3A]/14 bg-[#FAF9F6] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#924B27]/55 hover:bg-white hover:shadow-[0_12px_28px_rgba(23,43,58,0.06)]"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#132535]">
                      <Image
                        src={study.archImage}
                        alt={study.archAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <p className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#924B27] uppercase">
                        Case Study {study.number} · {study.category}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-[#172B3A] transition-colors group-hover:text-[#924B27]">
                        {study.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#475A66]">
                        {study.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-[#172B3A]/10 px-5 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] text-[#172B3A] uppercase group-hover:text-[#924B27]">
                      Open Study
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <HomeFooter />
      <BackToTopButton />
    </>
  );
}
