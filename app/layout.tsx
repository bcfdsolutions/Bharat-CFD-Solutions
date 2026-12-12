import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import ScrollReveal from "./components/ScrollReveal";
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
      "CFD Analysis & Fire Engineering Consultancy India | Bharat CFD Solutions",
    template: "%s",
  },
  description:
    "Bharat CFD Solutions delivers computational fluid dynamics services, CFD fire simulation, smoke ventilation analysis, and HVAC CFD analysis across India.",
  authors: [{ name: "BHARAT CFD Solutions", url: siteUrl }],
  creator: "BHARAT CFD Solutions",
  publisher: "BHARAT CFD Solutions",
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
      "CFD Analysis & Fire Engineering Consultancy India | Bharat CFD Solutions",
    description:
      "Advanced CFD simulation and performance-based fire engineering, smoke management, and HVAC ventilation analysis across India.",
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
      "Computational fluid dynamics services, FDS fire and smoke simulation, and HVAC CFD analysis in India.",
    images: ["/images/combined_4MW_medium_fire_optimised_1800.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#F5F4F0] text-[#172B3A] antialiased">
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
