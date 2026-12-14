import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BreadcrumbSchema from "@/app/components/BreadcrumbSchema";
import HomeHeader from "@/app/components/home/HomeHeader";
import HomeFooter from "@/app/components/home/HomeFooter";
import BlogIndexClient from "@/app/components/blog/BlogIndexClient";
import { blogPosts } from "@/app/blog/blogData";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

export const metadata: Metadata = {
  title: "CFD & Fire Engineering Blog | Global & India | Bharat CFD",
  description:
    "Technical CFD guides for India, Middle East, UK & global codes: NBC 2016, UAE Fire Code, SBC 801, NFPA, ASHRAE, ASET vs RSET, jet fans & EV safety.",
  keywords:
    "CFD engineering blog, NBC 2016 Part 4 CFD, UAE Fire Life Safety Code CFD, SBC 801 car park ventilation, ASET RSET FDS metro, EV fire smoke simulation CFD, HVAC CFD cleanroom data center",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/blog",
    siteName: "BHARAT CFD Solutions",
    title: "CFD & Fire Engineering Blog India | Bharat CFD Solutions",
    description:
      "Technical engineering articles covering NBC Part 4 compliance, FDS smoke simulation, ASET/RSET life safety, car park jet fans, and HVAC CFD across India.",
    images: [
      {
        url: "/images/services-detail-pbd-studio.jpg",
        width: 1152,
        height: 864,
        alt: "Bharat CFD Solutions pan-India fire safety and HVAC CFD technical knowledge center",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CFD & Fire Engineering Blog India | Bharat CFD Solutions",
    description:
      "Pan-India CFD simulation guides for architects, MEP consultants, and fire engineers.",
    images: ["/images/services-detail-pbd-studio.jpg"],
  },
};

export default function BlogIndexPage() {
  const blogCollectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteUrl}/blog#webpage`,
    name: "CFD & Fire Engineering Blog India | Bharat CFD Solutions",
    url: `${siteUrl}/blog`,
    description:
      "Technical guides for India on NBC 2016 Part 4 smoke control, ASET vs RSET FDS simulation, basement jet fans, and HVAC CFD analysis.",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#organization` },
    mainEntity: {
      "@type": "Blog",
      "@id": `${siteUrl}/blog#blog`,
      name: "Bharat CFD Solutions Technical Insights",
      publisher: { "@id": `${siteUrl}/#organization` },
      blogPost: blogPosts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: `${siteUrl}/blog/${post.slug}`,
        datePublished: `${post.publishedDate}T00:00:00+05:30`,
        image: `${siteUrl}${post.image}`,
        author: { "@id": `${siteUrl}/#organization` },
      })),
    },
    inLanguage: "en-IN",
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogCollectionSchema),
        }}
      />

      <HomeHeader />

      <main id="main-content" className="bg-[#F5F4F0] text-[#172B3A]">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-white/10 bg-[#142636] text-white">
          <Image
            src="/images/services-detail-pbd-studio.jpg"
            alt="CFD engineering studio workstation and performance-based fire engineering documentation across India"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0E1B26]/95 via-[#142636]/90 to-[#142636]/70"
          />

          <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-22">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 font-mono text-xs text-[#B3C3D0]"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#E39C74]">Blog &amp; Insights</span>
            </nav>

            <span className="mb-3 block font-mono text-[11px] font-bold tracking-[0.2em] text-[#E39C74] uppercase">
              — National &amp; International Engineering Knowledge Hub
            </span>
            <h1 className="max-w-4xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
              CFD, Fire Engineering &amp; HVAC{" "}
              <span className="text-[#E39C74]">Technical Insights</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D7E1EA] sm:text-lg">
              Deep-dive engineering articles written for architects, MEP
              consultants, developers, and fire authorities worldwide—covering
              NBC 2016 Part 4, NFPA 92/130, ASHRAE, UAE Fire &amp; Life Safety
              Code, SBC 801, BS 7974, and performance-based CFD verification.
            </p>
          </div>
        </section>

        {/* Interactive Articles Grid */}
        <BlogIndexClient posts={blogPosts} />

        {/* Global & India Coverage & Consultation Strip */}
        <section className="border-t border-[#172B3A]/12 bg-[#142636] py-14 text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-10">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#E39C74] uppercase">
                National &amp; International Project Support
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                Planning an Authority CFD or HVAC Simulation Study?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#CBD7E1] sm:text-base">
                Headquartered in Bengaluru, supporting commercial towers, metro
                stations, warehouses, cleanrooms, and data centers across India,
                the Middle East (UAE &amp; Saudi Arabia), UK, Europe, and North
                America.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#B66A42] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9E5935]"
              >
                Discuss Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#E39C74] hover:text-[#E39C74]"
              >
                Explore Case Studies
              </Link>
            </div>
          </div>
        </section>
      </main>

      <HomeFooter />
    </>
  );
}
