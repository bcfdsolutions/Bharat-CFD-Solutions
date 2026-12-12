import type { Metadata } from "next";
import HomeHeader from "./components/home/HomeHeader";
import HomeHero from "./components/home/HomeHero";
import HomeAbout from "./components/home/HomeAbout";
import HomeServices from "./components/home/HomeServices";
import HomeCaseStudies from "./components/home/HomeCaseStudies";
import HomeWhyCfd from "./components/home/HomeWhyCfd";
import HomeMethodology from "./components/home/HomeMethodology";
import HomeContactCta from "./components/home/HomeContactCta";
import HomeFooter from "./components/home/HomeFooter";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

export const metadata: Metadata = {
  title: "CFD Analysis & Fire Engineering Consultancy India | Bharat CFD",
  description:
    "Bharat CFD Solutions offers Computational Fluid Dynamics services in India: CFD fire simulation, smoke ventilation, ASET & HVAC CFD analysis.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "BHARAT CFD Solutions",
    title: "CFD Analysis & Fire Engineering Consultancy India | Bharat CFD",
    description:
      "Advanced CFD simulation, Fire Dynamics Simulator (FDS) smoke propagation analysis, HVAC CFD modelling and performance-based fire engineering across India.",
    images: [
      {
        url: "/images/combined_4MW_medium_fire_optimised_1800.png",
        width: 3840,
        height: 2018,
        alt: "CFD fire and smoke simulation velocity contour by Bharat CFD Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CFD Analysis & Fire Engineering Consultancy India | Bharat CFD",
    description:
      "Computational fluid dynamics services, CFD fire simulation, smoke ventilation and HVAC CFD analysis in India.",
    images: ["/images/combined_4MW_medium_fire_optimised_1800.png"],
  },
};

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "BHARAT CFD Solutions",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/logo.png`,
          width: 648,
          height: 637,
        },
        email: "info@bharatcfdsolution.com",
        telephone: "+91 9122540666",
        sameAs: ["https://www.linkedin.com/company/bharat-cfd-solution/"],
        address: {
          "@type": "PostalAddress",
          streetAddress: "1701, Plumeria, 3/1, Rt Nagar, Richards Town",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          postalCode: "560005",
          addressCountry: "IN",
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        name: "BHARAT CFD Solutions",
        url: siteUrl,
        image: `${siteUrl}/images/combined_4MW_medium_fire_optimised_1800.png`,
        telephone: "+91 9122540666",
        email: "info@bharatcfdsolution.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "1701, Plumeria, 3/1, Rt Nagar, Richards Town",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          postalCode: "560005",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "Country", name: "India" },
          { "@type": "City", name: "Bengaluru" },
          { "@type": "City", name: "Mumbai" },
          { "@type": "City", name: "New Delhi" },
          { "@type": "City", name: "Gurugram" },
          { "@type": "City", name: "Noida" },
          { "@type": "City", name: "Hyderabad" },
          { "@type": "City", name: "Chennai" },
          { "@type": "City", name: "Pune" },
          { "@type": "City", name: "Ahmedabad" },
          { "@type": "City", name: "Kolkata" },
        ],
        knowsAbout: [
          "Computational Fluid Dynamics (CFD)",
          "Fire Dynamics Simulator (FDS)",
          "NBC 2016 Part 4 Fire and Life Safety",
          "NFPA 92 Smoke Control Systems",
          "NFPA 130 Fixed Guideway Transit Fire Safety",
          "ASHRAE 62.1 & ASHRAE 55 HVAC Ventilation",
          "ASET vs RSET Egress Tenability",
          "Basement Jet Fan Smoke Extraction",
        ],
        serviceType: [
          "Computational Fluid Dynamics Services",
          "CFD Analysis Services",
          "Fire Engineering Consultancy",
          "CFD Fire Simulation",
          "HVAC CFD Analysis",
          "Smoke Propagation Analysis",
          "Smoke Ventilation Analysis",
          "ASET Analysis",
          "Performance-Based Fire Engineering",
        ],
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "BHARAT CFD Solutions",
        url: siteUrl,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        name: "CFD Analysis & Fire Engineering Consultancy India | Bharat CFD",
        url: siteUrl,
        description:
          "Bharat CFD Solutions offers Computational Fluid Dynamics services in India: CFD fire simulation, smoke ventilation, ASET & HVAC CFD analysis.",
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
        about: {
          "@id": `${siteUrl}/#organization`,
        },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HomeHeader />
      <main id="main-content">
        <HomeHero />
        <HomeAbout />
        <HomeServices />
        <HomeCaseStudies />
        <HomeWhyCfd />
        <HomeMethodology />
        <HomeContactCta />
      </main>
      <HomeFooter />
    </>
  );
}
