import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Compass,
  Globe2,
  Layers,
  MessageSquare,
  PhoneCall,
} from "lucide-react";
import BreadcrumbSchema from "@/app/components/BreadcrumbSchema";
import BlogFaqAccordion from "@/app/components/blog/BlogFaqAccordion";
import HomeHeader from "@/app/components/home/HomeHeader";
import HomeFooter from "@/app/components/home/HomeFooter";
import { buttonClasses } from "@/app/components/ui/button";
import { regionalMarkets, type RegionalMarketSpec } from "./regionsData";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

export default function RegionalLandingLayout({
  market,
}: {
  market: RegionalMarketSpec;
}) {
  const canonicalPath = `/${market.slug}`;
  const otherRegions = regionalMarkets.filter((m) => m.slug !== market.slug);

  const regionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}${canonicalPath}#service`,
    name: `BHARAT CFD Solutions — ${market.regionLabel}`,
    url: `${siteUrl}${canonicalPath}`,
    image: `${siteUrl}${market.heroImage}`,
    telephone: "+91 9122540666",
    email: "info@bharatcfdsolution.com",
    areaServed: market.areaServedSchema.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    knowsAbout: market.standards,
    parentOrganization: {
      "@id": `${siteUrl}/#organization`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: market.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: market.shortTitle, path: canonicalPath },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(regionalServiceSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <HomeHeader />

      <main id="main-content" className="bg-[#F5F4F0] text-[#172B3A]">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-white/10 bg-[#132535] text-white">
          <Image
            src={market.heroImage}
            alt={market.heroAlt}
            fill
            priority
            fetchPriority="high"
            quality={84}
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C1822]/95 via-[#132535]/88 to-[#132535]/70"
          />

          <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-22">
            <nav
              aria-label="Breadcrumb"
              className="mb-7 flex items-center gap-2 font-mono text-xs text-[#CBD5DD]"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-[#E39C74]" aria-hidden="true" />
              <span className="text-[#E39C74]">{market.shortTitle}</span>
            </nav>

            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#E39C74]" aria-hidden="true" />
                <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#E39C74] uppercase">
                  {market.heroEyebrow}
                </p>
              </div>

              <h1 className="mt-5 font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl">
                {market.h1Main}{" "}
                <span className="text-[#E39C74]">{market.h1Highlight}</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E2E9EE] sm:text-[17px]">
                {market.heroSummary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact#contact-form"
                  className={buttonClasses({ variant: "copper", size: "lg" })}
                >
                  Discuss {market.regionLabel} Project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/case-studies"
                  className={buttonClasses({
                    variant: "outline-light",
                    size: "lg",
                    className: "bg-[#0F1F2B]/65",
                  })}
                >
                  Inspect Case Studies
                </Link>
              </div>
            </div>
          </div>

          {/* Telemetry Bar */}
          <div className="relative z-10 border-t border-white/12 bg-[#0F1F2B]/88">
            <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-5 py-4 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x lg:px-10">
              {market.metricsStrip.map((item) => (
                <div key={item.label} className="py-2.5 sm:px-5 lg:first:pl-0">
                  <p className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#E39C74] uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Scope + Codes */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-22">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#924B27]" aria-hidden="true" />
                <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                  Regional Authority Alignment
                </p>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#172B3A] sm:text-4xl">
                {market.introHeading}
              </h2>
              <div className="mt-5 space-y-4 text-[15.5px] leading-[1.78] text-[#364957]">
                {market.introParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {market.deliverables.map((item) => (
                  <div
                    key={item.title}
                    className="border border-[#172B3A]/12 border-t-2 border-t-[#A25832] bg-white p-5"
                  >
                    <h3 className="font-display text-base font-bold text-[#172B3A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475A66]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              {/* Codes & Sectors Box */}
              <div className="border border-[#172B3A]/14 bg-white p-6">
                <div className="flex items-center gap-2 text-[#172B3A]">
                  <Compass className="h-4 w-4 text-[#A25832]" aria-hidden="true" />
                  <h3 className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase">
                    Standards &amp; Reference Codes
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {market.standards.map((std) => (
                    <span
                      key={std}
                      className="border border-[#172B3A]/15 bg-[#F5F4F0] px-3 py-1.5 font-mono text-xs font-semibold text-[#172B3A]"
                    >
                      {std}
                    </span>
                  ))}
                </div>

                <h3 className="mt-6 font-mono text-[11px] font-bold tracking-[0.14em] text-[#475A66] uppercase">
                  Key Building Typologies Supported
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#293B46]">
                  {market.sectors.map((sec) => (
                    <li key={sec} className="flex items-center gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#A25832]"
                        aria-hidden="true"
                      />
                      <span>{sec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related Technical Guides */}
              <div className="border border-[#172B3A]/14 bg-white p-6">
                <div className="flex items-center gap-2 text-[#172B3A]">
                  <Layers className="h-4 w-4 text-[#A25832]" aria-hidden="true" />
                  <h3 className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase">
                    Relevant Engineering Guides
                  </h3>
                </div>
                <div className="mt-4 space-y-3">
                  {market.relatedGuides.map((g) => (
                    <Link
                      key={g.href}
                      href={g.href}
                      className="group flex items-center justify-between gap-3 border border-[#172B3A]/10 bg-[#FAF9F6] p-3.5 transition-colors hover:border-[#B66A42]"
                    >
                      <div>
                        <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#924B27] uppercase">
                          {g.tag}
                        </span>
                        <p className="mt-0.5 text-sm font-semibold text-[#172B3A] group-hover:text-[#924B27]">
                          {g.title}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#924B27]" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Direct Consultation CTA */}
              <div className="bg-[#142636] p-6 text-white">
                <span className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#E39C74] uppercase">
                  Direct Engineering Coordination
                </span>
                <h3 className="mt-2 font-display text-xl font-bold">
                  Request a Proposal or Online Technical Call
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD7E1]">
                  Send CAD/BIM drawings and design basis via our form or book an
                  online review session across your local time zone.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/contact#contact-form"
                    className={buttonClasses({
                      variant: "copper",
                      size: "md",
                      className: "w-full justify-between",
                    })}
                  >
                    Schedule Consultation / Send CAD
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href="tel:+919122540666"
                      className="inline-flex items-center justify-center gap-1.5 border border-white/25 px-3 py-2.5 text-xs font-semibold text-white hover:border-[#E39C74]"
                    >
                      <PhoneCall className="h-3.5 w-3.5 text-[#E39C74]" aria-hidden="true" />
                      Call Desk
                    </a>
                    <a
                      href="https://wa.me/919122540666"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 border border-white/25 px-3 py-2.5 text-xs font-semibold text-white hover:border-[#E39C74]"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-[#E39C74]" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Regional FAQ */}
        <section className="border-t border-[#172B3A]/12 bg-white py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#924B27] uppercase">
                  — Regional Questions
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#172B3A]">
                  {market.regionLabel} Submission &amp; Coordination FAQ
                </h2>
              </div>
              <div className="lg:col-span-8">
                <BlogFaqAccordion faqs={market.faqs} />
              </div>
            </div>
          </div>
        </section>

        {/* Global Coverage Cross-Links */}
        <section className="border-t border-[#172B3A]/12 bg-[#ECEAE3] py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex items-center gap-2 text-[#924B27]">
              <Globe2 className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase">
                Other Global Markets Served
              </span>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {otherRegions.map((reg) => (
                <Link
                  key={reg.slug}
                  href={`/${reg.slug}`}
                  className="group border border-[#172B3A]/12 bg-white p-5 transition-colors hover:border-[#B66A42]"
                >
                  <span className="font-mono text-[10.5px] font-bold tracking-[0.12em] text-[#924B27] uppercase">
                    {reg.shortTitle}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#172B3A] group-hover:text-[#924B27]">
                    {reg.h1Main} {reg.h1Highlight}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#172B3A] uppercase">
                    Explore Region
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <HomeFooter />
    </>
  );
}
