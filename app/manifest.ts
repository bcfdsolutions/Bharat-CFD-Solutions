import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BHARAT CFD Solutions — CFD & Fire Engineering Consultancy",
    short_name: "Bharat CFD",
    description:
      "Computational Fluid Dynamics (CFD) services, FDS fire and smoke simulation, HVAC analysis, and performance-based engineering across India.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F4F0",
    theme_color: "#172B3A",
    lang: "en-IN",
    icons: [
      {
        src: "/images/favicon.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/images/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/images/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
