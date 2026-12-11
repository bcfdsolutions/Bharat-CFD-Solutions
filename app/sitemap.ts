import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/case-studies", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    {
      path: "/atrium_case_study",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/warehouse-smoke-ventilation",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/smoke-management-assessment-elevated-metro-station-fds",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/underground-carpark-fire-simulation",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/privacy-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    {
      path: "/term-condition",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
  ];

  const lastModified = new Date("2026-12-11T00:00:00.000Z");

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
