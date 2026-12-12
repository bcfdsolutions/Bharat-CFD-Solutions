import type { Metadata } from "next";
import BreadcrumbSchema from "../components/BreadcrumbSchema";
import HomeHeader from "../components/home/HomeHeader";
import HomeFooter from "../components/home/HomeFooter";
import ServicesHero from "../components/services/ServicesHero";
import ServicesShowcase from "../components/services/ServicesShowcase";
import ServicesDeliverables from "../components/services/ServicesDeliverables";
import ServicesFaq, { servicesFaqs } from "../components/services/ServicesFaq";
import ServicesCta from "../components/services/ServicesCta";
import { engineeringServices } from "../components/services/servicesData";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

export const metadata: Metadata = {
  title: "CFD Simulation & Fire Engineering Services | Bharat CFD",
  description:
    "CFD services: HVAC ventilation analysis, fire CFD simulation, smoke propagation, safe egress assessment, radiant heat analysis, and performance-based design.",
  keywords: [
    "CFD Simulation Services India",
    "Fire Engineering Services",
    "HVAC CFD Analysis",
    "Smoke Propagation Simulation",
    "Safe Egress ASET Analysis",
    "Radiation Heat Flux CFD",
    "Performance-Based Fire Engineering",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/services",
    siteName: "BHARAT CFD Solutions",
    title: "CFD Simulation & Fire Engineering Services | Bharat CFD Solutions",
    description:
      "Comprehensive CFD services including HVAC ventilation modelling, FDS fire analysis, smoke propagation, egress assessment, and performance-based fire engineering.",
    images: [
      {
        url: "/images/services-hero-concourse.jpg",
        width: 1344,
        height: 756,
        alt: "Architectural CFD ventilation and engineering simulation services by Bharat CFD Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CFD Simulation & Fire Engineering Services | Bharat CFD Solutions",
    description:
      "Ventilation analysis, fire simulation, smoke propagation, safe egress, radiation heat analysis, and performance-based design in India.",
    images: ["/images/services-hero-concourse.jpg"],
  },
};

export default function ServicesPage() {
  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${siteUrl}/services#webpage`,
    name: "CFD Simulation & Fire Engineering Services | Bharat CFD Solutions",
    url: `${siteUrl}/services`,
    description:
      "CFD services: HVAC ventilation analysis, fire CFD simulation, smoke propagation, safe egress assessment, radiant heat analysis, and performance-based design.",
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    about: {
      "@id": `${siteUrl}/#organization`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: engineeringServices.map((svc, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Service",
          name: svc.title,
          description: svc.summary,
          provider: {
            "@id": `${siteUrl}/#organization`,
          },
        },
      })),
    },
    inLanguage: "en-IN",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: servicesFaqs.map((f) => ({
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
          { name: "Services", path: "/services" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomeHeader />
      <main id="main-content">
        <ServicesHero />
        <ServicesShowcase />
        <ServicesDeliverables />
        <ServicesFaq />
        <ServicesCta />
      </main>
      <HomeFooter />
    </>
  );
}
