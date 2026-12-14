import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/index.php",
        destination: "/",
        permanent: true,
      },
      {
        source: "/about.php",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/services.php",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/case-studies.php",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/case-study.php",
        destination: "/case-studies",
        permanent: true,
      },
      {
        source: "/contact.php",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/privacy-policy.php",
        destination: "/privacy-policy",
        permanent: true,
      },
      {
        source: "/term-condition.php",
        destination: "/term-condition",
        permanent: true,
      },
      {
        source: "/atrium_case_study.php",
        destination: "/atrium_case_study",
        permanent: true,
      },
      {
        source: "/atrium_case_study.html",
        destination: "/atrium_case_study",
        permanent: true,
      },
      {
        source: "/warehouse-smoke-ventilation.php",
        destination: "/warehouse-smoke-ventilation",
        permanent: true,
      },
      {
        source: "/warehouse_smoke_ventilation.php",
        destination: "/warehouse-smoke-ventilation",
        permanent: true,
      },
      {
        source: "/smoke-management-assessment-elevated-metro-station-fds.php",
        destination: "/smoke-management-assessment-elevated-metro-station-fds",
        permanent: true,
      },
      {
        source: "/metro_station_case_study.php",
        destination: "/smoke-management-assessment-elevated-metro-station-fds",
        permanent: true,
      },
      {
        source: "/underground-carpark-fire-simulation.php",
        destination: "/underground-carpark-fire-simulation",
        permanent: true,
      },
      {
        source: "/underground_carpark_fire_simulation.php",
        destination: "/underground-carpark-fire-simulation",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
