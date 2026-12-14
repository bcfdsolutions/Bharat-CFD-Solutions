import type { MetadataRoute } from "next";
import { blogPosts } from "./blog/blogData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

  const staticRoutes = [
    {
      path: "",
      priority: 1.0,
      changeFrequency: "weekly" as const,
      lastModified: "2026-12-12T00:00:00.000Z",
    },
    {
      path: "/about",
      priority: 0.8,
      changeFrequency: "monthly" as const,
      lastModified: "2026-12-12T00:00:00.000Z",
    },
    {
      path: "/services",
      priority: 0.9,
      changeFrequency: "monthly" as const,
      lastModified: "2026-12-12T00:00:00.000Z",
    },
    {
      path: "/case-studies",
      priority: 0.9,
      changeFrequency: "weekly" as const,
      lastModified: "2026-12-12T00:00:00.000Z",
    },
    {
      path: "/t-squared-fire-growth-calculator",
      priority: 0.9,
      changeFrequency: "monthly" as const,
      lastModified: "2026-12-14T00:00:00.000Z",
    },
    {
      path: "/blog",
      priority: 0.9,
      changeFrequency: "weekly" as const,
      lastModified: "2026-12-14T00:00:00.000Z",
    },
    {
      path: "/cfd-consultancy-india",
      priority: 0.9,
      changeFrequency: "monthly" as const,
      lastModified: "2026-12-14T00:00:00.000Z",
    },
    {
      path: "/cfd-fire-engineering-middle-east",
      priority: 0.9,
      changeFrequency: "monthly" as const,
      lastModified: "2026-12-14T00:00:00.000Z",
    },
    {
      path: "/fire-smoke-cfd-uk-europe",
      priority: 0.9,
      changeFrequency: "monthly" as const,
      lastModified: "2026-12-14T00:00:00.000Z",
    },
    {
      path: "/nfpa-cfd-modeling-services",
      priority: 0.9,
      changeFrequency: "monthly" as const,
      lastModified: "2026-12-14T00:00:00.000Z",
    },
    {
      path: "/contact",
      priority: 0.8,
      changeFrequency: "monthly" as const,
      lastModified: "2026-12-12T00:00:00.000Z",
    },
    {
      path: "/atrium_case_study",
      priority: 0.8,
      changeFrequency: "monthly" as const,
      lastModified: "2026-12-12T00:00:00.000Z",
    },
    {
      path: "/warehouse-smoke-ventilation",
      priority: 0.8,
      changeFrequency: "monthly" as const,
      lastModified: "2026-12-12T00:00:00.000Z",
    },
    {
      path: "/smoke-management-assessment-elevated-metro-station-fds",
      priority: 0.8,
      changeFrequency: "monthly" as const,
      lastModified: "2026-12-12T00:00:00.000Z",
    },
    {
      path: "/underground-carpark-fire-simulation",
      priority: 0.8,
      changeFrequency: "monthly" as const,
      lastModified: "2026-12-12T00:00:00.000Z",
    },
    {
      path: "/privacy-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
      lastModified: "2026-01-01T00:00:00.000Z",
    },
    {
      path: "/term-condition",
      priority: 0.3,
      changeFrequency: "yearly" as const,
      lastModified: "2026-01-01T00:00:00.000Z",
    },
  ];

  const blogRoutes = blogPosts.map((post) => ({
    path: `/blog/${post.slug}`,
    priority: 0.85,
    changeFrequency: "monthly" as const,
    lastModified: `${post.publishedDate}T00:00:00.000Z`,
  }));

  return [...staticRoutes, ...blogRoutes].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
