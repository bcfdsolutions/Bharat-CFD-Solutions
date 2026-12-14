"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import type { BlogPost } from "@/app/blog/blogData";
import { cn } from "@/lib/utils";

export default function BlogIndexClient({ posts }: { posts: BlogPost[] }) {
  const categories = ["All Topics", ...posts.map((p) => p.category)];
  const [selectedCategory, setSelectedCategory] = useState("All Topics");

  const filteredPosts =
    selectedCategory === "All Topics"
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      {/* Filter Bar */}
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#172B3A]/12 pb-6 md:flex-row md:items-center">
        <div
          role="tablist"
          aria-label="Filter technical blog guides by specialty"
          className="flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "border px-3.5 py-2 font-mono text-[11px] font-bold tracking-[0.1em] uppercase transition-colors",
                  active
                    ? "border-[#172B3A] bg-[#172B3A] text-white"
                    : "border-[#172B3A]/15 bg-white text-[#293B46] hover:border-[#B66A42] hover:text-[#9A502B]"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#475A66]">
          <MapPin className="h-3.5 w-3.5 text-[#A25832]" aria-hidden="true" />
          Serving National (India) &amp; International Projects — Middle East, UK, Europe &amp; North America
        </span>
      </div>

      {/* Article Cards Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="group flex flex-col border border-[#172B3A]/12 bg-white transition-colors hover:border-[#B66A42]"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="relative block aspect-[16/9] w-full overflow-hidden bg-[#142636]"
            >
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 border border-white/20 bg-[#142636]/90 px-3 py-1 font-mono text-[10.5px] font-bold tracking-[0.14em] text-[#E39C74] uppercase">
                Guide {post.articleNumber} · {post.category}
              </span>
            </Link>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="mb-3 flex flex-wrap items-center gap-4 font-mono text-[11px] text-[#475A66]">
                <span>{post.publishedDisplay}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#A25832]" aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="font-display text-xl font-bold leading-snug text-[#172B3A] sm:text-2xl">
                <Link
                  href={`/blog/${post.slug}`}
                  className="transition-colors hover:text-[#9A502B]"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-[#364957]">
                {post.excerpt}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {post.standards.map((std) => (
                  <span
                    key={std}
                    className="border border-[#172B3A]/12 bg-[#F5F4F0] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#172B3A]"
                  >
                    {std}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#172B3A]/10 pt-5">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#9A502B] transition-colors hover:text-[#172B3A]"
                >
                  Read Full Technical Guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href={post.relatedCaseStudy.href}
                  className="font-mono text-[11px] font-semibold text-[#475A66] underline decoration-[#172B3A]/25 underline-offset-4 transition-colors hover:text-[#172B3A]"
                >
                  View Case Study
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
