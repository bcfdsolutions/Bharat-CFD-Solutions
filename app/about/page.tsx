import type { Metadata } from "next";
import BreadcrumbSchema from "../components/BreadcrumbSchema";
import HomeHeader from "../components/home/HomeHeader";
import HomeFooter from "../components/home/HomeFooter";
import AboutHero from "../components/about/AboutHero";
import AboutPractice from "../components/about/AboutPractice";
import AboutValues from "../components/about/AboutValues";
import AboutWhyUs from "../components/about/AboutWhyUs";
import AboutLocation from "../components/about/AboutLocation";
import AboutCta from "../components/about/AboutCta";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

export const metadata: Metadata = {
  title: "About Bharat CFD Solutions | Fire & HVAC CFD Consultancy",
  description:
    "About Bharat CFD Solutions: Bengaluru engineering consultancy specializing in CFD simulation, fire engineering, smoke propagation, and HVAC studies.",
  keywords: [
    "About Bharat CFD Solutions",
    "CFD Consultancy Bengaluru",
    "Fire Engineering Consultants India",
    "HVAC Simulation Specialists India",
    "Performance-Based Fire Safety Consultancy",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/about",
    siteName: "BHARAT CFD Solutions",
    title: "About Us | Bharat CFD Solutions — Fire & HVAC CFD Consultancy India",
    description:
      "Specialized Computational Fluid Dynamics (CFD) consultancy for fire safety engineering, smoke control, ventilation analysis, and performance-based design.",
    images: [
      {
        url: "/images/about-concourse-airflow.jpg",
        width: 1152,
        height: 864,
        alt: "Multi-level transit concourse architectural CFD ventilation and smoke extraction simulation by Bharat CFD Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Bharat CFD Solutions | Fire & HVAC CFD Consultancy",
    description:
      "Delivering validated CFD simulations for fire engineering, HVAC airflow, and performance-based building safety across India.",
    images: ["/images/about-concourse-airflow.jpg"],
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${siteUrl}/about#webpage`,
    name: "About Us | Bharat CFD Solutions — Fire & HVAC CFD Consultancy India",
    url: `${siteUrl}/about`,
    description:
      "About Bharat CFD Solutions: Bengaluru engineering consultancy specializing in CFD simulation, fire engineering, smoke propagation, and HVAC studies.",
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    about: {
      "@id": `${siteUrl}/#organization`,
    },
    inLanguage: "en-IN",
  };

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <HomeHeader />
      <main id="main-content">
        <AboutHero />
        <AboutPractice />
        <AboutValues />
        <AboutWhyUs />
        <AboutLocation />
        <AboutCta />
      </main>
      <HomeFooter />
    </>
  );
}
