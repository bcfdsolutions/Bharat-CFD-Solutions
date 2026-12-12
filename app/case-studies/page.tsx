import type { Metadata } from "next";
import BreadcrumbSchema from "../components/BreadcrumbSchema";
import HomeHeader from "../components/home/HomeHeader";
import HomeFooter from "../components/home/HomeFooter";
import CaseStudiesHero from "../components/case-studies/CaseStudiesHero";
import CaseStudiesExplorer from "../components/case-studies/CaseStudiesExplorer";
import CaseStudiesCompareCarousel from "../components/case-studies/CaseStudiesCompareCarousel";
import CaseStudiesCta from "../components/case-studies/CaseStudiesCta";
import { caseStudiesList } from "../components/case-studies/caseStudiesData";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

export const metadata: Metadata = {
  title: "CFD Fire & Smoke Simulation Case Studies | Bharat CFD",
  description:
    "FDS and CFD case studies: atrium smoke barriers, warehouse wind-driven ventilation, elevated metro station ASET assessment, and underground car park fire.",
  keywords: [
    "CFD Case Studies India",
    "Atrium Smoke Control CFD",
    "Warehouse Smoke Ventilation FDS",
    "Elevated Metro Station ASET Study",
    "Underground Car Park Fire Simulation",
  ],
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/case-studies",
    siteName: "BHARAT CFD Solutions",
    title: "CFD Fire & Smoke Simulation Case Studies | Bharat CFD Solutions",
    description:
      "Technical CFD and FDS case studies covering atrium smoke control, warehouse ventilation, metro station life safety, and underground car park jet fan systems.",
    images: [
      {
        url: "/images/case-studies-hero-backdrop.jpg",
        width: 1344,
        height: 756,
        alt: "Elevated metro station concourse architectural CFD smoke management case studies by Bharat CFD Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CFD Fire & Smoke Simulation Case Studies | Bharat CFD Solutions",
    description:
      "Real-world fire engineering, smoke management, and HVAC CFD case studies across commercial, industrial, and transit infrastructure.",
    images: ["/images/case-studies-hero-backdrop.jpg"],
  },
};

export default function CaseStudiesPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteUrl}/case-studies#webpage`,
    name: "CFD Fire & Smoke Simulation Case Studies | Bharat CFD Solutions",
    url: `${siteUrl}/case-studies`,
    description:
      "FDS and CFD case studies: atrium smoke barriers, warehouse wind-driven ventilation, elevated metro station ASET assessment, and underground car park fire.",
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    about: {
      "@id": `${siteUrl}/#organization`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: caseStudiesList.map((cs, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${siteUrl}${cs.href}`,
        name: `${cs.title}: ${cs.subtitle}`,
      })),
    },
    inLanguage: "en-IN",
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <HomeHeader />
      <main id="main-content">
        <CaseStudiesHero />
        <CaseStudiesExplorer />
        <CaseStudiesCompareCarousel />
        <CaseStudiesCta />
      </main>
      <HomeFooter />
    </>
  );
}
