import type { Metadata } from "next";
import HomeHeader from "./components/home/HomeHeader";
import HomeHero from "./components/home/HomeHero";
import HomeAbout from "./components/home/HomeAbout";
import HomeServices from "./components/home/HomeServices";
import HomeCaseStudies from "./components/home/HomeCaseStudies";
import HomeWhyCfd from "./components/home/HomeWhyCfd";
import HomeMethodology from "./components/home/HomeMethodology";
import HomeFaq, { homeFaqs } from "./components/home/HomeFaq";
import HomeContactCta from "./components/home/HomeContactCta";
import HomeFooter from "./components/home/HomeFooter";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

export const metadata: Metadata = {
  title: "CFD Analysis & Fire Engineering Consultancy | Bharat CFD",
  description:
    "Bharat CFD Solutions delivers Computational Fluid Dynamics, FDS fire simulation, smoke control & HVAC CFD analysis globally across India, UAE, UK & US.",
  keywords: [
    "Computational Fluid Dynamics Services",
    "CFD Analysis Services",
    "Performance-Based Fire & HVAC CFD Consultancy",
    "CFD Fire Simulation",
    "HVAC CFD Analysis",
    "Smoke Propagation Analysis",
    "Fire Dynamics Simulator FDS",
    "UAE Fire Code SBC 801 CFD",
    "NFPA 92 BS 7974 NBC 2016 CFD",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "BHARAT CFD Solutions",
    title: "CFD Analysis & Fire Engineering Consultancy | Bharat CFD",
    description:
      "Headquartered in Bengaluru, delivering CFD simulation, FDS smoke propagation, HVAC modelling & fire engineering globally across India, Middle East, UK & North America.",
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
    title: "CFD Analysis & Fire Engineering Consultancy | Bharat CFD",
    description:
      "Computational fluid dynamics, FDS fire & smoke simulation, and HVAC CFD consultancy serving India, UAE, Saudi Arabia, UK, Europe & North America.",
    images: ["/images/combined_4MW_medium_fire_optimised_1800.png"],
  },
};

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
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
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "Saudi Arabia" },
          { "@type": "Country", name: "United Kingdom" },
          { "@type": "Country", name: "United States" },
          { "@type": "City", name: "Bengaluru" },
          { "@type": "City", name: "Mumbai" },
          { "@type": "City", name: "New Delhi" },
          { "@type": "City", name: "Dubai" },
          { "@type": "City", name: "Abu Dhabi" },
          { "@type": "City", name: "Riyadh" },
          { "@type": "City", name: "London" },
        ],
        knowsAbout: [
          "Computational Fluid Dynamics (CFD)",
          "Fire Dynamics Simulator (FDS)",
          "NBC 2016 Part 4 Fire and Life Safety",
          "UAE Fire and Life Safety Code of Practice",
          "Saudi Building Code (SBC 801)",
          "BS 7974 & BS 9999 Fire Engineering",
          "NFPA 92 Smoke Control Systems",
          "NFPA 130 Fixed Guideway Transit Fire Safety",
          "IBC (International Building Code)",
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
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "CFD & Fire Engineering Consultancy Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Ventilation Analysis (HVAC CFD)",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Fire Analysis (FDS Simulation)",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Smoke Propagation Modelling",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Safe Egress & Evacuation (ASET Assessment)",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Radiation Heat Analysis",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Performance-Based Fire & Smoke Design",
              },
            },
          ],
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9122540666",
          email: "info@bharatcfdsolution.com",
          contactType: "engineering consultation",
          areaServed: ["IN", "AE", "SA", "GB", "US"],
          availableLanguage: ["English", "Hindi"],
        },
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
        },
      },
      {
        "@type": "WebPage",
        "@id": `${siteUrl}/#webpage`,
        name: "CFD Analysis & Fire Engineering Consultancy | Bharat CFD",
        url: siteUrl,
        description:
          "Bharat CFD Solutions delivers Computational Fluid Dynamics, FDS fire simulation, smoke control & HVAC CFD analysis globally across India, UAE, UK & US.",
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
        about: {
          "@id": `${siteUrl}/#organization`,
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: homeFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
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
        <HomeFaq />
        <HomeContactCta />
      </main>
      <HomeFooter />
    </>
  );
}
