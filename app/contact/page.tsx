import type { Metadata } from "next";
import BreadcrumbSchema from "../components/BreadcrumbSchema";
import HomeHeader from "../components/home/HomeHeader";
import HomeFooter from "../components/home/HomeFooter";
import ContactHero from "../components/contact/ContactHero";
import ContactWorkspace from "../components/contact/ContactWorkspace";
import ContactOnboarding from "../components/contact/ContactOnboarding";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

export const metadata: Metadata = {
  title: "Contact Bharat CFD Solutions | Request CFD Consultation",
  description:
    "Contact Bharat CFD Solutions in Bengaluru for CFD fire simulation, smoke ventilation, HVAC modelling, and performance-based engineering. Call +91 9122540666.",
  keywords: [
    "Contact Bharat CFD Solutions",
    "Request CFD Engineering Quote India",
    "Fire Simulation Consultation Bengaluru",
    "HVAC CFD Consultancy India Contact",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/contact",
    siteName: "BHARAT CFD Solutions",
    title: "Contact Us | Bharat CFD Solutions — Request CFD Engineering Consultation",
    description:
      "Speak with our fire engineering and CFD simulation specialists in Bengaluru. Call +91 9122540666 or email info@bharatcfdsolution.com.",
    images: [
      {
        url: "/images/contact-hero-studio.jpg",
        width: 1344,
        height: 756,
        alt: "Contact Bharat CFD Solutions studio in Bengaluru for CFD engineering consultation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Bharat CFD Solutions | Request CFD Consultation",
    description:
      "Discuss your fire engineering, smoke control, or HVAC CFD simulation requirements with our team.",
    images: ["/images/contact-hero-studio.jpg"],
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteUrl}/contact#webpage`,
    name: "Contact Us | Bharat CFD Solutions — Request CFD Engineering Consultation",
    url: `${siteUrl}/contact`,
    description:
      "Contact Bharat CFD Solutions in Bengaluru for CFD fire simulation, smoke ventilation, HVAC modelling, and performance-based engineering.",
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    about: {
      "@id": `${siteUrl}/#organization`,
    },
    mainEntity: {
      "@id": `${siteUrl}/#organization`,
    },
    inLanguage: "en-IN",
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <HomeHeader />
      <main id="main-content">
        <ContactHero />
        <ContactWorkspace />
        <ContactOnboarding />
      </main>
      <HomeFooter />
    </>
  );
}
