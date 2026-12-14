import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  FileCheck2,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import BreadcrumbSchema from "@/app/components/BreadcrumbSchema";
import HomeHeader from "@/app/components/home/HomeHeader";
import HomeFooter from "@/app/components/home/HomeFooter";
import BackToTopButton from "@/app/components/ui/BackToTopButton";
import BlogFaqAccordion from "@/app/components/blog/BlogFaqAccordion";
import { blogPosts, type BlogPost } from "@/app/blog/blogData";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

export default function BlogArticleLayout({ post }: { post: BlogPost }) {
  const canonicalPath = `/blog/${post.slug}`;
  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${siteUrl}${canonicalPath}#article`,
    headline: post.title,
    description: post.metaDescription,
    url: `${siteUrl}${canonicalPath}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteUrl}${canonicalPath}`,
    },
    image: `${siteUrl}${post.image}`,
    datePublished: `${post.publishedDate}T00:00:00+05:30`,
    dateModified: `${post.publishedDate}T00:00:00+05:30`,
    author: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "BHARAT CFD Solutions",
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "BHARAT CFD Solutions",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/logo.png`,
      },
    },
    about: {
      "@type": "Thing",
      name: post.category,
    },
    spatialCoverage: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United States" },
    ],
    inLanguage: "en-IN",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.category, path: canonicalPath },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <HomeHeader />

      <main id="main-content" className="bg-[#F5F4F0] text-[#172B3A]">
        {/* Editorial Hero */}
        <section className="relative overflow-hidden border-b border-white/10 bg-[#142636] text-white">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0E1B26]/95 via-[#142636]/90 to-[#142636]/75"
          />

          <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-[#B3C3D0]"
            >
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog" className="transition-colors hover:text-white">
                Blog &amp; Insights
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#E39C74]">{post.category}</span>
            </nav>

            <div className="max-w-4xl">
              <div className="mb-4 flex flex-wrap items-center gap-4 font-mono text-[11px] font-bold tracking-[0.18em] text-[#E39C74] uppercase">
                <span>Technical Guide {post.articleNumber}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#CBD7E1]">
                  <MapPin className="h-3.5 w-3.5 text-[#E39C74]" aria-hidden="true" />
                  National &amp; International Engineering Series
                </span>
              </div>

              <h1 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
                {post.title}
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#D7E1EA] sm:text-[17px]">
                {post.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-white/15 pt-5 text-xs text-[#CBD7E1]">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#E39C74]" aria-hidden="true" />
                  {post.publishedDisplay}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#E39C74]" aria-hidden="true" />
                  {post.readTime}
                </span>
                <span className="inline-flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#E39C74]" aria-hidden="true" />
                  {post.author}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Reading Layout */}
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Editorial Article Column */}
            <article className="space-y-10 border border-[#172B3A]/12 bg-white p-6 sm:p-10 lg:col-span-8">
              {/* Featured Inline Simulation / Architectural Visual */}
              <figure className="overflow-hidden border border-[#172B3A]/12 bg-[#142636]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 800px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t border-white/10 bg-[#142636] px-4 py-3 font-mono text-[11px] leading-relaxed text-[#CBD7E1]">
                  FIG {post.articleNumber} — {post.imageAlt}
                </figcaption>
              </figure>

              {/* Sections */}
              {post.sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={
                    idx > 0 ? "border-t border-[#172B3A]/10 pt-9" : ""
                  }
                >
                  <span className="mb-2 block font-mono text-[11px] font-bold tracking-[0.18em] text-[#9A502B] uppercase">
                    — {section.eyebrow}
                  </span>
                  <h2 className="font-display text-2xl font-bold leading-snug tracking-tight text-[#172B3A] sm:text-[1.75rem]">
                    {section.heading}
                  </h2>

                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((p) => (
                      <p
                        key={p}
                        className="text-[15.5px] leading-[1.78] text-[#364957]"
                      >
                        {p}
                      </p>
                    ))}
                  </div>

                  {section.bullets && (
                    <ul className="mt-5 space-y-2.5">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 border border-[#172B3A]/10 border-l-[3px] border-l-[#B66A42] bg-[#FAF9F6] px-4 py-3 text-[14.5px] leading-relaxed text-[#293B46]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B66A42]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="mt-6 overflow-x-auto border border-[#172B3A]/12">
                      <table className="w-full border-collapse text-left text-[13.5px]">
                        <caption className="border-b border-[#172B3A]/12 bg-[#FAF9F6] px-4 py-3 text-left font-mono text-[11px] font-bold tracking-[0.12em] text-[#172B3A] uppercase">
                          {section.table.caption}
                        </caption>
                        <thead className="bg-[#172B3A] text-white">
                          <tr>
                            {section.table.headers.map((header) => (
                              <th
                                key={header}
                                className="px-4 py-3 font-mono text-[11px] font-bold tracking-[0.08em] uppercase"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={row[0]}
                              className={
                                rIdx % 2 === 1
                                  ? "border-t border-[#172B3A]/10 bg-[#FAF9F6]"
                                  : "border-t border-[#172B3A]/10 bg-white"
                              }
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cell}
                                  className={
                                    cIdx === 0
                                      ? "px-4 py-3.5 font-semibold text-[#172B3A] align-top"
                                      : "px-4 py-3.5 leading-relaxed text-[#364957] align-top"
                                  }
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.callout && (
                    <aside className="mt-6 border border-[#172B3A]/12 border-l-[3px] border-l-[#172B3A] bg-[#F5F4F0] p-5">
                      <p className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#9A502B] uppercase">
                        {section.callout.title}
                      </p>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#293B46]">
                        {section.callout.body}
                      </p>
                    </aside>
                  )}
                </section>
              ))}

              {/* FAQ Section matching FAQPage Schema */}
              <section
                id="engineering-faqs"
                className="border-t border-[#172B3A]/10 pt-9"
              >
                <span className="mb-2 block font-mono text-[11px] font-bold tracking-[0.18em] text-[#9A502B] uppercase">
                  — Frequently Asked Engineering Questions
                </span>
                <h2 className="mb-5 font-display text-2xl font-bold tracking-tight text-[#172B3A]">
                  Key Takeaways &amp; Project Compliance Q&amp;A
                </h2>
                <BlogFaqAccordion faqs={post.faqs} />
              </section>
            </article>

            {/* Sticky Technical Sidebar */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
              {/* Article Navigation */}
              <div className="border border-[#172B3A]/12 bg-white">
                <div className="bg-[#142636] px-5 py-4 text-white">
                  <h2 className="font-display text-sm font-bold tracking-wide uppercase">
                    In This Guide
                  </h2>
                </div>
                <nav aria-label="Article sections" className="divide-y divide-[#172B3A]/10">
                  {post.sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="flex items-center justify-between gap-3 px-5 py-3 text-[13px] font-medium text-[#293B46] transition-colors hover:bg-[#FAF9F6] hover:text-[#9A502B]"
                    >
                      <span>{s.heading}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#B66A42]" aria-hidden="true" />
                    </a>
                  ))}
                  <a
                    href="#engineering-faqs"
                    className="flex items-center justify-between gap-3 px-5 py-3 text-[13px] font-medium text-[#293B46] transition-colors hover:bg-[#FAF9F6] hover:text-[#9A502B]"
                  >
                    <span>Compliance Q&amp;A</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#B66A42]" aria-hidden="true" />
                  </a>
                </nav>
              </div>

              {/* Standards & Sectors */}
              <div className="border border-[#172B3A]/12 bg-white p-5">
                <div className="flex items-center gap-2 text-[#172B3A]">
                  <ShieldCheck className="h-4 w-4 text-[#A25832]" aria-hidden="true" />
                  <h2 className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase">
                    Referenced Codes &amp; Tools
                  </h2>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {post.standards.map((std) => (
                    <span
                      key={std}
                      className="border border-[#172B3A]/15 bg-[#F5F4F0] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#172B3A]"
                    >
                      {std}
                    </span>
                  ))}
                </div>

                <h3 className="mt-5 font-mono text-[11px] font-bold tracking-[0.14em] text-[#475A66] uppercase">
                  Sectors &amp; Typologies
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-[13px] text-[#364957]">
                  {post.targetSectors.map((sector) => (
                    <li key={sector} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 bg-[#B66A42]"
                      />
                      {sector}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Linked Verified Case Study */}
              <div className="border border-[#172B3A]/12 bg-white p-5">
                <div className="flex items-center gap-2 text-[#9A502B]">
                  <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase">
                    Related Project Proof
                  </span>
                </div>
                <h2 className="mt-2.5 font-display text-base font-bold leading-snug text-[#172B3A]">
                  {post.relatedCaseStudy.title}
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-[#475A66]">
                  {post.relatedCaseStudy.subtitle}
                </p>
                <Link
                  href={post.relatedCaseStudy.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#9A502B] transition-colors hover:text-[#172B3A]"
                >
                  Inspect Full Case Study
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              {/* Global & India Consultation CTA */}
              <div className="bg-[#142636] p-6 text-white">
                <span className="font-mono text-[11px] font-bold tracking-[0.16em] text-[#E39C74] uppercase">
                  National &amp; International Advisory
                </span>
                <h2 className="mt-2 font-display text-xl font-bold leading-snug">
                  Need Authority-Ready CFD Simulation Support?
                </h2>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#CBD7E1]">
                  Share your CAD/BIM plans with our Bengaluru team for NBC Part
                  4, UAE Fire Code, SBC 801, BS 7974, NFPA, or ASHRAE studies.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-between bg-[#B66A42] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E5935]"
                  >
                    Request a Consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="tel:+919122540666"
                    className="inline-flex items-center justify-center gap-2 border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#E39C74] hover:text-[#E39C74]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    +91 9122540666
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Related Blog Guides Strip */}
        <section className="border-t border-[#172B3A]/12 bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#9A502B] uppercase">
                  — Continue Reading
                </span>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#172B3A]">
                  More CFD Engineering Guides
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#172B3A] transition-colors hover:text-[#9A502B]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to All Articles
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {otherPosts.map((other) => (
                <Link
                  key={other.slug}
                  href={`/blog/${other.slug}`}
                  className="group flex flex-col border border-[#172B3A]/12 bg-[#F5F4F0] transition-colors hover:border-[#B66A42]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#142636]">
                    <Image
                      src={other.image}
                      alt={other.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#9A502B] uppercase">
                      Guide {other.articleNumber} · {other.category}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#172B3A] group-hover:text-[#9A502B]">
                      {other.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-[13.5px] leading-relaxed text-[#475A66]">
                      {other.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#172B3A] uppercase group-hover:text-[#9A502B]">
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
