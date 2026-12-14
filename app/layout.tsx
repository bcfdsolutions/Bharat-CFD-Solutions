import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import SmoothScroll from "./components/SmoothScroll";
import ScrollReveal from "./components/ScrollReveal";
import SiteLoader from "./components/SiteLoader";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.bharatcfdsolution.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#172B3A",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "CFD Analysis & Fire Engineering Consultancy | Bharat CFD Solutions",
    template: "%s",
  },
  description:
    "Bharat CFD Solutions delivers computational fluid dynamics, FDS fire simulation, smoke control, and HVAC CFD analysis globally across India, Middle East, UK & North America.",
  keywords: [
    "Computational Fluid Dynamics Services",
    "CFD Analysis Services",
    "Fire Engineering Consultancy",
    "FDS Smoke Simulation",
    "HVAC CFD Modelling",
    "Performance-Based Fire Design",
    "Bharat CFD Solutions",
  ],
  authors: [{ name: "BHARAT CFD Solutions", url: siteUrl }],
  creator: "BHARAT CFD Solutions",
  publisher: "BHARAT CFD Solutions",
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Bengaluru, India",
    "geo.position": "13.00;77.60",
    ICBM: "13.00, 77.60",
  },
  verification: {
    google: "vt5FyAvyHJMljM1BS9yeV-FsEOAu5zNOpOkFYdhO9xk",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "BHARAT CFD Solutions",
    title:
      "CFD Analysis & Fire Engineering Consultancy | Bharat CFD Solutions",
    description:
      "Performance-based CFD simulation, FDS fire engineering, smoke management, and HVAC ventilation analysis globally across India, UAE, Saudi Arabia, UK & North America.",
    images: [
      {
        url: "/images/combined_4MW_medium_fire_optimised_1800.png",
        width: 3840,
        height: 2018,
        alt: "CFD fire and smoke simulation by Bharat CFD Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BHARAT CFD Solutions | Fire & HVAC CFD Consultancy",
    description:
      "Computational fluid dynamics, FDS fire and smoke simulation, and HVAC CFD analysis across India, Middle East, UK & North America.",
    images: ["/images/combined_4MW_medium_fire_optimised_1800.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const globalGraphSchema = {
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
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "BHARAT CFD Solutions",
        url: siteUrl,
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#F5F4F0] text-[#172B3A] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalGraphSchema) }}
        />
        <SiteLoader />
        <SmoothScroll />
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
