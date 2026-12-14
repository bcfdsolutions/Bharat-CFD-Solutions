import type { Metadata } from "next";
import BreadcrumbSchema from "@/app/components/BreadcrumbSchema";
import HomeFooter from "@/app/components/home/HomeFooter";
import HomeHeader from "@/app/components/home/HomeHeader";
import BackToTopButton from "@/app/components/ui/BackToTopButton";
import TsquaredSimulator from "@/app/components/tools/TsquaredSimulator";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

export const metadata: Metadata = {
  title: "T-Squared Fire Growth Calculator & FDS RAMP_Q | Bharat CFD",
  description:
    "Interactive T-squared fire growth simulator (Q = alpha t^2). Visualize Slow, Medium, Fast & Ultrafast HRR curves, compute HRRPUA, and export FDS RAMP_Q.",
  keywords: [
    "t-squared fire growth calculator",
    "FDS RAMP_Q generator",
    "heat release rate calculator",
    "HRRPUA calculator",
    "NFPA 92 t-squared fire",
    "design fire curve FDS",
    "fire growth rate simulator",
    "Bharat CFD Solutions",
  ],
  alternates: {
    canonical: "/t-squared-fire-growth-calculator",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "BHARAT CFD Solutions",
    url: "/t-squared-fire-growth-calculator",
    title: "T-Squared Fire Growth Calculator & FDS RAMP_Q | Bharat CFD",
    description:
      "Interactive fire engineering simulator for t-squared heat release rate curves, flame development visualization, HRRPUA calculation, and NIST FDS RAMP_Q exports.",
    images: [
      {
        url: "/images/combined_4MW_medium_fire_optimised_1800.png",
        width: 1800,
        height: 1012,
        alt: "T-squared fire growth curve and FDS heat release rate simulation tool by Bharat CFD Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "T-Squared Fire Growth Calculator & FDS RAMP_Q | Bharat CFD",
    description:
      "Visualize Slow, Medium, Fast & Ultrafast t-squared design fire curves and export NIST FDS RAMP_Q, CSV & PNG charts.",
    images: ["/images/combined_4MW_medium_fire_optimised_1800.png"],
  },
};

export default function TsquaredCalculatorPage() {
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${siteUrl}/t-squared-fire-growth-calculator#app`,
    name: "T² Fire Growth Simulator & FDS RAMP_Q Generator",
    applicationCategory: "EngineeringApplication",
    operatingSystem: "Any (Web Browser)",
    url: `${siteUrl}/t-squared-fire-growth-calculator`,
    description:
      "Interactive engineering calculator for NFPA t-squared design fire growth curves Q(t) = alpha * t^2, HRRPUA sizing, CSV export, and NIST FDS RAMP_Q generation.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "BHARAT CFD Solutions",
    },
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          {
            name: "T² Fire Growth Simulator",
            path: "/t-squared-fire-growth-calculator",
          },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <HomeHeader />
      <main id="main-content">
        <TsquaredSimulator />
      </main>
      <HomeFooter />
      <BackToTopButton />
    </>
  );
}
